import type { Metadata } from "next";

import { SectionPlaceholder } from "@/components/section-placeholder";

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
    />
  );
}
