import type { ComponentPropsWithoutRef } from "react";

import { cn } from "~/lib/cn";

type ButtonProps = ComponentPropsWithoutRef<"button">;

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "min-h-11 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 disabled:opacity-60",
        className,
      )}
    />
  );
}