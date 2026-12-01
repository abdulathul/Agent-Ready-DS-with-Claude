import { ComponentProps } from 'react';
import { Popover as PopoverPrimitive } from 'radix-ui';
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
export declare function Popover(props: ComponentProps<typeof PopoverPrimitive.Root>): import('react').JSX.Element;
export declare function PopoverTrigger(props: ComponentProps<typeof PopoverPrimitive.Trigger>): import('react').JSX.Element;
export declare function PopoverAnchor(props: ComponentProps<typeof PopoverPrimitive.Anchor>): import('react').JSX.Element;
/** The panel: 288px wide, 16px padding, popover fill, border, radius lg, Shadow/md. */
export declare function PopoverContent({ className, align, sideOffset, ...props }: ComponentProps<typeof PopoverPrimitive.Content>): import('react').JSX.Element;
/** Bold first line (Figma Title, Label/Semibold). */
export declare function PopoverTitle({ className, ...props }: ComponentProps<"p">): import('react').JSX.Element;
/** Supporting text (Figma Description, Body/Small muted). */
export declare function PopoverDescription({ className, ...props }: ComponentProps<"p">): import('react').JSX.Element;
