// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-108
// source=src/components/dialog/Dialog.tsx
// component=Dialog
// Title → DialogTitle · Description → DialogDescription · Variant=Destructive → confirm Button variant.
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const destructive = instance.getEnum("Variant", { Default: false, Destructive: true });

export default {
  example: figma.code`<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>${title}</DialogTitle>
      <DialogDescription>${description}</DialogDescription>
    </DialogHeader>
    {/* content */}
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button${destructive ? ' variant="destructive"' : ""}>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  imports: ['import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@betterone/ui"'],
  id: "dialog",
  metadata: { nestable: false },
};
