/**
 * Shared class recipes so every control looks and behaves the same.
 * All values are Gaga DS tokens (see CLAUDE.md §3).
 */
/** 2px focus ring outside the element, keyboard focus only (Figma State=Focus). */
export declare const focusRing = "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring";
/**
 * Text-field look shared by Input, Textarea and Select trigger (Figma: Atoms/Input).
 * Border `input`; Error → `destructive` border via `aria-invalid`; Focus → ring replaces border;
 * Disabled → 50% opacity.
 */
export declare const fieldControl: string;
/** Floating panel look (Figma: Dropdown Menu): popover fill, border, radius lg, Shadow/md. */
export declare const popoverPanel = "z-dropdown overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md";
/** One row in a menu or list (Figma: Atoms/Menu Item). */
export declare const menuItem: string;
/** Dimmed page behind modal overlays (Figma: colors/overlay). */
export declare const overlayScrim = "fixed inset-0 z-overlay bg-overlay/60 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0";
/** Modal panel (Figma: Organisms/Dialog): background fill, border, radius xl, Shadow/xl, 24px padding. */
export declare const modalPanel: string;
/** Enter/exit animation for floating panels (popover, menus). */
export declare const floatingAnimation = "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95";
