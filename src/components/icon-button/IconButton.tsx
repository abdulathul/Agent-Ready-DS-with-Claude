import type { ComponentProps, ReactNode } from "react";
import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { buttonVariants } from "../button/Button";

const squareSize = cva("px-0", {
  variants: {
    size: {
      sm: "size-control-sm min-w-control-sm",
      md: "size-control-md min-w-control-md",
      lg: "size-control-lg min-w-control-lg",
    },
  },
  defaultVariants: { size: "md" },
});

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
export function IconButton({ className, variant, size, icon, asChild = false, type, ...props }: IconButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="icon-button"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={cn(buttonVariants({ variant, size }), squareSize({ size }), className)}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    >
      {icon}
    </Comp>
  );
}
