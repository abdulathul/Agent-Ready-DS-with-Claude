import { toast, ToasterProps } from 'sonner';
/**
 * Place once at the app root (next to ThemeProvider). Then call `toast.success()`,
 * `toast.error()` or `toast.info()` anywhere (Figma: Molecules/Toast).
 *
 * Temporary message after an action ("Saved"); disappears on its own and may offer one action.
 * Not for errors the user must fix (Alert or Field error).
 *
 * Figma → code: `Variant=Success` → `toast.success`, `Destructive` → `toast.error`,
 * `Info` → `toast.info` · `Message` → first argument · `Show action` + `Action label` → `action`.
 *
 * @example
 * <Toaster />
 * toast.success("Order complete", { action: { label: "Undo", onClick: undo } });
 */
export declare function Toaster({ toastOptions, style, ...props }: ToasterProps): import('react').JSX.Element;
export { toast };
