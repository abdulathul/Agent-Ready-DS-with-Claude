// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-191
// source=src/components/dropdown-menu/DropdownMenu.tsx
// component=DropdownMenu
// Renders every connected Menu Item in order, with the separator before the last group.
import figma from "figma";
const instance = figma.selectedInstance;

const items = instance.findConnectedInstances((n) => n.codeConnectId() === "menu-item");
const i0 = items[0] ? items[0].executeTemplate().example : undefined;
const i1 = items[1] ? items[1].executeTemplate().example : undefined;
const i2 = items[2] ? items[2].executeTemplate().example : undefined;
const i3 = items[3] ? items[3].executeTemplate().example : undefined;
const l = instance.findText("Menu label");
const label = l && l.type === "TEXT" ? l.textContent : "";

export default {
  example: figma.code`<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    ${label ? figma.code`<DropdownMenuLabel>${label}</DropdownMenuLabel>` : ""}
    ${i0}
    ${i1}
    ${i2}
    <DropdownMenuSeparator />
    ${i3}
  </DropdownMenuContent>
</DropdownMenu>`,
  imports: ['import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@betterone/ui"'],
  id: "dropdown-menu",
  metadata: { nestable: false },
};
