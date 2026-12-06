import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3";

const TITLE_SIZES: Record<HeadingLevel, string> = {
  h1: "text-3xl sm:text-4xl",
  h2: "text-2xl",
  h3: "text-lg",
};

export type SectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Heading element; also sets the title size. */
  as?: HeadingLevel;
  /** Id for the heading, so a section can use `aria-labelledby`. */
  id?: string;
  /** Content placed beside the title on wide screens, e.g. a button. */
  actions?: ReactNode;
  className?: string;
};

/** The title and intro text at the top of a page or section. */
export function SectionHeader({
  title,
  description,
  as: Heading = "h2",
  id,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <Heading
          id={id}
          className={cn(
            "text-ink font-semibold tracking-tight",
            TITLE_SIZES[Heading],
          )}
        >
          {title}
        </Heading>
        {description && (
          <p
            className={cn(
              "text-muted leading-relaxed",
              Heading === "h1" ? "mt-3 text-lg" : "mt-2",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 gap-3">{actions}</div>}
    </header>
  );
}
