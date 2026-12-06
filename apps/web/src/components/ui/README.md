# Shared UI components

Small, typed building blocks that keep pages consistent. Import them from the
barrel:

```tsx
import { Button, ButtonLink, Card, Badge } from "@/components/ui";
```

| Component       | Use for                                         | Options                                                               |
| --------------- | ----------------------------------------------- | --------------------------------------------------------------------- |
| `Button`        | An action on the current page                   | `variant`: primary · secondary · ghost · danger; `size`: sm · md · lg |
| `ButtonLink`    | Navigation that should look like a button       | Same as `Button`; takes every `next/link` prop                        |
| `buttonStyles`  | Button classes for an element you don't control | `{ variant, size }`                                                   |
| `Card`          | A bordered surface grouping related content     | `flush` removes padding                                               |
| `CardHeader`    | A divided header row inside a `flush` card      |                                                                       |
| `Input`         | A labelled text field                           | `label` (required), `hint`, `error`, `size`: sm · md                  |
| `Badge`         | A short, non-interactive status or label        | `variant`: neutral · accent · danger; `dot`                           |
| `SectionHeader` | The title and intro of a page or section        | `as`: h1 · h2 · h3; `id`; `description`; `actions`                    |
| `EmptyState`    | Nothing to show yet: no results, no items, 404  | `title`, `description`, `icon`, `action`                              |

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
- **New component?** Add it here only once two or more places need it, export
  it from `index.ts`, and add a row to the table above.
