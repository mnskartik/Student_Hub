"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { CloseIcon, MenuIcon } from "@/components/icons";
import { NAV_ITEMS, isActivePath } from "@/lib/navigation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // The mobile menu closes itself whenever the route changes.
  const menuOpen = openFor === pathname;

  return (
    <header className="border-line bg-surface/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className={`text-ink flex items-center gap-2.5 rounded-md text-[15px] font-semibold tracking-tight ${focusRing}`}
        >
          <span
            aria-hidden="true"
            className="bg-ink grid size-7 place-items-center rounded-md text-[11px] font-bold tracking-wide text-white"
          >
            SH
          </span>
          Student Life Hub
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "inline-block rounded-md px-3 py-1.5 text-sm transition-colors",
                      focusRing,
                      active
                        ? "bg-subtle text-ink font-medium"
                        : "text-muted hover:text-ink",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={`text-body hover:bg-subtle inline-flex size-9 items-center justify-center rounded-md transition-colors md:hidden ${focusRing}`}
          aria-controls="mobile-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setOpenFor(menuOpen ? null : pathname)}
        >
          {menuOpen ? (
            <CloseIcon className="size-5" />
          ) : (
            <MenuIcon className="size-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="animate-fade-in border-line bg-surface border-t md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "block rounded-md px-3 py-2.5 text-[15px]",
                      focusRing,
                      active ? "bg-subtle text-ink font-medium" : "text-body",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
