"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CloseIcon, MenuIcon, NavIcon } from "@/components/icons";
import { NAV_ITEMS, isActivePath } from "@/lib/navigation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Matches Tailwind's `md` breakpoint, where the desktop nav takes over. */
const DESKTOP_QUERY = "(min-width: 48rem)";

export function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // Tying "open" to the pathname it was opened on means the menu closes
  // itself whenever the route changes.
  const menuOpen = openFor === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setOpenFor(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenFor(null);
      toggleRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenFor(null);
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenFor(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onViewportChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="border-line bg-surface/85 sticky top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          onClick={closeMenu}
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
                        ? "bg-accent-soft text-accent font-medium"
                        : "text-muted hover:text-ink hover:bg-subtle/60",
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
          ref={toggleRef}
          type="button"
          className={`text-body hover:bg-subtle inline-flex size-10 items-center justify-center rounded-md transition-colors md:hidden ${focusRing}`}
          aria-controls="mobile-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close main menu" : "Open main menu"}
          onClick={() => setOpenFor(menuOpen ? null : pathname)}
        >
          {menuOpen ? (
            <CloseIcon className="size-5" />
          ) : (
            <MenuIcon className="size-5" />
          )}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main mobile"
        hidden={!menuOpen}
        className="animate-fade-in border-line bg-surface border-t md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-0.5 px-5 py-2 sm:px-8">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  // Also closes when tapping the page you're already on,
                  // where the pathname doesn't change.
                  onClick={closeMenu}
                  className={[
                    "flex items-center gap-3 rounded-md border-l-2 px-3 py-3 text-[15px]",
                    focusRing,
                    active
                      ? "border-accent bg-subtle text-ink font-medium"
                      : "text-body hover:bg-subtle/60 border-transparent",
                  ].join(" ")}
                >
                  <NavIcon
                    href={item.href}
                    className={`size-[18px] ${active ? "text-accent" : "text-muted"}`}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
