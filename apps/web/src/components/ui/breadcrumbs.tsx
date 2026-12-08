import Link from "next/link";

import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/styles";

export type BreadcrumbItem = {
  label: string;
  /** Must be an existing route. Leave out for the current page. */
  href?: string;
};

export type BreadcrumbsProps = {
  /** Ancestors first, current page last. */
  items: readonly BreadcrumbItem[];
  className?: string;
};

/** The path from a section down to a nested page. Only use it two or more
 * levels deep (e.g. Resources / Calculus notes): top-level sections are
 * already marked in the main navigation. */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("text-muted text-sm", className)}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2"
            >
              {index > 0 && (
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
              )}
              {item.href && !isCurrent ? (
                <Link
                  href={item.href}
                  className={cn(
                    "hover:text-ink rounded transition-colors",
                    focusRing,
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "page" : undefined}
                  className="text-body"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
