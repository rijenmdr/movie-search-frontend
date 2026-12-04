"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "~/components/Button";

interface SectionErrorProps {
  title?: string;
  message?: string;
  retryable?: boolean;
}

export function SectionError({
  title = "Something went wrong",
  message = "We couldn't load this section. Please try again.",
  retryable = true,
}: SectionErrorProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-md border border-border bg-surface p-4"
    >
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted">{message}</p>
      </div>
       {retryable && (
      <Button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => router.refresh())}
      >
        {isPending ? "Retrying…" : "Try again"}
      </Button>
      )}
    </div>
  );
}
