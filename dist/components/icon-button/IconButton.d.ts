import { ComponentProps, ReactNode } from 'react';
export interface IconButtonProps extends Omit<ComponentProps<"button">, "children" | "aria-label"> {
    /** The icon to show. Figma `Icon`. Use `<Icon name="…" />`. */
    icon: ReactNode;
    /** Required: what the button does, read by screen readers ("Delete item"). */
    "aria-label": string;
    /** Visual style. Figma `Variant`. @default "default" */
    variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
    /** Square size, same heights as Button. Figma `Size`. @default "md" */
    size?: "sm" | "md" | "lg";
    /** Render the child element instead of a `<button>` (pass the icon as `icon`). */
    asChild?: boolean;
    children?: never;
}
/**
 * Square icon-only button (Figma: Atoms/Icon Button). Requires `aria-label`.
 * Use in toolbars and dense rows where the icon is universally understood (close, delete, more).
 * If the action needs words, use `Button` with `leadingIcon`.
 *
 * @example <IconButton icon={<Icon name="trash" />} variant="ghost" aria-label="Delete item" />
 */
export declare function IconButton({ className, variant, size, icon, asChild, type, ...props }: IconButtonProps): import('react').JSX.Element;
