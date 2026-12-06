import type { Metadata } from "next";

import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink, EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="animate-fade-in mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="sr-only">Page not found</h1>
      <EmptyState
        title="We couldn't find that page"
        description="The link may be broken, or the page may have moved. Try one of the main sections instead."
        action={
          <>
            <ButtonLink href="/dashboard">
              Go to dashboard
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Back to home
            </ButtonLink>
          </>
        }
      />
    </div>
  );
}
