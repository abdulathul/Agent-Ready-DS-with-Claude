// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=166-2043
// source=src/components/radio-group/RadioGroup.tsx
// component=RadioGroup
// Figma "Molecules/Radio Group" → <RadioGroup defaultValue> with one item per Label layer.
import figma from "figma";
const instance = figma.selectedInstance;

const selected = instance.getEnum("Selected", { "1": 0, "2": 1, "3": 2 });
const labels = instance.findLayers((n) => n.type === "TEXT" && n.name === "Label");
const text = (i: number): string => (labels[i] && labels[i].type === "TEXT" ? labels[i].textContent : "Option " + (i + 1));
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const a = text(0), b = text(1), c = text(2);
const selectedValue = slug([a, b, c][selected ?? 0] ?? a);

export default {
  example: figma.code`<RadioGroup defaultValue="${selectedValue}" aria-label="Describe the choice">
  <RadioGroupItem value="${slug(a)}" label="${a}" />
  <RadioGroupItem value="${slug(b)}" label="${b}" />
  <RadioGroupItem value="${slug(c)}" label="${c}" />
</RadioGroup>`,
  imports: ['import { RadioGroup, RadioGroupItem } from "@betterone/ui"'],
  id: "radio-group",
  metadata: { nestable: true },
};
