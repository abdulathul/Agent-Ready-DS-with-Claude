import { ComponentProps, ReactNode } from 'react';
import { VariantProps } from 'class-variance-authority';
/**
 * Shared look for Button and IconButton (Figma: Atoms/Button, Atoms/Icon Button).
 * Every value is a Gaga DS token: heights follow `size/control-*` (44px on touch layouts,
 * 36px on desktop for md), radius `radius/md`, text `Label/Medium` (lg: `Body/Default Medium`).
 */
export declare const buttonVariants: (props?: ({
    variant?: "link" | "default" | "secondary" | "outline" | "ghost" | "destructive" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
    /**
     * Visual style. Figma `Variant`.
     * - `default` — the main action on a screen (one per view).
     * - `secondary` — supporting actions next to a default button.
     * - `outline` — neutral actions, toolbars, "Cancel".
     * - `ghost` — low-emphasis actions in dense UI (menus, table rows).
     * - `destructive` — deletes or irreversible actions.
     * - `link` — an action that should read like a text link.
     * @default "default"
     */
    variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
    /** Height and padding. Figma `Size`. @default "md" */
    size?: "sm" | "md" | "lg";
    /** Icon before the label. Figma `Show leading icon` + `Leading icon`. Use `<Icon name="…" />`. */
    leadingIcon?: ReactNode;
    /** Icon after the label. Figma `Show trailing icon` + `Trailing icon`. Use `<Icon name="…" />`. */
    trailingIcon?: ReactNode;
    /**
     * Render the child element instead of a `<button>`, keeping the button look —
     * e.g. `<Button asChild><a href="/orders">Orders</a></Button>` for navigation.
     */
    asChild?: boolean;
}
/**
 * Primary action control (Figma: Atoms/Button). Variants map to shadcn: default, secondary,
 * outline, ghost, destructive, link. Use for actions; use a link (`asChild` + `<a>`) for navigation.
 * For icon-only buttons use `IconButton`.
 *
 * @example <Button>Save</Button>
 * @example <Button variant="outline" leadingIcon={<Icon name="plus" />}>Add item</Button>
 */
export declare function Button({ className, variant, size, leadingIcon, trailingIcon, asChild, type, children, ...props }: ButtonProps): import('react').JSX.Element;
