// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=127-87
// source=src/components/alert-dialog/AlertDialog.tsx
// component=AlertDialog
// Variant=Destructive → <AlertDialogAction variant="destructive">. Title/Description come from text layers.
import figma from "figma";
const instance = figma.selectedInstance;

const destructive = instance.getEnum("Variant", { Default: false, Destructive: true });
const t = instance.findText("Title");
const d = instance.findText("Description");
const title = t && t.type === "TEXT" ? t.textContent : "Are you sure?";
const description = d && d.type === "TEXT" ? d.textContent : "";

export default {
  example: figma.code`<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button${destructive ? ' variant="destructive"' : ""}>Open</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>${title}</AlertDialogTitle>
      <AlertDialogDescription>${description}</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction${destructive ? ' variant="destructive"' : ""} onClick={() => {}}>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  imports: ['import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from "@betterone/ui"'],
  id: "alert-dialog",
  metadata: { nestable: false },
};
