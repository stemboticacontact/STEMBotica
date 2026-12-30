// Entitlement dates are UTC calendar dates. Preserve the day where it exists.
export function renewalExpiry(expiry: string, renewal: string) {
  const base = new Date(expiry > renewal ? expiry : renewal);
  const year = base.getUTCFullYear() + 1;
  const month = base.getUTCMonth();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(base.getUTCDate(), lastDay))).toISOString().slice(0, 10);
}
