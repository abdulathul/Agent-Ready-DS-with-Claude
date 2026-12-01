// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=10-14
// source=src/components/tabs/Tabs.tsx
// component=TabsTrigger
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const disabled = instance.getEnum("State", { Default: false, Focus: false, Disabled: true });
const value = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default {
  example: figma.code`<TabsTrigger value="${value}"${disabled ? " disabled" : ""}>${label}</TabsTrigger>`,
  imports: ['import { TabsTrigger } from "@betterone/ui"'],
  id: "tab-item",
  metadata: { nestable: true, props: { value } },
};
