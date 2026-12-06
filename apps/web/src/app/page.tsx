import Link from "next/link";

import { ArrowRightIcon, NavIcon } from "@/components/icons";
import { Badge, ButtonLink, SectionHeader } from "@/components/ui";
import { NAV_ITEMS } from "@/lib/navigation";
import { focusRing } from "@/lib/styles";

const PRINCIPLES = [
  {
    title: "Free for every student",
    body: "No paywalls on the things you need to study, plan and find opportunities.",
  },
  {
    title: "Private by default",
    body: "Your planner and personal data stay yours. Nothing is shared unless you choose.",
  },
  {
    title: "Open source",
    body: "Built in the open, so anyone can see how it works and help improve it.",
  },
];

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="border-line bg-surface border-b">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
          <Badge dot className="px-3 py-1">
            Free · Open source · Student-first
          </Badge>
          <h1 className="text-ink mt-6 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-6xl">
            Everything you need to learn, grow and stay organized.
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">
            Study resources, career opportunities, planning tools and a
            supportive community, together in one calm, focused place.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/dashboard" size="lg">
              Go to dashboard
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="/resources" size="lg" variant="secondary">
              Browse study resources
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
      >
        <SectionHeader
          id="features-heading"
          title="What you can do here"
          description="Five focused spaces, each built around one part of student life."
        />

        <ul className="border-line bg-line mt-10 grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.href} className="bg-surface">
              <Link
                href={item.href}
                className={`group hover:bg-canvas flex h-full flex-col p-6 transition-colors focus-visible:-outline-offset-2 ${focusRing}`}
              >
                <span className="bg-accent-soft text-accent grid size-10 place-items-center rounded-lg">
                  <NavIcon href={item.href} className="size-5" />
                </span>
                <h3 className="text-ink mt-5 font-medium">{item.label}</h3>
                <p className="text-muted mt-1.5 flex-1 text-sm leading-relaxed">
                  {item.description}
                </p>
                <span className="text-accent mt-5 inline-flex items-center gap-1 text-sm font-medium">
                  Open
                  <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="principles-heading"
        className="border-line bg-surface border-t"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeader
            id="principles-heading"
            title="Built on a few simple principles"
          />
          <dl className="mt-10 grid gap-10 sm:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-line border-t pt-5">
                <dt className="text-ink font-medium">{p.title}</dt>
                <dd className="text-muted mt-2 text-sm leading-relaxed">
                  {p.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
