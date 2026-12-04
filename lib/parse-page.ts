import { MAX_PAGE } from "~/constants/generic";

/**
 * Parses a raw `page` query-string value into a page number the API contract
 * accepts (a whole number from 1 to MAX_PAGE). Anything else — missing,
 * non-numeric, decimal, exponent/hex notation, < 1 or > MAX_PAGE — falls back
 * to 1, so the app never sends a request the API would reject with a 400.
 */
export function parsePage(raw: string | undefined): number {
  if (raw === undefined || !/^\d+$/.test(raw)) return 1;
  const page = Number(raw);
  return page >= 1 && page <= MAX_PAGE ? page : 1;
}
