import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button";
import { Field } from "../field/Field";
import { Input } from "../input/Input";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./Dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../alert-dialog/AlertDialog";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "../sheet/Sheet";

const meta = {
  title: "Organisms/Dialog, Alert Dialog & Sheet",
  component: Dialog,
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-108" } },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Open by default. Switch light/dark with the toolbar theme button. */
export const DialogOpen: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogTrigger asChild><Button>Close shift</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Close shift</DialogTitle><DialogDescription>Count the cash in the drawer before closing.</DialogDescription></DialogHeader>
        <p className="type-body-small">Content slot</p>
        <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button>Close shift</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const AlertDialogDestructive: Story = {
  render: () => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild><Button variant="destructive">Delete</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Delete this product?</AlertDialogTitle><AlertDialogDescription>This permanently removes it from your catalog and can't be undone.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="destructive">Delete</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

export const SheetOpen: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetTrigger asChild><Button variant="outline">Edit item</Button></SheetTrigger>
      <SheetContent>
        <SheetHeader><SheetTitle>Edit item</SheetTitle><SheetDescription>Make changes to the item and save.</SheetDescription></SheetHeader>
        <div className="flex flex-col gap-4"><Field label="Name"><Input defaultValue="Paw San Rice 5kg" /></Field><Field label="Price"><Input defaultValue="12.50" /></Field></div>
        <SheetFooter><SheetClose asChild><Button variant="outline">Cancel</Button></SheetClose><Button>Save changes</Button></SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};
