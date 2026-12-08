import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useId } from "react";

import { cn } from "~/lib/cn";

interface FormFieldProps
  extends Omit<ComponentPropsWithoutRef<"input">, "id" | "className"> {
  label: string;
  /** Validation message. When set, the field is flagged invalid and the message is announced. */
  error?: string;
  /** Optional content rendered at the end of the input. */
  endAdornment?: ReactNode;
  /** Optional id; generated when omitted. */
  id?: string;
  className?: string;
}

/**
 * Labelled input with an accessible inline error.
 * The error is linked via aria-describedby, the input gets aria-invalid, and
 * the message sits in a role="alert" region so screen readers announce it.
 */
export function FormField({
  label,
  error,
  endAdornment,
  id,
  className = "",
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <input
          {...inputProps}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "min-h-11 w-full rounded-md border bg-surface px-3 py-2 text-base text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
            endAdornment && "pr-11",
            error
              ? "border-red-400 focus-visible:outline-red-400"
              : "border-border focus-visible:border-brand-400 focus-visible:outline-brand-400",
          )}
        />
        {endAdornment ? (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {endAdornment}
          </div>
        ) : null}
      </div>
      <p id={errorId} role="alert" className="min-h-5 text-xs text-red-300">
        {error}
      </p>
    </div>
  );
}
