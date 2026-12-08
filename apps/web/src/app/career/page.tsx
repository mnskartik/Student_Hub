import type { Metadata } from "next";

import { NavIcon } from "@/components/icons";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Career",
};

export default function CareerPage() {
  return (
    <SectionPlaceholder
      title="Career"
      description="Discover jobs, internships, scholarships, hackathons and events."
      plannedFeatures={[
        "Listings with eligibility, deadline and source link",
        "Search and filters by type, location and work mode",
        "Submission and verification dates on every listing",
        "Report expired or suspicious listings",
      ]}
    >
      <EmptyState
        icon={<NavIcon href="/career" className="size-6" />}
        title="No opportunities yet"
        description="Jobs, internships, scholarships and events will be listed here, each with its deadline and source."
      />
    </SectionPlaceholder>
  );
}
