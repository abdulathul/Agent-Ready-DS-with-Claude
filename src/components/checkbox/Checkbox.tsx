import type { ComponentProps } from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";
import { Icon } from "../../icons/Icon";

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
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer grid size-4 shrink-0 place-items-center rounded-sm border border-input bg-background transition-colors",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        focusRing,
        "focus-visible:border-transparent aria-invalid:border-destructive",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="group grid place-items-center">
        <Icon name="check" size="xs" className="group-data-[state=indeterminate]:hidden" />
        <Icon name="minus" size="xs" className="hidden group-data-[state=indeterminate]:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
