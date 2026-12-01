// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-23
// source=src/components/accordion/Accordion.tsx
// component=AccordionItem
// Title → AccordionTrigger · Content → AccordionContent. State=Open → include its value in Accordion defaultValue.
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const content = instance.getString("Content");
const value = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default {
  example: figma.code`<AccordionItem value="${value}">
  <AccordionTrigger>${title}</AccordionTrigger>
  <AccordionContent>${content}</AccordionContent>
</AccordionItem>`,
  imports: ['import { AccordionContent, AccordionItem, AccordionTrigger } from "@betterone/ui"'],
  id: "accordion-item",
  metadata: { nestable: true },
};
