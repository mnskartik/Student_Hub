import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem } from "./breadcrumbs";
import { SectionHeader } from "./section-header";

export type PageHeaderProps = {
  /** The page's h1. Every page has exactly one. */
  title: ReactNode;
  description?: ReactNode;
  /** Page-level actions beside the title on wide screens, below it on narrow
   * ones. Only pass actions that work today. */
  actions?: ReactNode;
  /** Only for nested pages; see `Breadcrumbs`. */
  breadcrumbs?: readonly BreadcrumbItem[];
  className?: string;
};

/** The title block at the top of a page: optional breadcrumbs, the h1, an
 * intro line and page actions. */
export function PageHeader({
  title,
  description,
  actions,
  breadcrumbs,
  className,
}: PageHeaderProps) {
  return (
    <div className={className}>
      {breadcrumbs && breadcrumbs.length > 1 && (
        <Breadcrumbs items={breadcrumbs} className="mb-6" />
      )}
      <SectionHeader
        as="h1"
        title={title}
        description={description}
        actions={actions}
      />
    </div>
  );
}
