import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { fieldControl } from "../../lib/styles";

export type InputProps = ComponentProps<"input">;

/**
 * Single-line text field (Figma: Atoms/Input). Use for short free text (names, email, search).
 * Not for multi-line text (Textarea) or picking from a fixed list (Select).
 *
 * Figma → props: `Text` → `placeholder` (Content=Placeholder) or `value` (Content=Filled) ·
 * `State=Error` → `aria-invalid` · `State=Disabled` → `disabled`. Wrap in `Field` for a label and hint.
 *
 * @example <Input type="email" placeholder="you@example.com" />
 */
export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        fieldControl,
        "flex h-control-md min-h-control-md py-1",
        "file:mr-3 file:border-0 file:bg-transparent file:type-label-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
