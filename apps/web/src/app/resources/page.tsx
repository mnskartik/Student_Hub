import type { Metadata } from "next";

import { ResourceList } from "@/components/resources/resource-list";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { Badge, SectionHeader } from "@/components/ui";
import { MOCK_RESOURCES } from "@/lib/resources/mock-resources";

export const metadata: Metadata = {
  title: "Study Resources",
};

export default function ResourcesPage() {
  const count = MOCK_RESOURCES.length;

  return (
    <SectionPlaceholder
      title="Study Resources"
      description="Browse notes, study material, previous-year questions and useful links."
      plannedFeatures={[
        "Search, filter and sort resources by subject and level",
        "Upload or link notes, guides and past papers",
        "Bookmarks and clear attribution",
        "Report inaccurate or inappropriate content",
      ]}
    >
      <section aria-labelledby="all-resources" className="flex flex-col gap-6">
        <SectionHeader
          id="all-resources"
          title="All resources"
          description={`${count} ${count === 1 ? "resource" : "resources"}`}
          actions={<Badge>Sample data</Badge>}
        />
        <ResourceList resources={MOCK_RESOURCES} labelledBy="all-resources" />
      </section>
    </SectionPlaceholder>
  );
}
