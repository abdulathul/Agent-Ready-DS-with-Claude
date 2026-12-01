import { ComponentProps } from 'react';
import { Label as LabelPrimitive } from 'radix-ui';
export type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;
/**
 * Text that names a form control (Figma: Atoms/Label, text style Label/Medium).
 * Always pair with exactly one control via `htmlFor`, or use `Field`, which does it for you.
 * Not for headings or body text.
 *
 * @example <Label htmlFor="email">Email</Label>
 */
export declare function Label({ className, ...props }: LabelProps): import('react').JSX.Element;
