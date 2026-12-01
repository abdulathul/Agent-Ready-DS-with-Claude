// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=12-22
// source=src/components/sidebar/Sidebar.tsx
// component=SidebarMenuButton
// Label → children · Icon → icon · Active → active · Show count + Count → count.
import figma from "figma";
const instance = figma.selectedInstance;
const label = instance.getString("Label");
const active = instance.getEnum("Active", { false: false, true: true });
const count = instance.getBoolean("Show count") ? instance.getString("Count") : "";
const icon = instance.getInstanceSwap("Icon");
let iconCode;
if (icon && icon.type === "INSTANCE") iconCode = icon.executeTemplate().example;

export default {
  example: figma.code`<SidebarMenuItem>
  <SidebarMenuButton${iconCode ? figma.code` icon={${iconCode}}` : ""}${active ? " active" : ""}${count ? figma.code` count={${count}}` : ""}>${label}</SidebarMenuButton>
</SidebarMenuItem>`,
  imports: ['import { SidebarMenuButton, SidebarMenuItem } from "@betterone/ui"'],
  id: "nav-item",
  metadata: { nestable: true },
};
