import { describe, expect, it } from "vitest";

import type { MovieVideo } from "~/types/movie";
import { pickTrailer } from "./pick-trailer";

const youtubeClip: MovieVideo = {
  key: "clip-key",
  name: "Behind the scenes",
  site: "YouTube",
  type: "Behind the Scenes",
};

const trailer: MovieVideo = {
  key: "trailer-key",
  name: "Official trailer",
  site: "YouTube",
  type: "Trailer",
};

describe("pickTrailer", () => {
  it("prefers a YouTube trailer even when another YouTube video comes first", () => {
    expect(pickTrailer([youtubeClip, trailer])).toBe(trailer);
  });

  it("falls back to the first YouTube video", () => {
    expect(pickTrailer([youtubeClip])).toBe(youtubeClip);
  });

  it("ignores non-YouTube videos and returns null when none can be embedded", () => {
    expect(pickTrailer([{ ...trailer, site: "Vimeo" }])).toBeNull();
    expect(pickTrailer([])).toBeNull();
  });
});