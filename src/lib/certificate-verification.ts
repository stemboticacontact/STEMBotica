// Public URL contract. The future verifier must look up a server-issued ID.
export const certificateIdPattern = /^SB-[A-Z0-9]+(?:-[A-Z0-9]+)*$/;
export function normalizeCertificateId(value: string) {
  return value.trim().toUpperCase().slice(0, 56);
}
