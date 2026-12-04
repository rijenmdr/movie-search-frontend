import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("offers a link home when showing search results", () => {
    render(<SearchBar query="Alien" />);

    expect(screen.getByRole("link", { name: "Clear Search" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(
      screen.getByRole("searchbox", { name: "Search for a movie" }),
    ).toHaveValue("Alien");
  });

  it("keeps normal search validation on the home page", () => {
    render(<SearchBar />);

    expect(
      screen.queryByRole("link", { name: "Clear Search" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Search" })).toBeDisabled();

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Alien" },
    });
    expect(screen.getByRole("button", { name: "Search" })).toBeEnabled();
  });
});
