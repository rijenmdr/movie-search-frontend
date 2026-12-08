import { describe, expect, it } from "vitest";

import { GET } from "./route";

const contextFor = (id: string) => ({ params: Promise.resolve({ id }) });
const request = new Request("http://localhost/api/mock/v1/movies/27205/videos");

describe("GET /api/mock/v1/movies/:id/videos", () => {
  it("rejects an invalid movie id", async () => {
    const response = await GET(request, contextFor("0"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ status: 400 });
  });

  it("returns the simulated video service error", async () => {
    const response = await GET(request, contextFor("157336"));

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ status: 503 });
  });

  it("returns not found when the movie does not exist", async () => {
    const response = await GET(request, contextFor("1"));

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toMatchObject({ status: 404 });
  });

  it("returns an empty list when the movie has no videos", async () => {
    const response = await GET(request, contextFor("155"));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual([]);
  });

  it("returns the trailer for a movie with videos", async () => {
    const response = await GET(request, contextFor("27205"));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject([
      { key: "YoHD9XEInc0", site: "YouTube", type: "Trailer" },
    ]);
  });
});