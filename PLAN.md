# PLAN — Gaga DS → @betterone/ui (agent-ready React library)

## Context
The Figma file "Gaga_DS" (key `6LZ8qUS1taVJUP5x5q3KMk`) is a well-built shadcn-flavoured design system.
Goal: a real React library on GitHub (`abdulathul/Agent-Ready-DS-with-Claude`, public, currently empty)
that Claude and other agents can read and build with correctly. Figma components point to the real
code through Code Connect. The local folder `betterone-design-system` is empty and not yet a git repo.
Tools present: Node 24, pnpm 12, git. No `gh` CLI (not needed: the user pushes).

## Audit findings (read-only, 2026-11-30)

**Strong already:** 9 variable collections; Primitives (hidden) → Semantic aliases (100%).
Semantic/Color has 45 tokens with Light + Dark, correct scopes, shadcn names, and Web code syntax
`var(--name)`. Type/radius/icon/layout tokens use Tailwind v4–style code syntax. Semantic/Layout has
Mobile/Tablet/Desktop modes (control-md 44px touch / 36px desktop). 13 text styles all variable-bound.
~132 components + 54 Phosphor icons, no unbound colors in components, auto layout almost everywhere.

**Fix list**
- P0-1 Duplicate published sets: `Atoms/Button` (keep 8:434, 59 uses; delete 53:3537, 0 uses) and
  `Atoms/Icon Button` (keep 8:579; delete 53:3828, already missing Secondary). Rebuild dark showcase
  frame 53:3530 with instances in Dark mode.
- P0-2 Contrast: light-mode `primary`/`ring` #2edca2 on white ≈ 1.8:1 → Link text and focus ring fail
  WCAG. Add a `link` semantic token and darken light-mode `ring` (values proposed at Stop 1).
- P0-3 Property naming: `Variant` everywhere (Toast `Type`, Dialog `Type` → `Variant`), `Destructive`
  not `Error`; on/off states (`Off|On`, `No|Yes`, `Unselected|Selected`…) → `true|false` booleans.
- P1-4 Descriptions missing on ~96/132 components. P1-5 no variable descriptions (0/261).
  P1-6 no mono token: add `font/family/mono` (JetBrains Mono) + `Code/Default` text style.
- P2-7 ~100 unstyled text layers; P2-8 unbound padding in Bubble, Textarea, Message, Radio Group,
  Toggle Group variants, Alert Dialog, Native Select, Combobox, Docs/Header tabs, charts;
  P2-9 dark-mode shadows, `stroke/width/medium` code syntax.
- Most important for code: P0-1, P0-3, P0-2. For agents: P1-4, P0-1, P0-3.

## Interview answers
| Topic | Decision |
|---|---|
| Fonts | Bundle in package: Inter, Geist, JetBrains Mono via Fontsource packages; Tanker (Fontshare, ITF Free Font License) as local woff2 files |
| Default theme | **Dark** by default; light via `data-theme="light"`; optional "system" mode |
| Figma fixes | Claude edits Figma (P0 + P1 + P2-7/8), user reviews; Claude drafts descriptions, user approves wording |
| First release | Button + Form basics + Feedback + Overlays & menus + Layout & navigation |
| Product components | POS/Inventory/Store/Chat/Questionnaire later, as second package `@betterone/product` |
| Icons | `@phosphor-icons/react` + curated re-export of the 54 Figma icons by Figma name; size tied to icon tokens |
| Package name | `@betterone/ui` |
| Distribution | Install from GitHub: `abdulathul/Agent-Ready-DS-with-Claude` (npm later possible without code changes) |
| Repo | Public |
| Storybook | Local only for now |

## Stack and key decisions
- **Single package at repo root** (not a monorepo), so `npm i github:abdulathul/Agent-Ready-DS-with-Claude`
  works with every package manager. A `prepare` script builds `dist/` on install from git.
- Vite library mode, React 19, TypeScript strict, Tailwind CSS v4 (CSS-first `@theme`), shadcn/ui
  (Radix + class-variance-authority + tailwind-merge) restyled to tokens, Storybook (react-vite) with
  a11y + themes addons, Vitest + Storybook test runner for interaction and axe checks, ESLint + Prettier.
- **Tokens:** `tokens/figma-variables.json` = snapshot exported from Figma through the Figma MCP
  (the source of truth for code). `scripts/build-tokens.ts` generates `src/styles/tokens.css` with a
  "generated, do not edit" header. Dark values in `:root` (default), light under `[data-theme=light]`.
  Layout-mode tokens (control sizes, gutters) become CSS vars that switch at the `lg` breakpoint (1024px).
  `src/styles/theme.css` maps them into Tailwind `@theme` (colors, radius, text sizes, fonts, shadows).
- **Prop rule (Figma → React):** property names camelCased (`Show leading icon` + `Leading icon` →
  `leadingIcon?: ReactNode`), variant values lowercased (`Variant=Default` → `variant="default"`,
  `Size=md` → `size="md"`, md default). `State` is not a prop: Hover/Focus are CSS states,
  Disabled → `disabled`. Text properties (`Label`) → `children`. Booleans → boolean props.
- **Code Connect:** `@figma/code-connect`; one `Component.figma.ts` (Code Connect v2 template) beside each component, mapping
  every Figma property; `figma.config.json` at root. Validate locally with `figma connect parse`;
  **the user runs `figma connect publish`** with their own token.
- **Agent docs:** `CLAUDE.md` (full instructions) + `AGENTS.md` (same content for other agents),
  both shipped inside the package so agents in consuming apps can read
  `node_modules/@betterone/ui/AGENTS.md`. JSDoc on every component and prop (from Figma descriptions),
  Storybook autodocs, and a component catalog table (name, Figma link, when to use / not use).

## Layout (representative)
```
CLAUDE.md, AGENTS.md, PLAN.md, README.md, figma.config.json, package.json, vite.config.ts
tokens/figma-variables.json          scripts/build-tokens.ts
src/index.ts                          src/styles/{tokens.css,theme.css,fonts.css,index.css}
src/fonts/tanker/*.woff2              src/lib/utils.ts (cn)    src/theme/ThemeProvider.tsx
src/icons/{index.ts,Icon.tsx}         (54 curated Phosphor icons)
src/components/button/{Button.tsx,Button.stories.tsx,Button.figma.ts,Button.test.tsx,index.ts}
.storybook/{main.ts,preview.tsx}      .github/workflows/ci.yml
```

## Work order (commit after each step; stops marked ⏸)
0. Write `PLAN.md` + `CLAUDE.md` in the folder, `git init` (branch `main`), add remote (no push). Commit.
1. Figma fixes via `use_figma`: delete duplicate sets + rebuild dark showcase with instances; rename
   properties; add mono variable + Code text style; bind stray padding/text styles; draft component and
   variable descriptions; prepare (not yet apply) `link`/`ring` contrast candidates.
2. Scaffold Vite/React/TS/Tailwind/Storybook/shadcn/Vitest/ESLint. Commit.
3. Export variables to `tokens/figma-variables.json`; build the shadcn ↔ token mapping table.
   ⏸ **Stop 1:** mapping table + Figma fix summary (screenshots) + contrast color candidates + description wording.
4. Theme code: tokens.css, theme.css, ThemeProvider (dark default), bundled fonts (Tanker files: user
   drops them in or approves download from fontshare.com), icon set. Commit.
5. Button + Icon Button: shadcn base restyled, Figma props, stories for every variant × size × state,
   light/dark, tests, Code Connect files.
   ⏸ **Stop 2:** Storybook vs Figma side-by-side in light and dark + the `Button.figma.tsx` file.
6. Batches (each: shadcn add → restyle → props from Figma → stories → tests → Code Connect → catalog
   row in CLAUDE.md → commit):
   - Form basics: Input, Label, Textarea, Field, Checkbox, Switch, Radio Group, Select, Badge
   - Feedback: Alert, Toast (Sonner), Skeleton, Spinner, Progress, Tooltip
   - Overlays & menus: Dialog, Alert Dialog, Sheet, Popover, Dropdown Menu, Command
   - Layout & navigation: Card, Tabs, Table, Accordion, Breadcrumb, Pagination, Sidebar, Avatar, Separator
7. Release prep: README, package `exports`, `prepare` build, CI workflow (typecheck, lint, test, build,
   Code Connect parse), version 0.1.0 tag (local).
   ⏸ **Stop 3:** before `git push` and before `figma connect publish` — user runs sign-ins/publish.
   (Figma file edits in step 1 are already approved by this plan; publishing the Figma library stays with the user.)

## Verification
- `pnpm typecheck && pnpm lint && pnpm test` (Vitest + Storybook stories with axe a11y checks; contrast
  failures must be zero once P0-2 is applied).
- `pnpm build` produces `dist/` with ESM + types + CSS; a scratch app installs the local tarball and renders Button.
- `pnpm storybook`: every component in light/dark; screenshots compared against Figma via `get_screenshot`.
- `npx figma connect parse` validates every `.figma.ts` without publishing.
- `node scripts/build-tokens.ts --check` fails if tokens.css drifts from the Figma snapshot.
