import Link from "next/link";
import type { ReactNode } from "react";

import { CheckIcon } from "@/components/icons";
import { Badge, Card, CardHeader, SectionHeader } from "@/components/ui";
import { focusRing } from "@/lib/styles";

type SectionPlaceholderProps = {
  title: string;
  description: string;
  plannedFeatures: string[];
  /** The section's main content, e.g. its list or an empty state. Shown above
   * the planned-features card. */
  children?: ReactNode;
};

export function SectionPlaceholder({
  title,
  description,
  plannedFeatures,
  children,
}: SectionPlaceholderProps) {
  return (
    <div className="animate-fade-in mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-muted text-sm">
        <Link
          href="/"
          className={`hover:text-ink rounded transition-colors ${focusRing}`}
        >
          Home
        </Link>
        <span aria-hidden="true" className="text-line-strong mx-2">
          /
        </span>
        <span aria-current="page" className="text-body">
          {title}
        </span>
      </nav>

      <SectionHeader
        as="h1"
        title={title}
        description={description}
        className="mt-6"
      />

      {children && <div className="mt-12">{children}</div>}

      <Card flush className="mt-12 max-w-2xl">
        <section aria-labelledby="coming-soon">
          <CardHeader>
            <h2 id="coming-soon" className="text-ink text-sm font-medium">
              What&apos;s planned
            </h2>
            <Badge variant="accent">In progress</Badge>
          </CardHeader>
          <ul className="divide-line divide-y">
            {plannedFeatures.map((feature) => (
              <li
                key={feature}
                className="text-body flex items-start gap-3 px-6 py-3.5 text-[15px]"
              >
                <CheckIcon className="text-accent mt-0.5 size-4 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </Card>
    </div>
  );
}
