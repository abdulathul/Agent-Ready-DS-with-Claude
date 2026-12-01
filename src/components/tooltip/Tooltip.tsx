import type { ComponentProps, ReactNode } from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

/** Wrap the app (or a section) once so tooltips share timing. Included in `Tooltip` automatically. */
export function TooltipProvider({ delayDuration = 300, ...props }: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />;
}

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
export function Tooltip({ content, side = "top", children, className, ...props }: TooltipProps) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root {...props}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            data-slot="tooltip"
            side={side}
            sideOffset={4}
            className={cn(
              "z-popover rounded-md bg-foreground px-3 py-1.5 type-caption-default text-background shadow-md",
              "animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
              className,
            )}
          >
            {content}
            <TooltipPrimitive.Arrow width={12} height={6} className="fill-foreground" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipProvider>
  );
}
