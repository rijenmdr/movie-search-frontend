import { describe, expect, it } from "vitest";

import { searchHref } from "./search-href";

describe("searchHref", () => {
  it("returns home for a blank query", () => {
    expect(searchHref("   ")).toBe("/");
  });

  it("trims and encodes a query, omitting the default page", () => {
    expect(searchHref("  star wars & aliens  ")).toBe(
      "/?query=star+wars+%26+aliens",
    );
  });

  it("includes pages after the first", () => {
    expect(searchHref("matrix", 3)).toBe("/?query=matrix&page=3");
  });
});