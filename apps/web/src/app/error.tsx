"use client";

import { useEffect } from "react";

import { ButtonLink, ErrorState, PageContainer } from "@/components/ui";

export default function RouteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer>
      <h1 className="sr-only">Something went wrong</h1>
      <ErrorState
        description="This page couldn't be loaded. Trying again often fixes it."
        onRetry={retry}
        action={
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        }
      />
    </PageContainer>
  );
}
