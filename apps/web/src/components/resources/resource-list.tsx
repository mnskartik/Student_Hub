import { NavIcon } from "@/components/icons";
import { EmptyState } from "@/components/ui";
import type { Resource } from "@/lib/resources/types";

import { ResourceCard } from "./resource-card";

type ResourceListProps = {
  resources: readonly Resource[];
  /** Id of the heading that names this list. */
  labelledBy?: string;
};

/** A responsive grid of resource cards: one column on phones, two on tablets,
 * three on wide screens. */
export function ResourceList({ resources, labelledBy }: ResourceListProps) {
  if (resources.length === 0) {
    return (
      <EmptyState
        headingAs="h3"
        icon={<NavIcon href="/resources" className="size-6" />}
        title="No resources yet"
        description="Shared notes, guides and past papers will be listed here once they are added."
      />
    );
  }

  return (
    <ul
      aria-labelledby={labelledBy}
      className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
    >
      {resources.map((resource) => (
        <li key={resource.id}>
          <ResourceCard resource={resource} />
        </li>
      ))}
    </ul>
  );
}
