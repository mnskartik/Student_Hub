"use client";

import { useId, type ComponentProps } from "react";

import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/styles";

export type InputSize = "sm" | "md";

const SIZES: Record<InputSize, string> = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3 text-[15px]",
};

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /** Visible label. Always give one; it is linked to the input. */
  label: string;
  /** Helper text shown below the input. Hidden while `error` is set. */
  hint?: string;
  /** Error message. Marks the input invalid and is announced with it. */
  error?: string;
  size?: InputSize;
};

/** A labelled text input with optional hint and error message. */
export function Input({
  label,
  hint,
  error,
  size = "md",
  id,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className="text-ink text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "bg-surface text-ink placeholder:text-muted w-full rounded-lg border transition-colors",
          "disabled:bg-subtle disabled:cursor-not-allowed disabled:opacity-60",
          error
            ? "border-danger focus-visible:outline-danger"
            : "border-line-strong hover:border-muted",
          focusRing,
          SIZES[size],
        )}
        {...props}
      />
      {message && (
        <p
          id={messageId}
          className={cn("text-sm", error ? "text-danger" : "text-muted")}
        >
          {message}
        </p>
      )}
    </div>
  );
}
