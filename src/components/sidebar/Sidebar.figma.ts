// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=12-23
// source=src/components/sidebar/Sidebar.tsx
// component=Sidebar
import figma from "figma";
const instance = figma.selectedInstance;
const items = instance.findConnectedInstances((n) => n.codeConnectId() === "nav-item");
const s = (i: number) => (items[i] ? items[i].executeTemplate().example : undefined);
const n0 = s(0), n1 = s(1), n2 = s(2), n3 = s(3), n4 = s(4), n5 = s(5);

export default {
  example: figma.code`<Sidebar>
  <SidebarHeader>{/* logo + store name */}</SidebarHeader>
  <SidebarGroup>
    <SidebarGroupLabel>Overview</SidebarGroupLabel>
    <SidebarMenu>
      ${n0}
    </SidebarMenu>
  </SidebarGroup>
  <SidebarGroup>
    <SidebarGroupLabel>Stock</SidebarGroupLabel>
    <SidebarMenu>
      ${n1}
      ${n2}
      ${n3}
    </SidebarMenu>
  </SidebarGroup>
  <SidebarGroup>
    <SidebarGroupLabel>Sales</SidebarGroupLabel>
    <SidebarMenu>
      ${n4}
      ${n5}
    </SidebarMenu>
  </SidebarGroup>
</Sidebar>`,
  imports: ['import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu } from "@betterone/ui"'],
  id: "sidebar",
  metadata: { nestable: false },
};
