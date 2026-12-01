// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-109
// source=src/components/sheet/Sheet.tsx
// component=Sheet
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const d = instance.findText("Description");
const description = d && d.type === "TEXT" ? d.textContent : "";

export default {
  example: figma.code`<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>${title}</SheetTitle>
      <SheetDescription>${description}</SheetDescription>
    </SheetHeader>
    {/* Fields */}
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="outline">Cancel</Button>
      </SheetClose>
      <Button>Save changes</Button>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
  imports: ['import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@betterone/ui"'],
  id: "sheet",
  metadata: { nestable: false },
};
