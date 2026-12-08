import { MAX_PAGE } from "~/constants/generic";

/**
 * Parses a raw `page` query-string value into a page number the API contract
 * accepts (a whole number from 1 to MAX_PAGE), so the app never sends a request
 * the API would reject with a 400.
 *
 * - Missing, non-numeric, decimal, exponent/hex notation or < 1 → 1.
 * - Above MAX_PAGE → MAX_PAGE (the caller then redirects to the real last page).
 */
export function parsePage(raw: string | undefined): number {
  if (raw === undefined || !/^\d+$/.test(raw)) return 1;
  const page = Number(raw);
  if (page < 1) return 1;
  return Math.min(page, MAX_PAGE);
}
