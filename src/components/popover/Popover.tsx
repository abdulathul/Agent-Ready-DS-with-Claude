import type { ComponentProps } from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { floatingAnimation } from "../../lib/styles";

/**
 * Small floating panel anchored to a trigger, with interactive content (Figma: Molecules/Popover):
 * quick settings, a short form, a filter. Not for plain hints (Tooltip) or a list of actions (DropdownMenu).
 *
 * @example
 * <Popover>
 *   <PopoverTrigger asChild><Button variant="outline">Dimensions</Button></PopoverTrigger>
 *   <PopoverContent>
 *     <PopoverTitle>Dimensions</PopoverTitle>
 *     <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
 *     <Button size="sm">Apply</Button>
 *   </PopoverContent>
 * </Popover>
 */
export function Popover(props: ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}
export function PopoverTrigger(props: ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}
export function PopoverAnchor(props: ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}
/** The panel: 288px wide, 16px padding, popover fill, border, radius lg, Shadow/md. */
export function PopoverContent({ className, align = "center", sideOffset = 4, ...props }: ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-popover flex w-72 flex-col gap-3 rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none",
          floatingAnimation,
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
/** Bold first line (Figma Title, Label/Semibold). */
export function PopoverTitle({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="popover-title" className={cn("type-label-semibold text-popover-foreground", className)} {...props} />;
}
/** Supporting text (Figma Description, Body/Small muted). */
export function PopoverDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="popover-description" className={cn("type-body-small text-muted-foreground", className)} {...props} />;
}
