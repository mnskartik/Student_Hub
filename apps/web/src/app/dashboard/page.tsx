import type { Metadata } from "next";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <SectionPlaceholder
      title="Dashboard"
      description="Your personal overview of everything happening today."
      plannedFeatures={[
        "Today's tasks and schedule",
        "Saved resources and opportunities",
        "Recent community activity",
        "Quick links to core features",
      ]}
    />
  );
}
