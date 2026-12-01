// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-24
// source=src/components/accordion/Accordion.tsx
// component=Accordion
import figma from "figma";
const instance = figma.selectedInstance;
const items = instance.findConnectedInstances((n) => n.codeConnectId() === "accordion-item");
const a = items[0] ? items[0].executeTemplate().example : undefined;
const b = items[1] ? items[1].executeTemplate().example : undefined;
const c = items[2] ? items[2].executeTemplate().example : undefined;

export default {
  example: figma.code`<Accordion type="single" collapsible>
  ${a}
  ${b}
  ${c}
</Accordion>`,
  imports: ['import { Accordion } from "@betterone/ui"'],
  id: "accordion",
  metadata: { nestable: true },
};
