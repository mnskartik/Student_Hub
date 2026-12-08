import Link from "next/link";

import { NAV_ITEMS } from "@/lib/navigation";
import { focusRing, pageWidth } from "@/lib/styles";

export function SiteFooter() {
  return (
    <footer className="border-line bg-surface border-t">
      <div
        className={`${pageWidth} flex flex-col gap-6 py-10 text-sm md:flex-row md:items-center md:justify-between`}
      >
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
                  className={`text-muted hover:text-ink rounded transition-colors ${focusRing}`}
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
