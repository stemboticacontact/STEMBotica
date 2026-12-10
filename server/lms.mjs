import { createServer } from "node:http";
import { createHash, randomBytes, scrypt, scryptSync, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { createReadStream, existsSync, mkdirSync, realpathSync, statSync } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { lesson, questions } from "./robotics.mjs";

const databasePath = resolve(process.env.LMS_DATABASE || ".lms/pilot.sqlite");
mkdirSync(dirname(databasePath), { recursive: true, mode: 0o700 });
const db = new DatabaseSync(databasePath);
db.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL,
    role TEXT CHECK(role IN ('learner','trainer')) NOT NULL,
    salt TEXT NOT NULL, password_hash TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS enrollments (
    learner_id INTEGER PRIMARY KEY REFERENCES accounts(id),
    trainer_id INTEGER NOT NULL REFERENCES accounts(id),
    completed_at TEXT
  );
  CREATE TABLE IF NOT EXISTS attempts (
    learner_id INTEGER NOT NULL REFERENCES enrollments(learner_id),
    request_id TEXT NOT NULL, score INTEGER NOT NULL, taken_at TEXT NOT NULL,
    PRIMARY KEY (learner_id, request_id)
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY, account_id INTEGER NOT NULL REFERENCES accounts(id),
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
  CREATE INDEX IF NOT EXISTS enrollments_trainer ON enrollments(trainer_id);
`);

const [command, first, second] = process.argv.slice(2);
const normalized = value => value.trim().toLowerCase();
const getAccount = username => db.prepare("SELECT * FROM accounts WHERE username = ?").get(normalized(username));

function createAccount(username, role, password) {
  const salt = randomBytes(16).toString("hex");
  db.prepare("INSERT INTO accounts(username, role, salt, password_hash) VALUES (?, ?, ?, ?)")
    .run(username, role, salt, scryptSync(password, salt, 64).toString("hex"));
}

if (command === "account") {
  if (!first || !/^[a-zA-Z0-9][a-zA-Z0-9._@-]{2,79}$/.test(first) || !["learner", "trainer"].includes(second)) {
    throw new Error("Usage: npm run lms:account -- USERNAME learner|trainer");
  }
  const password = randomBytes(24).toString("base64url");
  createAccount(normalized(first), second, password);
  console.log(password);
  process.exit(0);
}
if (command === "enroll") {
  const learner = first && getAccount(first);
  const trainer = second && getAccount(second);
  if (learner?.role !== "learner" || trainer?.role !== "trainer") {
    throw new Error("Usage: npm run lms:enroll -- LEARNER_USERNAME TRAINER_USERNAME");
  }
  db.prepare("INSERT INTO enrollments(learner_id, trainer_id) VALUES (?, ?) ON CONFLICT(learner_id) DO UPDATE SET trainer_id = excluded.trainer_id")
    .run(learner.id, trainer.id);
  console.log("Learner enrolled in Intro to Robotics.");
  process.exit(0);
}
if (command) throw new Error("Unknown LMS command.");

function initializePilotAccounts() {
  const learnerPassword = process.env.LMS_TEST_STUDENT_PASSWORD;
  const trainerPassword = process.env.LMS_TEST_TRAINER_PASSWORD;
  if (!learnerPassword && !trainerPassword) return;
  if (![learnerPassword, trainerPassword].every(password => password && password.length >= 24 && password.length <= 256)
      || learnerPassword === trainerPassword) {
    throw new Error("Configure two different test passwords with at least 24 characters.");
  }
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const [username, role, password] of [
      ["robotics-student", "learner", learnerPassword],
      ["robotics-trainer", "trainer", trainerPassword],
    ]) {
      const account = getAccount(username);
      if (!account) createAccount(username, role, password);
      else if (account.role !== role) throw new Error("A pilot username is already assigned to another role.");
      else {
        const supplied = scryptSync(password, account.salt, 64);
        if (!timingSafeEqual(supplied, Buffer.from(account.password_hash, "hex"))) {
          db.prepare("UPDATE accounts SET password_hash = ? WHERE id = ?").run(supplied.toString("hex"), account.id);
          db.prepare("DELETE FROM sessions WHERE account_id = ?").run(account.id);
        }
      }
    }
    db.prepare("INSERT INTO enrollments (learner_id, trainer_id) VALUES (?, ?) ON CONFLICT(learner_id) DO NOTHING")
      .run(getAccount("robotics-student").id, getAccount("robotics-trainer").id);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
if (basePath && !/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(basePath)) throw new Error("Invalid site base path.");
const origin = new URL(process.env.LMS_ORIGIN || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000");
if (origin.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(origin.hostname)) {
  throw new Error("Use an HTTPS origin for a shared LMS deployment.");
}
const root = realpathSync(resolve("out"));
initializePilotAccounts();
const port = Number(process.env.PORT || 3000);
const sessionSeconds = 8 * 60 * 60;
const cookieName = origin.protocol === "https:" ? "__Host-stembotica_lms" : "stembotica_lms";
const cookieOptions = "Path=/; HttpOnly; SameSite=Strict" + (origin.protocol === "https:" ? "; Secure" : "");
const hash = value => createHash("sha256").update(value).digest("hex");
const scryptAsync = promisify(scrypt);
const dummySalt = randomBytes(16).toString("hex");
const dummyHash = randomBytes(64);

let loginWindow = Date.now();
let loginCount = 0;
const loginAttempts = new Map();
let concurrentChecks = 0;

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  res.end(JSON.stringify(data));
}

async function readJson(req) {
  if (!req.headers["content-type"]?.startsWith("application/json")) return null;
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 4096) return null;
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { return null; }
}

function session(req) {
  const token = req.headers.cookie?.split(";").map(value => value.trim())
    .find(value => value.startsWith(cookieName + "="))?.slice(cookieName.length + 1);
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  return db.prepare("SELECT s.token_hash, a.id, a.username, a.role FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.token_hash = ? AND s.expires_at > ?")
    .get(hash(token), Date.now());
}

const progressQuery = db.prepare(`
  SELECT e.completed_at AS completedAt, COUNT(a.score) AS attempts, MAX(a.score) AS bestScore
  FROM enrollments e LEFT JOIN attempts a ON a.learner_id = e.learner_id
  WHERE e.learner_id = ? GROUP BY e.learner_id
`);
const rosterQuery = db.prepare(`
  SELECT u.username, e.completed_at AS completedAt, COUNT(a.score) AS attempts, MAX(a.score) AS bestScore
  FROM enrollments e JOIN accounts u ON u.id = e.learner_id
  LEFT JOIN attempts a ON a.learner_id = u.id
  WHERE e.trainer_id = ? GROUP BY e.learner_id ORDER BY u.username
`);

async function api(req, res, path) {
  if (req.method === "POST" && req.headers.origin !== origin.origin) return send(res, 403, { error: "Open the LMS from its configured website address." });
  if (path === "/api/lms/login" && req.method === "POST") {
    const input = await readJson(req);
    if (!input || typeof input.username !== "string" || typeof input.password !== "string" || input.username.length > 100 || input.password.length > 256) {
      return send(res, 400, { error: "Enter your username and password." });
    }
    const username = normalized(input.username);
    if (Date.now() - loginWindow > 60_000) {
      loginWindow = Date.now();
      loginCount = 0;
      loginAttempts.clear();
    }
    const attempts = loginAttempts.get(username) || 0;
    if (attempts >= 8 || loginCount >= 100 || concurrentChecks >= 4) return send(res, 429, { error: "Too many sign-in attempts. Try again in one minute." });
    loginAttempts.set(username, attempts + 1);
    loginCount += 1;
    const account = getAccount(username);
    concurrentChecks += 1;
    let supplied;
    try { supplied = await scryptAsync(input.password, account?.salt ?? dummySalt, 64); }
    finally { concurrentChecks -= 1; }
    const expected = account ? Buffer.from(account.password_hash, "hex") : dummyHash;
    if (!timingSafeEqual(supplied, expected) || !account) return send(res, 401, { error: "Incorrect username or password." });
    loginAttempts.delete(username);
    const previous = session(req);
    if (previous) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(previous.token_hash);
    db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
    const token = randomBytes(32).toString("hex");
    db.prepare("INSERT INTO sessions VALUES (?, ?, ?)").run(hash(token), account.id, Date.now() + sessionSeconds * 1000);
    res.setHeader("Set-Cookie", cookieName + "=" + token + "; " + cookieOptions + "; Max-Age=" + sessionSeconds);
    return send(res, 200, { role: account.role });
  }

  const account = session(req);
  if (!account) return send(res, 401, { error: "Sign in to access the LMS." });
  if (path === "/api/lms/logout" && req.method === "POST") {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(account.token_hash);
    res.setHeader("Set-Cookie", cookieName + "=; " + cookieOptions + "; Max-Age=0");
    return send(res, 200, { signedOut: true });
  }
  if (path === "/api/lms/workspace" && req.method === "GET") {
    const identity = { username: account.username, role: account.role };
    if (account.role === "trainer") return send(res, 200, { ...identity, roster: rosterQuery.all(account.id) });
    const progress = progressQuery.get(account.id);
    return send(res, 200, {
      ...identity, progress: progress ?? null,
      ...(progress && { lesson, quiz: questions.map(({ prompt, options }) => ({ prompt, options })) })
    });
  }
  const progress = account.role === "learner" && progressQuery.get(account.id);
  if (!progress) return send(res, 403, { error: "This action requires a learner enrollment." });
  if (path === "/api/lms/complete" && req.method === "POST") {
    db.prepare("UPDATE enrollments SET completed_at = COALESCE(completed_at, ?) WHERE learner_id = ?").run(new Date().toISOString(), account.id);
    return send(res, 200, progressQuery.get(account.id));
  }
  if (path === "/api/lms/attempt" && req.method === "POST") {
    if (!progress.completedAt) return send(res, 409, { error: "Complete the lesson before taking the quiz." });
    const input = await readJson(req);
    const answers = input?.answers;
    if (typeof input?.attemptId !== "string" || !/^[a-f0-9-]{36}$/.test(input.attemptId) ||
      !Array.isArray(answers) || answers.length !== questions.length ||
      !answers.every((value, index) => Number.isInteger(value) && value >= 0 && value < questions[index].options.length)) {
      return send(res, 400, { error: "Choose an answer for each question." });
    }
    const score = questions.filter((question, index) => question.answer === answers[index]).length;
    db.prepare("INSERT INTO attempts VALUES (?, ?, ?, ?) ON CONFLICT(learner_id, request_id) DO NOTHING")
      .run(account.id, input.attemptId, score, new Date().toISOString());
    const saved = db.prepare("SELECT score FROM attempts WHERE learner_id = ? AND request_id = ?").get(account.id, input.attemptId);
    return send(res, 200, { score: saved.score, progress: progressQuery.get(account.id) });
  }
  return send(res, 404, { error: "Page not found." });
}

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".txt": "text/plain", ".json": "application/json", ".xml": "application/xml", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".mp4": "video/mp4", ".ico": "image/x-icon" };

createServer(async (req, res) => {
  try {
    if (!req.url?.startsWith("/") || req.url.startsWith("//")) return send(res, 400, { error: "Invalid request URL." });
    const url = new URL(req.url, origin);
    if (req.method === "GET" && url.pathname === "/healthz") {
      db.prepare("SELECT 1").get();
      return send(res, 200, { status: "ok" });
    }
    if (basePath && url.pathname === "/") { res.writeHead(302, { Location: basePath + "/" }); return res.end(); }
    if (!url.pathname.startsWith(basePath + "/")) return send(res, 404, { error: "Page not found." });
    const path = decodeURIComponent(url.pathname.slice(basePath.length));
    if (path.startsWith("/api/lms/")) return await api(req, res, path);
    if (!["GET", "HEAD"].includes(req.method)) return send(res, 405, { error: "Method not allowed." });
    let file = resolve(root, "." + path);
    if (file !== root && !file.startsWith(root + sep)) return send(res, 404, { error: "Page not found." });
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        res.writeHead(308, { Location: url.pathname + "/" + url.search });
        return res.end();
      }
      file = resolve(file, "index.html");
    }
    if (!existsSync(file) || !statSync(file).isFile() || !realpathSync(file).startsWith(root + sep)) {
      return send(res, 404, { error: "Page not found." });
    }
    const size = statSync(file).size;
    const headers = { "Content-Type": types[extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "Content-Length": size };
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (range && extname(file) === ".mp4") {
      const start = Number(range[1]);
      const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start >= size || end < start) { res.writeHead(416, { "Content-Range": "bytes */" + size }); return res.end(); }
      res.writeHead(206, { ...headers, "Content-Length": end - start + 1, "Content-Range": "bytes " + start + "-" + end + "/" + size, "Accept-Ranges": "bytes" });
      return req.method === "HEAD" ? res.end() : createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, headers);
    return req.method === "HEAD" ? res.end() : createReadStream(file).pipe(res);
  } catch (error) {
    console.error(error instanceof Error ? error.message : "LMS request failed.");
    if (res.headersSent) return res.end();
    return send(res, 500, { error: "The LMS could not complete the request." });
  }
}).listen(port, process.env.LMS_HOST || "127.0.0.1", () => console.log("STEMBotica LMS listening on " + port));
