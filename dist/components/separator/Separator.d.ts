import { ComponentProps } from 'react';
import { Separator as SeparatorPrimitive } from 'radix-ui';
/**
 * Thin line between groups of content (Figma: Atoms/Separator, `border` color, 1px).
 * Decorative by default; set `decorative={false}` when it separates meaningful sections.
 *
 * @example <Separator /> · <Separator orientation="vertical" className="h-6" />
 */
export declare function Separator({ className, orientation, decorative, ...props }: ComponentProps<typeof SeparatorPrimitive.Root>): import('react').JSX.Element;
