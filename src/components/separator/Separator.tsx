import type { ComponentProps } from "react";
import { Separator as SeparatorPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";

/**
 * Thin line between groups of content (Figma: Atoms/Separator, `border` color, 1px).
 * Decorative by default; set `decorative={false}` when it separates meaningful sections.
 *
 * @example <Separator /> · <Separator orientation="vertical" className="h-6" />
 */
export function Separator({ className, orientation = "horizontal", decorative = true, ...props }: ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn("shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", className)}
      {...props}
    />
  );
}
