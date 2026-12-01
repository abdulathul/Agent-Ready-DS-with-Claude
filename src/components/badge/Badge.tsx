import type { ComponentProps, ReactNode } from "react";
import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-sm px-2 py-0.5 type-caption-default [&_svg]:size-icon-xs [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border text-foreground",
        destructive: "bg-destructive-muted text-destructive",
        success: "bg-success-muted text-success",
        warning: "bg-warning-muted text-warning-muted-foreground",
        info: "bg-info-muted text-info",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends ComponentProps<"span"> {
  /**
   * Meaning of the status. Figma `Variant`.
   * Status variants (destructive, success, warning, info) use soft tinted backgrounds.
   * @default "default"
   */
  variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning" | "info";
  /** Small icon before the label. Figma `Show icon`. Use `<Icon name="…" />`. */
  icon?: ReactNode;
  /** Render the child element (e.g. a link) with the badge look. */
  asChild?: boolean;
}

/**
 * Short status label: "Paid", "Low stock", "New" (Figma: Atoms/Badge).
 * Not clickable by default; not for filters (Chip) or counts in navigation (Nav Item count).
 *
 * Figma → props: `Variant` → `variant` · `Label` → children · `Show icon` → `icon`.
 *
 * @example <Badge variant="success" icon={<Icon name="check-circle" />}>Paid</Badge>
 */
export function Badge({ className, variant, icon, asChild = false, children, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span";
  return (
    <Comp data-slot="badge" data-variant={variant ?? "default"} className={cn(badgeVariants({ variant }), className)} {...props}>
      {asChild ? children : (<>{icon}{children}</>)}
    </Comp>
  );
}
