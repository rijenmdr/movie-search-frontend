import type { ComponentPropsWithoutRef } from "react";

import { cn } from "~/lib/cn";

type ClearButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  label?: string;
};

export function ClearButton({
  label = "Clear search",
  className,
  type = "button",
  ...props
}: ClearButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={cn(
        "grid size-8 place-items-center rounded-full text-muted hover:bg-surface-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand-400",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    </button>
  );
}
