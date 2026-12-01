import type { Metadata } from "next";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = {
  title: "Community",
};

export default function CommunityPage() {
  return (
    <SectionPlaceholder
      title="Community"
      description="Ask questions, share ideas and learn together."
      plannedFeatures={[
        "Posts, comments, reactions and tags",
        "Report and block tools",
        "Moderation and spam prevention",
      ]}
    />
  );
}
