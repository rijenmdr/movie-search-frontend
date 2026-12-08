import { MovieGrid } from "~/components/MovieGrid";
import { SectionError } from "~/components/SectionError";
import { describeError } from "~/lib/describe-error";
import { getTrendingMovies } from "~/lib/api";

export async function TrendingMovies() {
  try {
    const movies = await getTrendingMovies();
    return (
      <MovieGrid
        movies={movies}
        ariaLabel="Trending movies"
        emptyMessage="No trending movies right now."
      />
    );
  } catch (error) {
    console.error("Failed to load trending movies", error);
    return <SectionError {...describeError(error, "trending movies")} />;
  }
}