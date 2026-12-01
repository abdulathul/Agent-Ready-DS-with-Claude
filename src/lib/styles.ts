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
