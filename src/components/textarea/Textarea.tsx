import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { fieldControl } from "../../lib/styles";

export type TextareaProps = ComponentProps<"textarea">;

/**
 * Multi-line text field (Figma: Atoms/Textarea). Use for notes, comments, descriptions.
 * Not for single values (Input). Same states as Input: `aria-invalid` for errors, `disabled`.
 *
 * @example <Textarea placeholder="Add a note…" rows={4} />
 */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldControl, "flex min-h-21 resize-y pt-2 pb-1", className)}
      {...props}
    />
  );
}
