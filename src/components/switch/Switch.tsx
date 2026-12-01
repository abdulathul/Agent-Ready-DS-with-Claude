import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";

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
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-5.5 w-10 shrink-0 items-center rounded-full bg-input p-0.5 transition-colors",
        "data-[state=checked]:bg-primary",
        focusRing,
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-4.5 rounded-full bg-background transition-transform data-[state=checked]:translate-x-4.5"
      />
    </SwitchPrimitive.Root>
  );
}
