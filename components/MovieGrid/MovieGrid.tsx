import { MovieCard } from "~/components/MovieCard";
import { PRIORITY_POSTER_COUNT } from "~/constants/generic";
import type { Movie } from "~/types/movie";

interface MovieGridProps {
  movies: Movie[];
  ariaLabel: string;
  emptyMessage: string;
  getMovieHref?: (movie: Movie) => string;
}

export function MovieGrid({
  movies,
  ariaLabel,
  emptyMessage,
  getMovieHref,
}: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <p
        role="status"
        className="rounded-md border border-border bg-surface p-4 text-sm text-muted"
      >
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      aria-label={ariaLabel}
    >
      {movies.map((movie, index) => (
        <li key={movie.id}>
          <MovieCard
            movie={movie}
            href={getMovieHref?.(movie)}
            preloadPoster={index < PRIORITY_POSTER_COUNT}
          />
        </li>
      ))}
    </ul>
  );
}