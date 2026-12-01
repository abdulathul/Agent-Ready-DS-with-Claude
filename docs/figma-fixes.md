# Figma fixes — Gaga_DS (plan step 1)

Applied 2026-12-01 to `6LZ8qUS1taVJUP5x5q3KMk`. The library has **not** been re-published; publish
it from Figma when you're happy (Assets → Library → Publish).

## Applied

### P0-1 Duplicate Button / Icon Button sets — fixed
- Deleted the copies `53:3537` (Atoms/Button) and `53:3828` (Atoms/Icon Button). Both had 0 instances.
- The dark showcase on the Button page now shows **instances** of the real sets (`8:434`, `8:579`)
  in frames `199:110` (72 Buttons) and `199:399` (60 Icon Buttons — the Secondary row is back).
- One `Atoms/Button` and one `Atoms/Icon Button` remain in the file.

### P0-3 Property names — unified (all instances still linked; counts checked before/after)
| Component | Before | After |
|---|---|---|
| Toast | `Type[Success\|Error\|Info]` | `Variant[Success\|Destructive\|Info]` |
| Dialog, Alert Dialog | `Type[Default\|Destructive]` | `Variant[Default\|Destructive]` |
| Switch | `Checked[Off\|On]` | `Checked[false\|true]` |
| Radio | `Selected[Unselected\|Selected]` | `Selected[false\|true]` |
| Toggle | `Pressed[Off\|On]` | `Pressed[false\|true]` |
| Nav Item | `Active[No\|Yes]` | `Active[false\|true]` |
| Tab Item, Chip | `Selected[No\|Yes]` | `Selected[false\|true]` |
| Cart Line / Radio Card / Order List Row / POS Item Card / Category Card | `Active`/`Selected`/`In cart` `[No\|Yes]` | `[false\|true]` |

Checkbox keeps `Checked[Unchecked|Checked|Indeterminate]` (it has three states, so it can't be a true/false switch).

### P1-6 Code font — added
- Variables: `font-family/mono` = JetBrains Mono (primitive, hidden) → `font/family/mono` (`var(--font-mono)`).
- Text style `Code/Default` (JetBrains Mono 13 / 20), applied to all 16 Code Block text layers.

### P2-7 / P2-8 Text styles and spacing — applied where an exact match existed
- New text style `Caption/Regular` (Inter Regular 12/16, all bound to variables) — this role was used
  across Field, Switch Field, KPI Card and the product cards with no style.
- 75 text layers now use a text style (+16 Code Block). 13 paddings/gaps bound to spacing tokens
  (Textarea, Area/Donut chart cards).

## ⏸ Decisions for you (Stop 1)

1. **Contrast fix (P0-2) — not applied yet.** Light-mode mint `#2edca2` on white is 1.77:1.
   Dark mode is fine (mint on dark bg 11.2:1) and mint *fills* with ink text are fine (9.9:1).

   New light-mode `link` token (text needs 4.5:1, also on grey `muted` surfaces):
   | Option | Hex | on white | on muted `#f1f3f3` |
   |---|---|---|---|
   | A | `#208362` | 4.68 ✅ | 4.20 ❌ |
   | **B (recommended)** | `#1c7356` | 5.78 ✅ | 5.19 ✅ |
   | C | `#19664d` | 6.89 ✅ | 6.18 ✅ |

   Darker light-mode `ring` (focus outline needs 3:1):
   | Option | Hex | on white | on muted |
   |---|---|---|---|
   | A | `#28a47b` | 3.14 ✅ | 2.82 ❌ |
   | **B (recommended)** | `#24936e` | 3.84 ✅ | 3.44 ✅ |
   | C | same as link `#1c7356` | 5.78 ✅ | 5.19 ✅ |

   Dark mode keeps today's mint for both. I'd add them as primitives `brand/mint-700` / `brand/mint-600`.
2. **Chat Bubble and Message padding** is 14px × 10px, which isn't on the 4px spacing scale.
   Options: move to 12 × 8 (tighter) or 16 × 12 (roomier), or keep and add `spacing/3-5` (14) and `spacing/2-5` (10).
3. **Code text size 13px** isn't on the type scale (12, 14…). Keep 13 (common for mono) or use 14?
4. **Description wording below** — edit freely; I'll write the approved text into Figma.

## Draft component descriptions (P1-4)
Format: what it is. Use when… Don't use when…

### Form
- **Input** — Single-line text field. Use for short free text (names, email, search). Not for multi-line text (Textarea) or picking from a fixed list (Select).
- **Select** — Closed dropdown that shows the chosen option. Use to pick one of 5–15 known options. Fewer than 5: Radio Group; needs search: Combobox.
- **Textarea** — Multi-line text field. Use for notes, comments, descriptions. Not for single values (Input).
- **Search Input** — Input with a search icon, for filtering a list or page. Not for general text entry.
- **Field** — Label + control + helper/error text, laid out together. Use around every form control so it is labelled and announces errors. Don't place bare inputs without a Field or Label.
- **Label** — Text that names a form control. Always pair with exactly one control. Not for headings or body text.
- **Switch** — On/off control that takes effect immediately (e.g. "Notifications"). Not for choices that need a Save button (Checkbox).
- **Checkbox** — Selects an option independently, including "select all" (indeterminate). Use in forms that are submitted. Not for one-of-many (Radio Group).
- **Radio** — Single option inside a Radio Group. Never use alone.
- **Switch Field** — Switch with title and description, for settings rows. Use in settings lists.
- **Slider** — Picks a value or range by dragging. Use when the exact number matters less than the position (volume, price range). Not for precise numbers (Input).
- **Input OTP / OTP Slot** — Row of single-character boxes for one-time codes. Only for verification codes.
- **Calendar / Calendar Day** — Month grid for choosing a date. Use inside Date Picker or inline scheduling. Day is the single cell; don't use it alone.
- **Date Picker** — Field that opens a Calendar. Use to enter a single date. Not for date ranges spanning months (use two pickers or a range calendar).

### Actions & toggles
- **Toggle** — Button that stays pressed/unpressed (e.g. Bold). Use for a single on/off formatting or view option. Not for navigation (Tabs) or settings (Switch).
- **Toggle Group** — Set of Toggles where one or several can be pressed. Use for view modes or alignment. Not for page sections (Tabs).
- **Chip** — Small selectable pill for filters. Use for quick filters above a list. Not for status labels (Badge).

### Feedback & status
- **Alert** — Inline message in the page about a condition (info, success, warning, destructive). Stays until the condition changes. Not for transient confirmations (Toast).
- **Toast** — Temporary message after an action ("Saved"). Disappears on its own; may offer one action. Not for errors the user must fix (Alert or Field error).
- **Skeleton** — Grey placeholder shapes while content loads. Match the layout of what's loading. Not for actions in progress (Spinner).
- **Product Card Skeleton / List Row Skeleton** — Ready-made skeletons for those two layouts.
- **Progress** — Bar showing how far a task is (known %). Not for unknown durations (Spinner).
- **Empty State** — Message and optional action when a list or page has no content yet.

### Data display
- **Avatar** — Person's picture or initials. Use in user menus, comments, lists of people.
- **Kbd** — Keyboard key label (⌘K). Use in shortcuts and help text.
- **KPI Card** — Single metric with label and trend. Use in dashboards. Not for multiple metrics (Table or Chart).
- **Product Card** — Product image, name, price and stock state for catalogs.
- **Quantity Stepper** — − / number / + control for small integer amounts (cart quantities).
- **Separator** — Thin line between groups of content.

### Overlays
- **Dialog** — Modal window that blocks the page for a focused task or decision. Not for simple confirmations of destructive actions (Alert Dialog) or side panels (Sheet).
- **Sheet** — Panel that slides in from an edge for secondary tasks while keeping context.
- **Popover** — Small floating panel anchored to a trigger, with interactive content. Not for plain hints (Tooltip).
- **Tooltip** — Short text hint on hover/focus. Only plain text; never essential information.
- **Hover Card** — Rich preview on hover (e.g. a user profile). Not for interactive content (Popover).
- **Dropdown Menu** — List of actions opened from a button. Not for choosing a form value (Select).
- **Menu Item** — One row inside Dropdown, Context Menu or Menubar. Never use alone.
- **Command / Command Item** — Searchable list of commands (⌘K palette). Item is one result row.

### Navigation & layout
- **Tabs / Tab Item** — Switches between views of the same page. Not for moving between pages (Nav Item, Breadcrumb).
- **Accordion / Accordion Item** — Stacked sections that expand and collapse. Use for FAQs or long settings. Not for primary content users always need.
- **Pagination / Pagination Link** — Moves between pages of a long list or table.
- **Breadcrumb** — Shows where the page sits in the hierarchy, with links up.
- **Nav Item** — One link in the Sidebar, with icon and optional count.
- **Sidebar** — App's main vertical navigation.
- **Topbar** — App's top bar with page title and global actions.
- **Site Header** — Marketing/docs site header with logo and links.
- **Menu Trigger / Menubar / Navigation Menu (+ Content, open example)** — Desktop-style menu bar and site navigation with dropdown panels. The "open example" is documentation only.
- **Carousel** — Horizontally scrolling set of slides with controls.
- **Aspect Ratio** — Keeps media at 1:1, 4:3 or 16:9.
- **Scroll Area** — Scrollable region with styled scrollbars.
- **Resizable Handle** — Drag handle between resizable panels.

### Product components (go to `@betterone/product` later)
- **POS:** Cart Line (one cart row), Total Row (subtotal/grand total line), Radio Card (payment method choice), Numpad Key / Number Pad (cash entry), Stat Tile (shift metric), Order List Row (order in a list), Key Value Row (label/value pair in receipts), POS Item Card (sellable item tile), Status Indicator (store open/closed), Mobile Cart Bar (sticky cart summary on phones), POS Topbar, Cart Panel, Payment Panel, Receipt, Opening Shift Card.
- **Inventory:** Toolbar, Bar Row, Stock Table Row, Stock Table Card, Bar Chart Card, KPI Row, Item Detail Sheet.
- **Store:** Announcement Bar, Feature Tile, Category Card, Store Cart Line, Order Timeline, Store Header, Hero, Promo Banner, Store Footer, Publish Bar, Cart Drawer, Vertical Bar Chart.
  (Each gets one sentence: "<what it is> in the <POS/Inventory/Store> app.")

## Draft variable descriptions (P1-5) — non-obvious tokens only
- `primary-hover` — Fill for primary buttons on hover only.
- `overlay` — Scrim behind dialogs and sheets (used with opacity).
- `*-muted` — Soft tinted background for status surfaces (alerts, badges). Pair with the matching status color as text.
- `warning-muted-foreground` — Text on `warning-muted` (amber on amber needs a darker tone).
- `input` — Border of form controls. `border` — dividers and card outlines. Don't swap them.
- `ring` — Focus outline. Never use as a fill.
- `accent` — Hover/selected background for menu items and ghost buttons. Not a brand color.
- `muted` / `muted-foreground` — Quiet backgrounds / secondary text (helper text, captions).
- `chart-1…5` — Series colors for charts, in order. Don't use for UI.
- `sidebar-*` — Same roles as the main tokens, scoped to the sidebar so it can differ.
- `font/family/display` — Tanker, brand moments only (hero, logo-like headings). Never body text.
- `size/control-*` — Control heights; change per Layout mode (touch vs desktop).

## Applied after Stop 1 (approved 2026-12-01)
- **Contrast:** new primitives `brand/mint-700` `#1c7356` and `brand/mint-600` `#24936e`; new semantic
  `colors/link` (light mint-700, dark mint, `var(--link)`); light-mode `ring` and `sidebar-ring` → mint-600.
  Link-variant Button text (12 variants) and the Toast "Undo" action now use `link`.
- **Chat Bubble / Message padding:** 12 × 8, bound to `spacing/3` / `spacing/2` (28 values).
- **Code text:** stays 13px (`Code/Default`).
- **Descriptions:** all 96 component descriptions and 28 variable descriptions written into Figma.
- **Code syntax:** `stroke/width/medium` → `var(--stroke-medium)`.
- **Icon Button:** the 12 Secondary variants' icons are now linked to the `Icon` swap property.

Still for you in Figma: **publish the library** so the changes reach files that use it.
