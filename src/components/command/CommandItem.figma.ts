// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-91
// source=src/components/command/Command.tsx
// component=CommandItem
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const shortcut = instance.getString("Shortcut");
const icon = instance.getInstanceSwap("Icon");
let iconCode;
if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;

export default {
  example: figma.code`<CommandItem${iconCode ? figma.code` icon={${iconCode}}` : ""}${shortcut ? figma.code` shortcut="${shortcut}"` : ""} onSelect={() => {}}>${label}</CommandItem>`,
  imports: ['import { CommandItem } from "@betterone/ui"'],
  id: "command-item",
  metadata: { nestable: true },
};
