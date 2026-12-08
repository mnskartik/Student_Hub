import type { Metadata } from "next";

import { NavIcon } from "@/components/icons";
import { SectionPlaceholder } from "@/components/section-placeholder";
import { EmptyState } from "@/components/ui";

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
    >
      <EmptyState
        icon={<NavIcon href="/community" className="size-6" />}
        title="No posts yet"
        description="Questions and discussions from other students will appear here."
      />
    </SectionPlaceholder>
  );
}
