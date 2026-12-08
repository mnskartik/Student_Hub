import type { ReactNode } from "react";

import { CheckIcon } from "@/components/icons";
import {
  Badge,
  Card,
  CardHeader,
  PageContainer,
  PageHeader,
} from "@/components/ui";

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
    <PageContainer>
      <PageHeader title={title} description={description} />

      {children}

      <Card flush className="max-w-2xl">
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
    </PageContainer>
  );
}
