import type { ComponentPropsWithoutRef } from "react";

import { useId } from "react";

interface FormFieldProps
  extends Omit<ComponentPropsWithoutRef<"input">, "id" | "className"> {
  label: string;
  /** Validation message. When set, the field is flagged invalid and the message is announced. */
  error?: string;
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
  id,
  className = "",
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        {...inputProps}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-11 w-full rounded-md border bg-surface px-3 py-2 text-base text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm ${
          error
            ? "border-red-400 focus-visible:outline-red-400"
            : "border-border focus-visible:border-brand-400 focus-visible:outline-brand-400"
        }`}
      />
      <p id={errorId} role="alert" className="min-h-5 text-xs text-red-300">
        {error}
      </p>
    </div>
  );
}
