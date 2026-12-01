import Link from "next/link";

import { NAV_ITEMS } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="border-line bg-surface border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-ink font-medium">Student Life Hub</p>
          <p className="text-muted mt-1">Open source and student-first.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted hover:text-ink focus-visible:outline-accent rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
