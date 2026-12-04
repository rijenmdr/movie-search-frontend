import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "./route";

const requestFor = (search: string) =>
  new Request(`http://localhost/api/mock/v1/movies/search${search}`);

describe("GET /api/mock/v1/movies/search", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns Problem Details when the query is missing or blank", async () => {
    const response = await GET(requestFor("?query=%20%20"));

    expect(response.status).toBe(400);
    expect(response.headers.get("content-type")).toContain(
      "application/problem+json",
    );
    await expect(response.json()).resolves.toMatchObject({
      title: "Invalid request",
      status: 400,
      detail: "The 'query' parameter is required.",
    });
  });

  it.each(["0", "1.5", "501", "invalid"])(
    "rejects invalid page %s",
    async (page) => {
      const response = await GET(requestFor(`?query=batman&page=${page}`));

      expect(response.status).toBe(400);
      await expect(response.json()).resolves.toMatchObject({ status: 400 });
    },
  );

  it("returns a paginated search result", async () => {
    const response = await GET(requestFor("?query=batman&page=3"));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toMatchObject({
      page: 3,
      totalPages: 3,
      totalResults: 47,
    });
    expect(body.results).toHaveLength(7);
  });

  it("returns the simulated service error", async () => {
    const response = await GET(requestFor("?query=error"));

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      title: "Service unavailable",
      status: 503,
    });
  });

  it("returns successful Batman results after the slow scenario delay", async () => {
    vi.useFakeTimers();
    const responsePromise = GET(requestFor("?query=slow"));
    await vi.advanceTimersByTimeAsync(3000);
    const response = await responsePromise;
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.totalResults).toBe(47);
    expect(body.results).toHaveLength(20);
  });
});