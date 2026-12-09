/**
 * PLACEHOLDER DATA — Partner schools & batch programs across NCR, UP & Uttarakhand.
 * Replace placeholder school names/logos with approved partner school names.
 */
export interface PartnerSchoolPlaceholder {
  id: string;
  label: string;
  region: string;
}

export const partnerSchoolsData: PartnerSchoolPlaceholder[] = [
  { id: "ps-1", label: "[Partner School 1 — Ghaziabad]", region: "NCR" },
  { id: "ps-2", label: "[Partner School 2 — Noida]", region: "NCR" },
  { id: "ps-3", label: "[Partner School 3 — Meerut]", region: "UP" },
  { id: "ps-4", label: "[Partner School 4 — Muradnagar]", region: "UP" },
  { id: "ps-5", label: "[Partner School 5 — Dehradun]", region: "Uttarakhand" },
];

export const sampleBatchCodes = [
  { code: "SCHOOL20", discount: "20% off", note: "Sample partner school batch code" },
  { code: "STEM10", discount: "10% off", note: "Sample STEMBotica community code" },
];
