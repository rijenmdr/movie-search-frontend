"use client";

import Form from "next/form";
import Link from "next/link";
import { useState } from "react";

import { Button } from "~/components/Button";
import { FormField } from "~/components/FormField";

interface SearchBarProps {
  query?: string;
}

export function SearchBar({ query = "" }: SearchBarProps) {
  const [value, setValue] = useState(query);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    if (!value.trim()) {
      event.preventDefault();
    }
  }

  return (
    <div className="flex items-center gap-4">
      <Form
        role="search"
        action="/"
        noValidate
        onSubmit={handleSubmit}
        className="flex w-full max-w-md items-start gap-2"
      >
        <FormField
          label="Search for a movie"
          name="query"
          type="search"
          value={value}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setValue(event.target.value)
          }
          placeholder="Search for a movie…"
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={!value.trim()}
          className="mt-6 min-w-24 disabled:opacity-50"
        >
          Search
        </Button>
      </Form>
      {query && (
        <Link href="/" className="w-fit text-sm text-foreground underline">
          Clear Search
        </Link>
      )}
    </div>
  );
}
