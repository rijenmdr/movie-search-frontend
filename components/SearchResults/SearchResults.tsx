import { redirect } from "next/dist/client/components/navigation";
import { Pagination } from "~/components/Pagination";
import { SectionError } from "~/components/SectionError";
import { MovieGrid } from "~/components/MovieGrid";
import { searchMovies } from "~/lib/api";
import { describeError } from "~/lib/describe-error";
import { movieHref, searchHref } from "~/lib/search-href";

interface SearchResultsProps {
  query: string;
  page: number;
}

export async function SearchResults({ query, page }: SearchResultsProps) {
  let searchResults: Awaited<ReturnType<typeof searchMovies>>;
  try {
    searchResults = await searchMovies(query, page);
  } catch (error) {
    console.error("Failed to search movies", error);
    return <SectionError {...describeError(error, "the search results")} />;
  }

  if (searchResults.totalPages > 0 && page > searchResults.totalPages) {
    redirect(searchHref(query, searchResults.totalPages));
  }

  return (
    <>
      <p role="status" aria-live="polite" className="sr-only">
        {searchResults.totalResults === 1
          ? "1 search result"
          : `${searchResults.totalResults} search results`}{" "}
        found for {query}.
        {searchResults.totalPages > 1 &&
          ` Showing page ${searchResults.page} of ${searchResults.totalPages}.`}
      </p>
      <MovieGrid
        movies={searchResults.results}
        ariaLabel="Movie search results"
        emptyMessage={`No movies found for “${query}”.`}
        getMovieHref={(movie) => movieHref(movie.id, query, searchResults.page)}
      />
      <Pagination
        query={query}
        page={searchResults.page}
        totalPages={searchResults.totalPages}
        totalResults={searchResults.totalResults}
      />
    </>
  );
}
