import { useId, type ComponentProps, type ReactNode } from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";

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
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

export interface RadioGroupItemProps extends ComponentProps<typeof RadioGroupPrimitive.Item> {
  /** Text next to the radio. Figma: the Label beside each Radio. Omit to label it yourself. */
  label?: ReactNode;
}

/**
 * One option inside RadioGroup (Figma: Atoms/Radio). Never use alone.
 * Figma → props: `Selected` is controlled by the group · `State=Disabled` → `disabled`.
 */
export function RadioGroupItem({ className, label, id, ...props }: RadioGroupItemProps) {
  const auto = useId();
  const itemId = id ?? auto;
  const radio = (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      id={itemId}
      className={cn(
        "peer grid size-4 shrink-0 place-items-center rounded-full border border-input bg-background transition-colors",
        "data-[state=checked]:border-primary",
        focusRing,
        "focus-visible:border-transparent aria-invalid:border-destructive",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="block size-2 rounded-full bg-primary" />
    </RadioGroupPrimitive.Item>
  );
  if (!label) return radio;
  return (
    <div className="flex items-center gap-2">
      {radio}
      <label htmlFor={itemId} className="type-body-small text-foreground peer-disabled:opacity-50">
        {label}
      </label>
    </div>
  );
}
