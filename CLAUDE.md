# @betterone/ui — instructions for agents

This repository is the code version of the **Gaga DS** Figma design system
(https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS). It is a React component library
built with Vite, React, TypeScript, Tailwind CSS v4 and shadcn/ui (restyled to Gaga DS tokens),
catalogued in Storybook. Every component is linked to its Figma component with Code Connect.

Read this file before building any UI with this library, and before changing the library itself.
`PLAN.md` holds the build plan and the decisions behind it.

> Status: under construction. The **Component catalog** below lists what exists today.
> If a component is not listed as built, do not import it — it does not exist yet.

---

## 1. Using the library in an app

```bash
npm install github:abdulathul/Agent-Ready-DS-with-Claude
```

```tsx
// once, at the app root
import "@betterone/ui/styles.css";            // tokens, Tailwind theme, bundled fonts
import { ThemeProvider } from "@betterone/ui";

<ThemeProvider defaultTheme="dark">{/* app */}</ThemeProvider>;

// anywhere
import { Button } from "@betterone/ui";
import { Icon } from "@betterone/ui/icons";
```

### Hard rules (do not break these)
1. **Use library components first.** Before writing any button, input, dialog, menu, card, etc.,
   check the catalog below. Never re-create a component that exists here.
2. **No hard-coded design values.** No hex/rgb colors, no px font sizes, no arbitrary spacing or
   radius (`p-[13px]`, `text-[#333]`, `rounded-[7px]`). Use token utilities only (section 3).
3. **Use semantic color pairs.** A surface and its text always come as a pair:
   `bg-primary text-primary-foreground`, `bg-card text-card-foreground`,
   `bg-destructive-muted text-destructive` … Never put `text-foreground` on a colored fill.
4. **Both themes must work.** The default theme is **dark**. Light is `data-theme="light"`.
   Never write colors that only work in one theme; never use `dark:` to swap raw colors —
   semantic tokens already switch.
5. **Icons come from the curated set** (`@betterone/ui/icons`, Phosphor Regular). Only reach for
   another Phosphor icon if none of the curated 54 fits, and say so.
6. **Accessibility:** icon-only buttons need `aria-label`; every input needs a `Label`/`Field`;
   don't remove focus rings; keep touch targets ≥ 44px on touch layouts (the size tokens do this).

---

## 2. Props: how Figma maps to React

Figma component properties become React props by one fixed rule:

| Figma | React | Example |
|---|---|---|
| Variant property name | camelCase prop | `Variant` → `variant`, `Size` → `size` |
| Variant values | lowercase string | `Variant=Destructive` → `variant="destructive"` |
| `Size` | `"sm" \| "md" \| "lg"`, default `"md"` | `Size=lg` → `size="lg"` |
| Boolean variant (`true/false`) | boolean prop | `Checked=true` → `checked` |
| `State=Hover/Focus` | **not a prop** (CSS states) | — |
| `State=Disabled` | `disabled` | — |
| Text property (`Label`, `Text`) | `children` (or named prop if not the main content) | `Label` → `children` |
| `Show X` boolean + `X` instance swap | one optional `x?: ReactNode` prop; shown when provided | `Show leading icon` + `Leading icon` → `leadingIcon={<Icon name="plus" />}` |

When a Figma frame is given to you, read the Code Connect snippet (Figma MCP `get_design_context`
returns it) — it shows the exact import and props to use.

---

## 3. Tokens

Source of truth: Figma variables → `tokens/figma-variables.json` (snapshot) →
`src/styles/tokens.css` (generated — **never edit by hand**; run `pnpm tokens`).

- **Colors** (Tailwind utilities `bg-*`, `text-*`, `border-*`, `ring-*`):
  `background foreground card card-foreground popover popover-foreground primary primary-foreground
  primary-hover secondary secondary-foreground muted muted-foreground accent accent-foreground
  destructive destructive-foreground destructive-muted success success-foreground success-muted
  warning warning-foreground warning-muted warning-muted-foreground info info-foreground info-muted
  border input ring overlay chart-1…chart-5 sidebar sidebar-foreground sidebar-primary
  sidebar-primary-foreground sidebar-accent sidebar-accent-foreground sidebar-border sidebar-ring`
- **Spacing:** Tailwind's default 4px scale (`p-2` = 8px, `gap-4` = 16px), matching Figma `spacing/*`.
- **Radius:** `rounded-sm` 6 · `rounded-md` 8 · `rounded-lg` 10 · `rounded-xl` 14 · `rounded-2xl` 18 ·
  `rounded-3xl` 22 · `rounded-4xl` 26 · `rounded-full`.
- **Type:** fonts `font-sans` (Inter, body), `font-heading` (Geist), `font-display` (Tanker, brand only),
  `font-mono` (JetBrains Mono). Sizes `text-xs`…`text-6xl` carry their line heights.
  Prefer the text-style classes that mirror Figma text styles (`text-style-h1`, `text-style-body` …,
  listed in `src/styles/theme.css`).
- **Control sizes:** `h-control-sm|md|lg` — 40/44/48px on touch layouts, 32/36/40px from 1024px up.
- **Icon sizes:** `xs` 12 · `sm` 16 · `md` 20 · `lg` 24.
- **Shadows:** `shadow-xs` … `shadow-2xl`. **Z-index:** `z-dropdown`, `z-modal`, `z-popover`, `z-toast` …

---

## 4. Component catalog

| Component | Import | Figma | Use for | Don't use for | Status |
|---|---|---|---|---|---|
| _(filled in as components are built)_ | | | | | |

---

## 5. Working on the library itself

```bash
pnpm install
pnpm storybook     # catalog at http://localhost:6006
pnpm test          # unit + story tests with accessibility checks
pnpm typecheck && pnpm lint
pnpm build         # dist/
pnpm tokens        # regenerate tokens.css from tokens/figma-variables.json
```

### Adding or changing a component — checklist
1. Start from the shadcn version (`pnpm dlx shadcn@latest add <name>`), then restyle it to tokens.
2. Props follow section 2 exactly; read the Figma component's properties first (Figma MCP).
3. Folder `src/components/<name>/` with `<Name>.tsx`, `<Name>.stories.tsx`
   (every variant × size × state, light and dark), `<Name>.test.tsx`, `<Name>.figma.tsx`
   (Code Connect, maps every Figma property), `index.ts`; export from `src/index.ts`.
4. JSDoc on the component (copy the Figma description) and on every prop.
5. Add a row to the catalog above.
6. `pnpm typecheck && pnpm lint && pnpm test && npx figma connect parse` must pass. Commit.

### Never
- Never edit `src/styles/tokens.css` by hand.
- Never push to GitHub or run `figma connect publish` — the owner does sign-ins and publishing.
- Never handle passwords, API keys or tokens.
