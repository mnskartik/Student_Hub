# Shared UI components

Small, typed building blocks that keep pages consistent. Import them from the
barrel:

```tsx
import { Button, ButtonLink, Card, Badge } from "@/components/ui";
```

| Component       | Use for                                         | Options                                                                |
| --------------- | ----------------------------------------------- | ---------------------------------------------------------------------- |
| `Button`        | An action on the current page                   | `variant`: primary · secondary · ghost · danger; `size`: sm · md · lg  |
| `ButtonLink`    | Navigation that should look like a button       | Same as `Button`; takes every `next/link` prop                         |
| `buttonStyles`  | Button classes for an element you don't control | `{ variant, size }`                                                    |
| `Card`          | A bordered surface grouping related content     | `flush` removes padding                                                |
| `CardHeader`    | A divided header row inside a `flush` card      |                                                                        |
| `Input`         | A labelled text field                           | `label` (required), `hint`, `error`, `size`: sm · md                   |
| `Badge`         | A short, non-interactive status or label        | `variant`: neutral · accent · danger; `dot`                            |
| `PageContainer` | The outer wrapper of every standard page        | Site width, vertical padding, `gap-12` between children                |
| `Container`     | Site width inside a full-bleed band (hero)      | `className` for vertical padding                                       |
| `PageHeader`    | A page's h1, intro and page actions             | `title`, `description`, `actions`, `breadcrumbs`                       |
| `Breadcrumbs`   | Path to a nested page (2+ levels deep only)     | `items`: `{ label, href? }[]`, current page last                       |
| `SectionHeader` | The title and intro of a page or section        | `as`: h1 · h2 · h3; `id`; `description`; `actions`                     |
| `EmptyState`    | Nothing to show yet: no results, no items, 404  | `title`, `description`, `icon`, `action`, `headingAs`: h2 · h3         |
| `ErrorState`    | Content failed to load (`role="alert"`)         | `title`, `description`, `onRetry`, `retryLabel`, `action`, `headingAs` |
| `LoadingState`  | A list or page is loading (`role="status"`)     | `label`, `showLabel`, `rows`, `layout`: list · cards                   |
| `Skeleton`      | One placeholder block, for custom loading UIs   | Size with `className`                                                  |

## Conventions

- **Use the design tokens** from `src/app/globals.css` (`bg-surface`,
  `text-muted`, `border-line`, `text-accent`, `text-danger`, …), not raw
  Tailwind palette colours.
- **Focus:** every interactive element uses `focusRing` from
  `@/lib/styles`. Don't remove outlines.
- **Extend, don't fork:** components pass through native props and
  `className`, merged with `cn()` from `@/lib/cn`. Use `className` for layout
  (margins, width). If you need a new look, add a variant here instead of
  restyling at the call site.
- **Buttons vs links:** `Button` for actions (it defaults to `type="button"`),
  `ButtonLink` for navigation. Never put `onClick` navigation on a `Button`.
- **Accessibility:** `Input` always has a visible label; `error` sets
  `aria-invalid` and links the message with `aria-describedby`. Pass decorative
  icons with `aria-hidden` (the icons in `@/components/icons` already are).
- **Disabled:** use the native `disabled` attribute on `Button`/`Input`. For a
  `ButtonLink` that can't be used, set `aria-disabled` and remove the `href`
  target, or render a disabled `Button` instead.
- **Page layout:** a page is `<PageContainer>` → `<PageHeader>` → content.
  Don't add your own width, side padding or top/bottom margins; the container
  spaces its children. Full-bleed bands use `Container` inside. Pass
  `breadcrumbs` only on nested pages (e.g. Resources / a resource), with real
  routes as `href`; top-level sections are already marked in the main nav.
- **Page states:** every list shows one of `LoadingState`, `ErrorState` or
  `EmptyState` when it has no items to render. Only give an action that works
  today. `ErrorState` shows "Try again" only when you pass `onRetry`, so leave
  it out when nothing can be retried (in an `error.tsx`, pass Next's `retry`).
  Wrap custom `Skeleton`s in an element with `role="status"` and a text label.
- **New component?** Add it here only once two or more places need it, export
  it from `index.ts`, and add a row to the table above.
