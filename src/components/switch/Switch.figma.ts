// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-219
// source=src/components/switch/Switch.tsx
// component=Switch
import figma from "figma";
const instance = figma.selectedInstance;

const checked = instance.getEnum("Checked", { false: false, true: true });
const disabled = instance.getEnum("State", { Default: false, Focus: false, Disabled: true });

export default {
  example: figma.code`<Switch aria-label="Describe the setting"${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} />`,
  imports: ['import { Switch } from "@betterone/ui"'],
  id: "switch",
  metadata: { nestable: true },
};
