import { ComponentProps } from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
/**
 * Closed dropdown that shows the chosen option (Figma: Atoms/Select for the trigger; the open list
 * uses the Dropdown Menu look). Use to pick one of 5–15 known options.
 * Fewer than 5: RadioGroup. Needs search: Combobox. Actions (not values): DropdownMenu.
 *
 * Figma → props: `Text` → `<SelectValue placeholder>` (Content=Placeholder) or the selected item ·
 * `State=Error` → `aria-invalid` on SelectTrigger · `State=Disabled` → `disabled` on Select.
 *
 * @example
 * <Select defaultValue="card">
 *   <SelectTrigger aria-label="Payment method"><SelectValue placeholder="Select a method" /></SelectTrigger>
 *   <SelectContent>
 *     <SelectItem value="card">Card</SelectItem>
 *     <SelectItem value="cash">Cash</SelectItem>
 *   </SelectContent>
 * </Select>
 */
export declare function Select(props: ComponentProps<typeof SelectPrimitive.Root>): import('react').JSX.Element;
export declare function SelectGroup(props: ComponentProps<typeof SelectPrimitive.Group>): import('react').JSX.Element;
export declare function SelectValue(props: ComponentProps<typeof SelectPrimitive.Value>): import('react').JSX.Element;
/** The closed control (Figma: Atoms/Select). Put `SelectValue` inside. */
export declare function SelectTrigger({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Trigger>): import('react').JSX.Element;
/** The open list. Matches the trigger width. */
export declare function SelectContent({ className, children, position, ...props }: ComponentProps<typeof SelectPrimitive.Content>): import('react').JSX.Element;
/** One option (Figma: Atoms/Menu Item look). Shows a check when selected. */
export declare function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>): import('react').JSX.Element;
/** Small heading above a group of options (Figma: Dropdown Menu label, Caption/Default). */
export declare function SelectLabel({ className, ...props }: ComponentProps<typeof SelectPrimitive.Label>): import('react').JSX.Element;
export declare function SelectSeparator({ className, ...props }: ComponentProps<typeof SelectPrimitive.Separator>): import('react').JSX.Element;
