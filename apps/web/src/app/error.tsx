"use client";

import { useEffect } from "react";

import { ButtonLink, ErrorState } from "@/components/ui";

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
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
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
    </div>
  );
}
