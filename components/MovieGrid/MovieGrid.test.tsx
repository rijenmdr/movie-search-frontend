import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { Movie } from "~/types/movie";
import { MovieGrid } from "./MovieGrid";

const movies: Movie[] = [
  {
    id: 155,
    title: "The Dark Knight",
    overview: null,
    posterPath: null,
    backdropPath: null,
    voteAverage: 8.5,
    releaseDate: "2008-07-16",
  },
];

describe("MovieGrid", () => {
  it("renders supplied movies with caller-provided links", () => {
    render(
      <MovieGrid
        movies={movies}
        ariaLabel="Movie search results"
        emptyMessage="No movies found."
        getMovieHref={(movie) => `/movies/${movie.id}?query=batman`}
      />,
    );

    expect(screen.getByRole("list", { name: "Movie search results" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /The Dark Knight/ })).toHaveAttribute(
      "href",
      "/movies/155?query=batman",
    );
  });

  it("renders the supplied empty-state message", () => {
    render(
      <MovieGrid
        movies={[]}
        ariaLabel="Movie search results"
        emptyMessage="No movies found for this search."
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "No movies found for this search.",
    );
  });
});