export const filterKeys = ["category", "level", "hardware", "price", "stage", "sort", "q"];

export function catalogueKeys(params: Pick<URLSearchParams, "get">) {
  const filters = new URLSearchParams();
  for (const name of [...filterKeys, "free"]) {
    const value = params.get(name);
    if (value !== null) filters.set(name, value);
  }
  return filters.size ? "?" + filters.toString() : "";
}
