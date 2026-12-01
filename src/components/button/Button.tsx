import type { ComponentProps, ReactNode } from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

/**
 * Shared look for Button and IconButton (Figma: Atoms/Button, Atoms/Icon Button).
 * Every value is a Gaga DS token: heights follow `size/control-*` (44px on touch layouts,
 * 36px on desktop for md), radius `radius/md`, text `Label/Medium` (lg: `Body/Default Medium`).
 */
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md",
    "transition-colors select-none cursor-pointer",
    // Focus: 2px ring outside the control (Figma State=Focus). Full strength for visibility.
    "focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
    // Disabled: 50% opacity (Figma State=Disabled).
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        secondary: "bg-secondary text-secondary-foreground",
        outline:
          "border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:border-transparent",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        link: "text-link",
      },
      size: {
        sm: "h-control-sm min-h-control-sm px-3 type-label-medium [&_svg]:size-icon-sm",
        md: "h-control-md min-h-control-md px-4 type-label-medium [&_svg]:size-icon-sm",
        lg: "h-control-lg min-h-control-lg px-6 type-body-default-medium [&_svg]:size-icon-md",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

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
export function Button({
  className,
  variant,
  size,
  leadingIcon,
  trailingIcon,
  asChild = false,
  type,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(buttonVariants({ variant, size }), className)}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {leadingIcon}
          {children}
          {trailingIcon}
        </>
      )}
    </Comp>
  );
}
