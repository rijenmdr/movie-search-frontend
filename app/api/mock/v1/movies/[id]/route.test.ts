import { describe, expect, it } from "vitest";

import { GET } from "./route";

const contextFor = (id: string) => ({ params: Promise.resolve({ id }) });
const request = new Request("http://localhost/api/mock/v1/movies/155");

describe("GET /api/mock/v1/movies/:id", () => {
  it("rejects an invalid movie id", async () => {
    const response = await GET(request, contextFor("1.5"));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      title: "Invalid request",
      status: 400,
    });
  });

  it("returns the simulated service error", async () => {
    const response = await GET(request, contextFor("603"));

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ status: 503 });
  });

  it("returns not found for an unknown movie", async () => {
    const response = await GET(request, contextFor("1"));

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toMatchObject({
      title: "Not found",
      status: 404,
      detail: "Movie 1 was not found.",
    });
  });

  it("returns a movie with detail fields", async () => {
    const response = await GET(request, contextFor("155"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toMatchObject({ id: 155, title: "The Dark Knight", runtime: 120 });
  });
});