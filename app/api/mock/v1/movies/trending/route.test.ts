import { describe, expect, it } from "vitest";

import { trendingMovies } from "~/mocks/data/movies";
import { GET } from "./route";

describe("GET /api/mock/v1/movies/trending", () => {
  it("returns the trending movie fixtures", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(trendingMovies);
  });
});