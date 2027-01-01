// A one-time, same-tab handoff. No private reference is added to the public URL.
export const schoolDraftKey = "stembotica.school-enquiry-draft";

export function writeSchoolDraft(text: string) {
  try {
    sessionStorage.setItem(schoolDraftKey, text.slice(0, 1000));
    return true;
  } catch {
    return false;
  }
}

export function takeSchoolDraft() {
  try {
    const text = sessionStorage.getItem(schoolDraftKey) ?? "";
    sessionStorage.removeItem(schoolDraftKey);
    return text.slice(0, 1000);
  } catch {
    return "";
  }
}
