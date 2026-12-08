import type { Metadata } from "next";

import { NavIcon } from "@/components/icons";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Study Resources",
};

export default function ResourcesPage() {
  return (
    <SectionPlaceholder
      title="Study Resources"
      description="Find, share and bookmark helpful study material."
      plannedFeatures={[
        "Search, filter and sort resources by subject and level",
        "Upload or link notes, guides and past papers",
        "Bookmarks and clear attribution",
        "Report inaccurate or inappropriate content",
      ]}
    >
      <EmptyState
        icon={<NavIcon href="/resources" className="size-6" />}
        title="No resources yet"
        description="Shared notes, guides and past papers will be listed here once they are added."
      />
    </SectionPlaceholder>
  );
}
