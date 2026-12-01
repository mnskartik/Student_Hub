import Link from "next/link";

import { ArrowRightIcon, NavIcon } from "@/components/icons";
import { NAV_ITEMS } from "@/lib/navigation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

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
          <p className="border-line bg-canvas text-body inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span
              aria-hidden="true"
              className="bg-accent size-1.5 rounded-full"
            />
            Free · Open source · Student-first
          </p>
          <h1 className="text-ink mt-6 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-6xl">
            Everything you need to learn, grow and stay organized.
          </h1>
          <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed">
            Study resources, career opportunities, planning tools and a
            supportive community, together in one calm, focused place.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className={`bg-ink hover:bg-body inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-colors ${focusRing}`}
            >
              Go to dashboard
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href="/resources"
              className={`border-line-strong bg-surface text-ink hover:bg-subtle inline-flex items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors ${focusRing}`}
            >
              Browse study resources
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
      >
        <div className="max-w-xl">
          <h2
            id="features-heading"
            className="text-ink text-2xl font-semibold tracking-tight"
          >
            What you can do here
          </h2>
          <p className="text-muted mt-2">
            Five focused spaces, each built around one part of student life.
          </p>
        </div>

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
          <h2
            id="principles-heading"
            className="text-ink text-2xl font-semibold tracking-tight"
          >
            Built on a few simple principles
          </h2>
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
