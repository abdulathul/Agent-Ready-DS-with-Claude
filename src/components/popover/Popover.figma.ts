// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=14-591
// source=src/components/popover/Popover.tsx
// component=Popover
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const description = instance.getString("Description");
const btn = instance.findInstance("Atoms/Button");
let btnCode;
if (btn && btn.type === "INSTANCE") btnCode = btn.executeTemplate().example;

export default {
  example: figma.code`<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open</Button>
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>${title}</PopoverTitle>
    <PopoverDescription>${description}</PopoverDescription>
    ${btnCode}
  </PopoverContent>
</Popover>`,
  imports: ['import { Button, Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@betterone/ui"'],
  id: "popover",
  metadata: { nestable: false },
};
