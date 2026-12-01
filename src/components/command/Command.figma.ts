// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-92
// source=src/components/command/Command.tsx
// component=Command
import figma from "figma";
const instance = figma.selectedInstance;
const items = instance.findConnectedInstances((n) => n.codeConnectId() === "command-item");
const a = items[0] ? items[0].executeTemplate().example : undefined;
const b = items[1] ? items[1].executeTemplate().example : undefined;
const c = items[2] ? items[2].executeTemplate().example : undefined;
const d = items[3] ? items[3].executeTemplate().example : undefined;
const e = items[4] ? items[4].executeTemplate().example : undefined;

export default {
  example: figma.code`<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      ${a}
      ${b}
      ${c}
    </CommandGroup>
    <CommandGroup heading="Settings">
      ${d}
      ${e}
    </CommandGroup>
  </CommandList>
</CommandDialog>`,
  imports: ['import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandList } from "@betterone/ui"'],
  id: "command",
  metadata: { nestable: false },
};
