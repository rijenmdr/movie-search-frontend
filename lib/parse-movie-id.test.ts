import { describe, expect, it } from "vitest";

import { parseMovieId } from "./parse-movie-id";

describe("parseMovieId", () => {
  it("returns a positive safe integer", () => {
    expect(parseMovieId("155")).toBe(155);
  });

  it.each(["", "0", "-1", "1.5", "1e2", "abc", "9007199254740992"])(
    "returns null for invalid id %s",
    (value) => {
      expect(parseMovieId(value)).toBeNull();
    },
  );
});