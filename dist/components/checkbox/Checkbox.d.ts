import { ComponentProps } from 'react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;
/**
 * Selects an option independently, including "select all" (Figma: Atoms/Checkbox).
 * Use in forms that are submitted. Not for one-of-many (RadioGroup) or instant on/off (Switch).
 *
 * Figma → props: `Checked=Checked` → `checked`, `Checked=Indeterminate` → `checked="indeterminate"`,
 * `State=Disabled` → `disabled`. Pair with a Label (`htmlFor`) or put it inside a `<Label>`.
 *
 * @example <Checkbox id="terms" /> <Label htmlFor="terms">Accept terms</Label>
 */
export declare function Checkbox({ className, ...props }: CheckboxProps): import('react').JSX.Element;
