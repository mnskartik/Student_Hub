import type { Metadata } from "next";

import { SectionPlaceholder } from "@/components/section-placeholder";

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
    />
  );
}
