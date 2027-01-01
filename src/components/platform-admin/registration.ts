import { strFromU8, unzipSync } from "fflate";
import { registrationHeaders } from "../school-admin/registration-workbook";
import { courses } from "./fixtures";
import { studentExists, type ImportRow, type Student } from "./model";

function xml(bytes?: Uint8Array) {
  if (!bytes) throw new Error("A required workbook part is missing.");
  const source = strFromU8(bytes);
  if (/<!DOCTYPE|<!ENTITY/i.test(source))
    throw new Error("Unsupported workbook markup.");
  const document = new DOMParser().parseFromString(source, "application/xml");
  if (document.querySelector("parsererror"))
    throw new Error("The workbook contains invalid XML.");
  return document;
}

export function readRegistration(bytes: Uint8Array) {
  if (bytes.length > 2_000_000)
    throw new Error("Choose a workbook smaller than 2 MB.");
  let expandedSize = 0;
  const entries = unzipSync(bytes, {
    filter(file) {
      if (
        !/^xl\/(worksheets\/[^/]+|sharedStrings|workbook|_rels\/workbook\.xml\.rels)(\.xml)?$/.test(
          file.name,
        )
      )
        return false;
      expandedSize += file.originalSize;
      if (expandedSize > 8_000_000 || file.originalSize > 4_000_000)
        throw new Error("The workbook exceeds the preview size limit.");
      return true;
    },
  });
  const workbook = xml(entries["xl/workbook.xml"]);
  const sheets = Array.from(workbook.getElementsByTagNameNS("*", "sheet"));
  const sheet =
    sheets.find(
      (item) => item.getAttribute("name") === "Student registration",
    ) ?? sheets[0];
  const relation = sheet?.getAttributeNS(
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "id",
  );
  const relationships = xml(entries["xl/_rels/workbook.xml.rels"]);
  const entry = Array.from(
    relationships.getElementsByTagNameNS("*", "Relationship"),
  ).find((item) => item.getAttribute("Id") === relation);
  const target = entry?.getAttribute("Target")?.replace(/^\/?xl\//, "");
  if (
    !target ||
    !/^worksheets\/[\w.-]+\.xml$/.test(target) ||
    entry?.getAttribute("TargetMode") === "External"
  ) {
    throw new Error("Could not find the registration worksheet.");
  }
  const shared = entries["xl/sharedStrings.xml"]
    ? Array.from(
        xml(entries["xl/sharedStrings.xml"]).getElementsByTagNameNS("*", "si"),
        (item) =>
          Array.from(
            item.getElementsByTagNameNS("*", "t"),
            (text) => text.textContent,
          ).join(""),
      )
    : [];
  const rows = Array.from(
    xml(entries["xl/" + target]).getElementsByTagNameNS("*", "row"),
  );
  if (rows.length > 251)
    throw new Error("Use at most 250 student rows per workbook.");
  const cells = (row: Element) => {
    const values = Array<string>(6).fill("");
    for (const cell of Array.from(row.getElementsByTagNameNS("*", "c"))) {
      const address = /^([A-F])\d+$/.exec(cell.getAttribute("r") ?? "");
      if (!address) continue;
      if (cell.getElementsByTagNameNS("*", "f").length)
        throw new Error("Replace formulas with plain text in columns A–F.");
      const text = cell.getElementsByTagNameNS("*", "v")[0]?.textContent ?? "";
      const type = cell.getAttribute("t");
      values[address[1].charCodeAt(0) - 65] = (
        type === "inlineStr"
          ? Array.from(
              cell.getElementsByTagNameNS("*", "t"),
              (part) => part.textContent,
            ).join("")
          : type === "s" && text
            ? (shared[Number(text)] ?? "")
            : text
      ).trim();
    }
    return values;
  };
  if (
    !rows.length ||
    !cells(rows[0]).every(
      (value, index) =>
        value.toLowerCase() === registrationHeaders[index].toLowerCase(),
    )
  ) {
    throw new Error(
      "Use the STEMBotica registration template with its six original column headings.",
    );
  }
  return rows
    .slice(1)
    .map((row, index) => ({
      line: Number(row.getAttribute("r")) || index + 2,
      values: cells(row),
    }))
    .filter(({ values }) => values.slice(1).some(Boolean));
}

export function reviewRegistration(
  rows: ReturnType<typeof readRegistration>,
  schoolId: string,
  students: Student[],
) {
  const seen = [...students];
  return rows.map(({ line, values }): ImportRow => {
    const [id, name, grade, section, roll, requested] = values;
    const row = { name, grade, section, roll, schoolId };
    const errors: string[] = [];
    if (id.toLowerCase() !== schoolId)
      errors.push("School ID does not match the selected school.");
    if (!name || !grade || !section)
      errors.push("Enter a name, class and section.");
    if ([name, grade, section, roll].some((value) => value.length > 100))
      errors.push("Student details must be 100 characters or fewer per field.");
    if (studentExists(seen, row))
      errors.push("Duplicate student in the workbook or school roster.");
    seen.push({ ...row, id: "", username: "", status: "Active" });
    const tokens = requested
      .split(";")
      .map((text) => text.trim())
      .filter(Boolean);
    const matching = tokens.map((token) =>
      courses.find((course) =>
        [course.id, course.title].some(
          (value) => value.toLowerCase() === token.toLowerCase(),
        ),
      ),
    );
    const courseIds = matching.flatMap((course) => (course ? [course.id] : []));
    return {
      ...row,
      line,
      courseIds: [...new Set(courseIds)],
      errors,
      ...(!matching.every(Boolean)
        ? {
            errors: [
              ...errors,
              "Unknown course. Use a course title or ID from the list.",
            ],
          }
        : {}),
    };
  });
}
