import type { Metadata } from "next";

import { NavIcon } from "@/components/icons";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Planner",
};

export default function PlannerPage() {
  return (
    <SectionPlaceholder
      title="Planner"
      description="Organize your tasks, schedule and deadlines. Private by default."
      plannedFeatures={[
        "Tasks with due dates, status and priority",
        "Schedule items with start and end times",
        "Exam and assignment deadlines",
      ]}
    >
      <EmptyState
        icon={<NavIcon href="/planner" className="size-6" />}
        title="Nothing planned yet"
        description="Your tasks, schedule and deadlines will appear here. Only you will be able to see them."
      />
    </SectionPlaceholder>
  );
}
