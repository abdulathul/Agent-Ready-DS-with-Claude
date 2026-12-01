import type { ComponentProps } from "react";
import { Select as SelectPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { fieldControl, menuItem, popoverPanel } from "../../lib/styles";
import { Icon } from "../../icons/Icon";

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
export function Select(props: ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

export function SelectGroup(props: ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

export function SelectValue(props: ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

/** The closed control (Figma: Atoms/Select). Put `SelectValue` inside. */
export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        fieldControl,
        "flex h-control-md min-h-control-md items-center justify-between gap-2 py-1 text-left",
        "data-[placeholder]:text-muted-foreground [&>span]:truncate",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <Icon name="caret-down" size="sm" className="text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/** The open list. Matches the trigger width. */
export function SelectContent({ className, children, position = "popper", ...props }: ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        sideOffset={4}
        className={cn(
          popoverPanel,
          "max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width)",
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="flex flex-col gap-0.5">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

/** One option (Figma: Atoms/Menu Item look). Shows a check when selected. */
export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn(menuItem, "pr-8", className)} {...props}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2 grid place-items-center">
        <Icon name="check" size="sm" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

/** Small heading above a group of options (Figma: Dropdown Menu label, Caption/Default). */
export function SelectLabel({ className, ...props }: ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-2 py-1.5 type-caption-default text-muted-foreground", className)}
      {...props}
    />
  );
}

export function SelectSeparator({ className, ...props }: ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
