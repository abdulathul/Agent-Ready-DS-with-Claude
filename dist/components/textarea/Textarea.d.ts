import { ComponentProps } from 'react';
export type TextareaProps = ComponentProps<"textarea">;
/**
 * Multi-line text field (Figma: Atoms/Textarea). Use for notes, comments, descriptions.
 * Not for single values (Input). Same states as Input: `aria-invalid` for errors, `disabled`.
 *
 * @example <Textarea placeholder="Add a note…" rows={4} />
 */
export declare function Textarea({ className, ...props }: TextareaProps): import('react').JSX.Element;
