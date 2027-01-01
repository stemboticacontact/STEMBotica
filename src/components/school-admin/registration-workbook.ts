export const registrationHeaders = [
  "School ID",
  "Student full name",
  "Class",
  "Section",
  "Roll number (optional)",
  "Requested courses",
];

// Minimal Open XML workbook. Inline string cells keep identifiers such as roll "007" as text.
export async function registrationWorkbook(schoolId: string) {
  const { strToU8, zipSync } = await import("fflate");
  const escape = (text: string) =>
    text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const rows = [
    registrationHeaders,
    [schoolId.toUpperCase(), "", "", "", "", ""],
  ];
  const sheet = rows
    .map(
      (row, index) =>
        '<row r="' +
        (index + 1) +
        '">' +
        row
          .map(
            (value, column) =>
              '<c r="' +
              String.fromCharCode(65 + column) +
              (index + 1) +
              '" t="inlineStr"><is><t>' +
              escape(value) +
              "</t></is></c>",
          )
          .join("") +
        "</row>",
    )
    .join("");
  const metadata = '<?xml version="1.0" encoding="UTF-8"?>';
  const workbookNs =
    "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const relationshipNs =
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const packageNs =
    "http://schemas.openxmlformats.org/package/2006/relationships";
  const files: Record<string, string> = {
    "[Content_Types].xml":
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
    "_rels/.rels":
      '<Relationships xmlns="' +
      packageNs +
      '"><Relationship Id="rId1" Type="' +
      relationshipNs +
      '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    "xl/workbook.xml":
      '<workbook xmlns="' +
      workbookNs +
      '" xmlns:r="' +
      relationshipNs +
      '"><sheets><sheet name="Student registration" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels":
      '<Relationships xmlns="' +
      packageNs +
      '"><Relationship Id="rId1" Type="' +
      relationshipNs +
      '/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
    "xl/worksheets/sheet1.xml":
      '<worksheet xmlns="' +
      workbookNs +
      '"><cols><col min="1" max="6" width="24" customWidth="1"/></cols><sheetData>' +
      sheet +
      "</sheetData></worksheet>",
  };
  return zipSync(
    Object.fromEntries(
      Object.entries(files).map(([filename, xml]) => [
        filename,
        strToU8(metadata + xml),
      ]),
    ),
  );
}
