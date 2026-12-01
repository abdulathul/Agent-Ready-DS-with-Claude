import { ComponentProps } from 'react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
/**
 * Stacked sections that expand and collapse (Figma: Molecules/Accordion, items: Accordion Item).
 * Use for FAQs or long settings. Not for primary content users always need.
 *
 * Figma → code: `Title` → AccordionTrigger · `Content` → AccordionContent ·
 * `State=Open` → the item's `value` in `defaultValue`.
 *
 * @example
 * <Accordion type="single" collapsible defaultValue="a11y">
 *   <AccordionItem value="a11y">
 *     <AccordionTrigger>Is it accessible?</AccordionTrigger>
 *     <AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 */
export declare function Accordion(props: ComponentProps<typeof AccordionPrimitive.Root>): import('react').JSX.Element;
export declare function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>): import('react').JSX.Element;
export declare function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>): import('react').JSX.Element;
export declare function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>): import('react').JSX.Element;
