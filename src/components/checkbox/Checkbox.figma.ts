// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-247
// source=src/components/checkbox/Checkbox.tsx
// component=Checkbox
// Checked=Checked → defaultChecked · Indeterminate → checked="indeterminate" · State=Disabled → disabled.
import figma from "figma";
const instance = figma.selectedInstance;

const checked = instance.getEnum("Checked", { Unchecked: "off", Checked: "on", Indeterminate: "mixed" });
const disabled = instance.getEnum("State", { Default: false, Focus: false, Disabled: true });

export default {
  example: figma.code`<Checkbox aria-label="Describe the option"${checked === "on" ? " defaultChecked" : ""}${checked === "mixed" ? ' checked="indeterminate"' : ""}${disabled ? " disabled" : ""} />`,
  imports: ['import { Checkbox } from "@betterone/ui"'],
  id: "checkbox",
  metadata: { nestable: true },
};
