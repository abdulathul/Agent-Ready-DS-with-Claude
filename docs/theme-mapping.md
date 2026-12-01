# shadcn theme variables → Gaga DS tokens

Source: `tokens/figma-variables.json` (exported from Figma 2026-12-01).
**Dark is the default** (written to `:root`); light values apply under `[data-theme="light"]`.

## Colors — shadcn's own variables
| shadcn variable | Gaga DS token | Dark (default) | Light | Note |
|---|---|---|---|---|
| `--background` | `colors/background` | mist/900 `#161b1d` | white `#ffffff` | 1:1 |
| `--foreground` | `colors/foreground` | mist/100 `#f1f3f3` | mist/950 `#090b0c` | 1:1 |
| `--card` | `colors/card` | mist/800 `#22292b` | white | 1:1 |
| `--card-foreground` | `colors/card-foreground` | mist/100 | mist/950 | 1:1 |
| `--popover` | `colors/popover` | mist/800 | white | 1:1 |
| `--popover-foreground` | `colors/popover-foreground` | mist/100 | mist/950 | 1:1 |
| `--primary` | `colors/primary` | mint `#45eaa5` | mint-light `#2edca2` | 1:1 (fill only — see link) |
| `--primary-foreground` | `colors/primary-foreground` | ink `#1d1918` | ink | 1:1 |
| `--secondary` | `colors/secondary` | mist/700 `#394447` | mist/100 | 1:1 |
| `--secondary-foreground` | `colors/secondary-foreground` | mist/100 | mist/900 | 1:1 |
| `--muted` | `colors/muted` | mist/700 | mist/100 | 1:1 |
| `--muted-foreground` | `colors/muted-foreground` | mist/300 `#d0d6d8` | mist/600 `#4b585b` | 1:1 |
| `--accent` | `colors/accent` | mist/700 | mist/100 | 1:1 (hover/selected bg) |
| `--accent-foreground` | `colors/accent-foreground` | mist/100 | mist/900 | 1:1 |
| `--destructive` | `colors/destructive` | red/400 `#ff6467` | red/700 `#c10007` | 1:1 |
| `--border` | `colors/border` | mist/700 | mist/200 `#e3e7e8` | 1:1 |
| `--input` | `colors/input` | mist/500 `#67787c` | mist/500 | ⚠ shadcn also uses `--input` as a dark-mode **fill** (`bg-input/30`). We use it **only as a border**, like Figma. |
| `--ring` | `colors/ring` | mint | mint-light → **new darker value** (Stop 1 decision) | ⚠ shadcn draws the ring at 50% opacity (`ring-ring/50`). We use full strength so it stays visible. |
| `--chart-1…5` | `colors/chart-1…5` | mist 300/500/400/300/200 | mist 300/500/600/700/800 | 1:1 |
| `--sidebar` … `--sidebar-ring` (8) | `colors/sidebar-*` | as Figma | as Figma | 1:1 |
| `--radius` | `radius/lg` = 10px | | | shadcn derives sm/md/lg/xl from this; we set each directly from Figma instead (6/8/10/14 — same numbers). |

## Colors — Gaga DS extras (shadcn has no equivalent; added as utilities)
| Variable | Token | Used by |
|---|---|---|
| `--primary-hover` | `colors/primary-hover` | Button default hover (shadcn would use `primary/90`) |
| `--destructive-foreground` | `colors/destructive-foreground` | Text on destructive fills (shadcn v4 hard-codes white; dark mode needs mist/950) |
| `--destructive-muted` | `colors/destructive-muted` | Alert/Badge soft backgrounds |
| `--success`, `--success-foreground`, `--success-muted` | `colors/success*` | Badge, Alert, Toast |
| `--warning`, `--warning-foreground`, `--warning-muted`, `--warning-muted-foreground` | `colors/warning*` | Badge, Alert |
| `--info`, `--info-foreground`, `--info-muted` | `colors/info*` | Badge, Alert, Toast |
| `--overlay` | `colors/overlay` | Dialog/Sheet backdrop (shadcn uses `bg-black/50`) |
| `--link` *(new, pending Stop 1)* | `colors/link` | Link button and text links — dark: mint, light: darker mint |

## Typography, spacing, effects
| Tailwind theme key | Gaga DS token | Match |
|---|---|---|
| `--font-sans` | `font/family/sans` → Inter | 1:1 |
| `--font-heading` | `font/family/heading` → Geist | new key |
| `--font-display` | `font/family/display` → Tanker | new key |
| `--font-mono` | `font/family/mono` → JetBrains Mono | 1:1 |
| `--text-xs … --text-6xl` (+ `--line-height`) | `font/size/*`, `font/leading/*` | **Identical to Tailwind defaults** (12/16 … 60/60) |
| `--font-weight-*` | regular 400 / medium 500 / semibold 600 / bold 700 | `regular` is new (Tailwind calls it `normal`) |
| `--spacing` (4px base) | `spacing/*` = N × 4px | **Identical** |
| `--radius-sm/md/lg/xl/2xl/3xl/4xl/full` | `radius/*` 6/8/10/14/18/22/26/9999 | sm–xl identical to shadcn; 2xl–4xl Gaga values |
| `--shadow-xs … --shadow-2xl` | `Shadow/*` effect styles | **Identical to Tailwind defaults** |
| `--breakpoint-sm … 2xl` | `breakpoint/*` 640…1536 | **Identical** |
| `--z-index-*` (`z-dropdown`, `z-modal` …) | `z-index/*` 0…70 | new keys |
| `--size-control-sm/md/lg` | `size/control-*` | new: 40/44/48 below 1024px, 32/36/40 from 1024px (Figma Layout modes) |
| `--icon-size-xs…lg` | `icon/size/*` 12/16/20/24 | new |
| text-style utilities | 15 Figma text styles (`Heading/H1` → `text-style-h1` …) | new |

## What this means in practice
- 41 of shadcn's color variables map one-to-one; nothing in shadcn is left without a Gaga token.
- Two shadcn habits are changed on purpose: inputs never get an `--input` fill, and focus rings are full strength.
- Gaga adds 16 color tokens shadcn doesn't have (status colors, hover, overlay, link) — each becomes a Tailwind utility (`bg-success-muted`, `text-link` …).
- Type, spacing, shadows and breakpoints already equal Tailwind's defaults, so agents' existing Tailwind habits are correct here.
