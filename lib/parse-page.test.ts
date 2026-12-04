import { describe, expect, it } from "vitest";

import { MAX_PAGE } from "~/constants/generic";
import { parsePage } from "./parse-page";

describe("parsePage", () => {
  it.each([undefined, "", "0", "-2", "1.5", "1e2", "0x10", " 2"])(
    "returns page 1 for invalid input %s",
    (raw) => {
      expect(parsePage(raw)).toBe(1);
    },
  );

  it("parses an allowed whole-number page", () => {
    expect(parsePage("12")).toBe(12);
  });

  it("clamps pages above the API limit", () => {
    expect(parsePage(String(MAX_PAGE + 1))).toBe(MAX_PAGE);
    expect(parsePage("9".repeat(400))).toBe(MAX_PAGE);
  });
});