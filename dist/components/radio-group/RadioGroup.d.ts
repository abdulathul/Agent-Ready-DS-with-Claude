import { ComponentProps, ReactNode } from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;
/**
 * Choose exactly one option from a short visible list (Figma: Molecules/Radio Group).
 * Use for 2–5 options. More options or limited space: Select.
 *
 * Figma → props: `Selected` → `value`/`defaultValue` (the value of the selected item).
 *
 * @example
 * <RadioGroup defaultValue="card" aria-label="Payment method">
 *   <RadioGroupItem value="card" label="Card" />
 *   <RadioGroupItem value="cash" label="Cash" />
 * </RadioGroup>
 */
export declare function RadioGroup({ className, ...props }: RadioGroupProps): import('react').JSX.Element;
export interface RadioGroupItemProps extends ComponentProps<typeof RadioGroupPrimitive.Item> {
    /** Text next to the radio. Figma: the Label beside each Radio. Omit to label it yourself. */
    label?: ReactNode;
}
/**
 * One option inside RadioGroup (Figma: Atoms/Radio). Never use alone.
 * Figma → props: `Selected` is controlled by the group · `State=Disabled` → `disabled`.
 */
export declare function RadioGroupItem({ className, label, id, ...props }: RadioGroupItemProps): import('react').JSX.Element;
