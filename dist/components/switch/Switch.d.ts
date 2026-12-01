import { ComponentProps } from 'react';
import { Switch as SwitchPrimitive } from 'radix-ui';
export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root>;
/**
 * On/off control that takes effect immediately, e.g. "Notifications" (Figma: Atoms/Switch).
 * Not for choices that need a Save button (Checkbox).
 *
 * Figma → props: `Checked` → `checked` · `State=Disabled` → `disabled`.
 * For a settings row with title and description, use `SwitchField`.
 *
 * @example <Switch id="notify" defaultChecked /> <Label htmlFor="notify">Notifications</Label>
 */
export declare function Switch({ className, ...props }: SwitchProps): import('react').JSX.Element;
