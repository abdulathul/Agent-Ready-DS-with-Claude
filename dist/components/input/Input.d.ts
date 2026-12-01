import { ComponentProps } from 'react';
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
export declare function Input({ className, type, ...props }: InputProps): import('react').JSX.Element;
