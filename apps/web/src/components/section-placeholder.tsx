import Link from "next/link";

import { CheckIcon } from "@/components/icons";

type SectionPlaceholderProps = {
  title: string;
  description: string;
  plannedFeatures: string[];
};

export function SectionPlaceholder({
  title,
  description,
  plannedFeatures,
}: SectionPlaceholderProps) {
  return (
    <div className="animate-fade-in mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-muted text-sm">
        <Link
          href="/"
          className="hover:text-ink focus-visible:outline-accent rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Home
        </Link>
        <span aria-hidden="true" className="text-line-strong mx-2">
          /
        </span>
        <span aria-current="page" className="text-body">
          {title}
        </span>
      </nav>

      <header className="mt-6 max-w-2xl">
        <h1 className="text-ink text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="text-muted mt-3 text-lg leading-relaxed">{description}</p>
      </header>

      <section
        aria-labelledby="coming-soon"
        className="border-line bg-surface mt-12 max-w-2xl rounded-xl border"
      >
        <div className="border-line flex items-center justify-between gap-4 border-b px-6 py-4">
          <h2 id="coming-soon" className="text-ink text-sm font-medium">
            What&apos;s planned
          </h2>
          <span className="bg-accent-soft text-accent rounded-full px-2.5 py-0.5 text-xs font-medium">
            In progress
          </span>
        </div>
        <ul className="divide-line divide-y">
          {plannedFeatures.map((feature) => (
            <li
              key={feature}
              className="text-body flex items-start gap-3 px-6 py-3.5 text-[15px]"
            >
              <CheckIcon className="text-accent mt-0.5 size-4 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
