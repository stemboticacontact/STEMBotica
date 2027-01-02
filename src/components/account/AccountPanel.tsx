"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { LoaderCircle, Info } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { accountLink, accountDestination } from "@/lib/account-links";
import { checkoutPreview } from "@/lib/checkout-preview";
import { selectSampleCheckoutAccount } from "@/lib/checkout-account";
import { actionStyles } from "@/lib/siteStyles";
import { schoolLink } from "@/lib/support";
import { setDemoRole } from "@/lib/demo-session";
import { workspaceIds } from "@/data/workspaces";
import { Fields, link, validate, type Stage } from "./Fields";

const testing = process.env.NEXT_PUBLIC_RELEASE_MODE === "testing";
const primary =
  "flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 font-semibold disabled:cursor-not-allowed " + actionStyles.purchase;
const titles = {
  login: "Sign in",
  register: "Create a personal account",
  "forgot-password": "Reset your password",
  verify: "Verify your email",
  reset: "Choose a new password",
  success: "Password updated",
};
const actions = {
  login: "Sign in",
  register: "Create account",
  "forgot-password": "Send verification code",
  verify: "Verify code",
  reset: "Update password",
};
const messages = {
  ended: "Your session ended because you continued on another device. Sign in again to use this one.",
  expired: "Your session expired. Please sign in again.",
  suspended: "Your account is suspended. Contact support for help.",
};

function Resend({ restart }: { restart: () => void }) {
  const [seconds, set] = useState(30);
  useEffect(() => {
    if (!seconds) return;
    const id = setTimeout(() => set(seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);
  return (
    <button
      type="button"
      disabled={seconds > 0}
      className={link + " min-h-11 disabled:text-slate-600 disabled:no-underline"}
      onClick={() => {
        restart();
        set(30);
      }}
    >
      {seconds ? `Resend in ${seconds}s` : "Resend code"}
    </button>
  );
}

type Page = "login" | "register" | "forgot-password";
export function AccountPanel({ page }: { page: Page }) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>(page);
  const [school, setSchool] = useState(false);
  const [path, setPath] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const login = stage === "login";
  useEffect(() => {
    setPath(new URLSearchParams(location.search).get("returnTo") || "");
  }, []);
  function change(next: Stage) {
    setStage(next);
    setErrors({});
    setNotice("");
    requestAnimationFrame(() => heading.current?.focus());
  }
  function check(input: EventTarget, blur = false) {
    if (!(input instanceof HTMLInputElement)) return;
    const confirm = input.form?.querySelector<HTMLInputElement>("#confirm");
    const updates: Record<string, string> = {};
    if (blur || errors[input.name]) updates[input.name] = validate(input);
    if (input.name === "newPassword" && confirm?.value) updates.confirm = validate(confirm);
    setErrors((previous) => ({ ...previous, ...updates }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = Array.from(event.currentTarget.querySelectorAll("input"));
    const issues = Object.fromEntries(fields.map((input) => [input.name, validate(input)]));
    setErrors(issues);
    const first = fields.find((input) => issues[input.name]);
    if (first) {
      first.focus();
      return;
    }
    // No account service on static Pages. Do not serialize or send form values.
    if (!testing) return;
    if (login) setActive(true);
    else if (stage === "verify") change(page === "register" ? "success" : "reset");
    else change(stage === "reset" ? "success" : "verify");
  }
  const tab = school ? "school" : "personal";
  return (
    <section className="mx-auto max-w-[1060px] px-3 py-4 sm:p-6 lg:py-10">
      <div className="grid overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm md:grid-cols-[44%_56%] lg:grid-cols-2">
        <aside className="relative hidden min-h-[540px] flex-col justify-end bg-brand-primary p-7 text-white md:flex lg:p-10">
          <Image
            src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/hero-workshop-v2.webp"}
            alt=""
            fill
            sizes="(min-width: 768px) 48vw, 1px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102d27] via-[#102d27]/10 to-transparent" />
          <div className="relative">
            <p className="text-3xl font-bold lg:text-4xl">Learn. Build. Innovate.</p>
            <p className="mt-2">Turn your ideas into working projects.</p>
          </div>
        </aside>
        <div className="my-auto min-w-0 space-y-4 px-4 py-6 text-sm sm:px-8 lg:p-10">
          <h1
            ref={heading}
            tabIndex={-1}
            className="text-2xl font-bold text-brand-primary outline-none sm:text-3xl"
          >
            {stage === "success" && page === "register" ? "Email verified" : titles[stage]}
          </h1>
          {login && (
            <div
              role="tablist"
              aria-label="Account type"
              className="grid grid-cols-2 rounded-xl bg-brand-primary-light p-1"
            >
              {["Personal Account", "School Account"].map((label, i) => {
                const selected = school === Boolean(i);
                const id = i ? "school" : "personal";
                return (
                  <button
                    key={id}
                    id={id}
                    role="tab"
                    aria-selected={selected}
                    aria-controls="credentials"
                    tabIndex={selected ? 0 : -1}
                    className={`min-h-11 rounded-lg px-1 text-xs font-semibold sm:text-sm ${selected ? "bg-brand-primary text-white" : "text-brand-primary"}`}
                    onClick={() => {
                      if (!selected) {
                        setSchool(!school);
                        setErrors({});
                        setNotice("");
                      }
                    }}
                    onKeyDown={(e) => {
                      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
                      e.preventDefault();
                      const next = document.getElementById(
                        e.key === "End" || (e.key !== "Home" && !school) ? "school" : "personal",
                      );
                      next?.focus();
                      next?.click();
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
          <p
            id="availability"
            className="flex items-start gap-2 rounded-xl bg-[#fff3e7] p-3 text-xs leading-5 text-[#77350e]"
          >
            <Info size={16} aria-hidden className="mt-0.5 shrink-0" />
            {testing
              ? "Internal interface testing only. Use fictional details."
              : "Account services are unavailable. Please don’t enter real credentials."}
          </p>
          <div role="status">{notice}</div>
          <div
            id="credentials"
            role={login ? "tabpanel" : undefined}
            aria-labelledby={login ? tab : undefined}
          >
            {stage === "success" ? (
              <p>
                {page === "register"
                  ? "Your email has been verified."
                  : "You can now sign in with your new password."}
              </p>
            ) : (
              <form
                key={stage + tab}
                method="dialog"
                noValidate
                aria-busy={busy}
                onSubmit={submit}
                onBlur={(e) => check(e.target, true)}
                onInput={(e) => check(e.target)}
              >
                <fieldset disabled={busy} className="min-w-0 space-y-3">
                  {school ? (
                    <p>Use the username and password provided by your school.</p>
                  ) : (
                    (login || stage === "register") && (
                      <>
                        <button
                          disabled
                          type="button"
                          aria-describedby="availability"
                          className="min-h-11 w-full cursor-not-allowed rounded-xl border border-slate-300 font-semibold text-slate-600"
                        >
                          Continue with Google
                        </button>
                        <div className="flex items-center gap-3 text-xs text-slate-600 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200">
                          or use email
                        </div>
                      </>
                    )
                  )}
                  {stage === "forgot-password" && (
                    <p>Enter your personal account email to request a six-digit verification code.</p>
                  )}
                  {stage === "verify" && <p>Enter the code from your email.</p>}
                  <Fields stage={stage} school={school} errors={errors} />
                  {login && !school && (
                    <div className="text-right">
                      <Link
                        className={link + " inline-flex min-h-8 items-center"}
                        href={accountLink("/forgot-password", path)}
                      >
                        Forgot password?
                      </Link>
                    </div>
                  )}
                  {stage === "verify" && (
                    <div className="flex flex-wrap justify-between">
                      <button type="button" className={link + " min-h-11"} onClick={() => change(page)}>
                        Change email
                      </button>
                      <Resend
                        restart={() => {
                          const code = document.querySelector<HTMLInputElement>("#otp");
                          if (code) {
                            code.value = "";
                            code.focus();
                          }
                          setErrors({});
                        }}
                      />
                    </div>
                  )}
                  <button
                    type="submit"
                    className={primary + " w-full"}
                    disabled={!testing || busy}
                    aria-describedby="availability"
                  >
                    {busy ? (
                      <>
                        <LoaderCircle aria-hidden className="motion-safe:animate-spin" />
                        Please wait…
                      </>
                    ) : (
                      actions[stage]
                    )}
                  </button>
                </fieldset>
              </form>
            )}
          </div>
          <div className="text-center text-sm">
            {school ? (
              "Need help signing in? Contact your school coordinator."
            ) : login ? (
              <>
                New to STEMBotica?{" "}
                <Link className={link} href={accountLink("/register", path)}>
                  Create an account
                </Link>
              </>
            ) : (
              <Link className={link} href={accountLink("/login", path)}>
                Back to sign in
              </Link>
            )}
          </div>
          {checkoutPreview && /^\/checkout\/?$/.test(path) && (
            <div className="space-y-2 rounded-xl border border-brand-secondary bg-brand-primary-light p-3 text-sm">
              <p>Your cart stays saved while you review account options.</p>
              {school || page === "forgot-password" ? (
                <Link className={link} href={school ? schoolLink : accountLink("/login", path)}>
                  {school ? "School purchase assistance" : "Return to checkout sign-in"}
                </Link>
              ) : <button className={primary} type="button" onClick={() => {
                if (!selectSampleCheckoutAccount()) { setNotice("The browser cannot store the sample personal session."); return; }
                setDemoRole("student");
                router.push(accountDestination("student", path));
              }}>{page === "register" ? "Continue with sample registration" : "Use sample personal account"}</button>}
            </div>
          )}
          {active && (
            <Modal label="Already signed in" close={() => setActive(false)}>
              <p>Your account is active on another device. Continuing here will end that session.</p>
              <div className="mt-5 flex flex-wrap justify-end gap-3">
                <button className={link + " min-h-11"} onClick={() => setActive(false)}>
                  Cancel
                </button>
                <button
                  className={primary}
                  onClick={() => {
                    setActive(false);
                    setNotice("Session changes require a connected account service.");
                  }}
                >
                  Continue here
                </button>
              </div>
            </Modal>
          )}
          {process.env.NEXT_PUBLIC_RELEASE_MODE === "testing" && (
            <details>
              <summary>Internal states</summary>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setBusy(!busy)}>Loading</button>
                {Object.entries(messages).map(([id, message]) => (
                  <button key={id} onClick={() => setNotice(message)}>
                    {id}
                  </button>
                ))}
                {workspaceIds.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setDemoRole(role);
                      router.push(accountDestination(role, path));
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
