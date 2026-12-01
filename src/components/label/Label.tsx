import type { ComponentProps } from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

export type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

/**
 * Text that names a form control (Figma: Atoms/Label, text style Label/Medium).
 * Always pair with exactly one control via `htmlFor`, or use `Field`, which does it for you.
 * Not for headings or body text.
 *
 * @example <Label htmlFor="email">Email</Label>
 */
export function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "inline-flex items-center gap-2 type-label-medium text-foreground select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
