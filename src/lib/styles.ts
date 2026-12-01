/**
 * Shared class recipes so every control looks and behaves the same.
 * All values are Gaga DS tokens (see CLAUDE.md §3).
 */

/** 2px focus ring outside the element, keyboard focus only (Figma State=Focus). */
export const focusRing =
  "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring";

/**
 * Text-field look shared by Input, Textarea and Select trigger (Figma: Atoms/Input).
 * Border `input`; Error → `destructive` border via `aria-invalid`; Focus → ring replaces border;
 * Disabled → 50% opacity.
 */
export const fieldControl = [
  "w-full min-w-0 rounded-md border border-input bg-background px-3 text-foreground type-body-small",
  "placeholder:text-muted-foreground transition-colors",
  focusRing,
  "focus-visible:border-transparent",
  "aria-invalid:border-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

/** Floating panel look (Figma: Dropdown Menu): popover fill, border, radius lg, Shadow/md. */
export const popoverPanel =
  "z-dropdown overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md";

/** One row in a menu or list (Figma: Atoms/Menu Item). */
export const menuItem = [
  "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5",
  "type-body-small text-popover-foreground outline-none",
  "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-icon-sm",
].join(" ");

/** Dimmed page behind modal overlays (Figma: colors/overlay). */
export const overlayScrim =
  "fixed inset-0 z-overlay bg-overlay/60 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0";

/** Modal panel (Figma: Organisms/Dialog): background fill, border, radius xl, Shadow/xl, 24px padding. */
export const modalPanel = [
  "fixed left-1/2 top-1/2 z-modal flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4",
  "rounded-xl border border-border bg-background p-6 text-foreground shadow-xl",
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
].join(" ");

/** Enter/exit animation for floating panels (popover, menus). */
export const floatingAnimation =
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95";
