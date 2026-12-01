import type { Metadata } from "next";

import { SectionPlaceholder } from "@/components/section-placeholder";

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
    />
  );
}
