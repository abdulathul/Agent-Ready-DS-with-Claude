// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-261
// source=src/components/switch/SwitchField.tsx
// component=SwitchField
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");

export default {
  example: figma.code`<SwitchField title="${title}" description="${description}" />`,
  imports: ['import { SwitchField } from "@betterone/ui"'],
  id: "switch-field",
  metadata: { nestable: true },
};
