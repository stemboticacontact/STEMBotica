import { checkoutPreview } from "./checkout-preview";

const key = "stembotica.checkout.sample-account";

export function checkoutAccount() {
  if (!checkoutPreview) return false;
  try {
    return sessionStorage.getItem(key) === "personal";
  } catch {
    return false;
  }
}

export function selectSampleCheckoutAccount() {
  if (!checkoutPreview) return false;
  try {
    sessionStorage.setItem(key, "personal");
    return true;
  } catch {
    return false;
  }
}

export function clearSampleCheckoutAccount() {
  if (checkoutPreview) {
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* Storage unavailable. */
    }
  }
}
