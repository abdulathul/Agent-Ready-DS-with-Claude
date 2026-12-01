// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-260
// source=src/components/radio-group/RadioGroup.tsx
// component=RadioGroupItem
// Figma "Atoms/Radio" → <RadioGroupItem>. Selection is controlled by the parent RadioGroup.
import figma from "figma";
const instance = figma.selectedInstance;
const disabled = instance.getEnum("State", { Default: false, Focus: false, Disabled: true });

export default {
  example: figma.code`<RadioGroupItem value="option" label="Option"${disabled ? " disabled" : ""} />`,
  imports: ['import { RadioGroupItem } from "@betterone/ui"'],
  id: "radio",
  metadata: { nestable: true },
};
