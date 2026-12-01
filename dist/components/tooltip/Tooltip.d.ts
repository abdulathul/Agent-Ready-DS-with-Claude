import { ComponentProps, ReactNode } from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';
/** Wrap the app (or a section) once so tooltips share timing. Included in `Tooltip` automatically. */
export declare function TooltipProvider({ delayDuration, ...props }: ComponentProps<typeof TooltipPrimitive.Provider>): import('react').JSX.Element;
export interface TooltipProps extends Omit<ComponentProps<typeof TooltipPrimitive.Root>, "children"> {
    /** The hint text. Figma `Text`. Plain text only. */
    content: ReactNode;
    /** Where it appears. Figma `Side` (Top/Bottom); left/right also work. @default "top" */
    side?: "top" | "bottom" | "left" | "right";
    /** The element that shows the tooltip on hover/focus. Must be focusable (e.g. a Button). */
    children: ReactNode;
    className?: string;
}
/**
 * Short text hint on hover or keyboard focus (Figma: Atoms/Tooltip). Plain text only; never
 * essential information (touch users can't hover). For interactive content use Popover.
 * Inverted colors: `foreground` fill, `background` text, `Caption/Default`.
 *
 * @example
 * <Tooltip content="Add to cart"><IconButton icon={<Icon name="shopping-cart" />} aria-label="Add to cart" /></Tooltip>
 */
export declare function Tooltip({ content, side, children, className, ...props }: TooltipProps): import('react').JSX.Element;
