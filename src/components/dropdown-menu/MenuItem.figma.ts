// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-189
// source=src/components/dropdown-menu/DropdownMenu.tsx
// component=DropdownMenuItem
// Label → children · Icon → icon · Show shortcut + Shortcut → shortcut · Variant → variant · State=Disabled → disabled.
import figma from "figma";
const instance = figma.selectedInstance;

const label = instance.getString("Label");
const shortcut = instance.getBoolean("Show shortcut") ? instance.getString("Shortcut") : "";
const variant = instance.getEnum("Variant", { Default: "default", Destructive: "destructive" });
const disabled = instance.getEnum("State", { Default: false, Hover: false, Disabled: true });
const icon = instance.getInstanceSwap("Icon");
let iconCode;
if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;

export default {
  example: figma.code`<DropdownMenuItem${variant !== "default" ? figma.code` variant="${variant}"` : ""}${iconCode ? figma.code` icon={${iconCode}}` : ""}${shortcut ? figma.code` shortcut="${shortcut}"` : ""}${disabled ? " disabled" : ""}>${label}</DropdownMenuItem>`,
  imports: ['import { DropdownMenuItem } from "@betterone/ui"'],
  id: "menu-item",
  metadata: { nestable: true },
};
