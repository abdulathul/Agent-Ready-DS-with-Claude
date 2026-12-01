// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-90
// source=src/components/label/Label.tsx
// component=Label
import figma from "figma";
const instance = figma.selectedInstance;
const text = instance.getString("Text");

export default {
  example: figma.code`<Label htmlFor="control-id">${text}</Label>`,
  imports: ['import { Label } from "@betterone/ui"'],
  id: "label",
  metadata: { nestable: true, props: { text } },
};
