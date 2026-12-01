import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./Command";

const meta = {
  title: "Organisms/Command",
  component: Command,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=15-92" } },
} satisfies Meta<typeof Command>;
export default meta;

export const Inline: StoryObj<typeof meta> = {
  render: () => (
    <Command className="w-110">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem icon={<Icon name="squares-four" />} shortcut="⌘D">Go to Dashboard</CommandItem>
          <CommandItem icon={<Icon name="shopping-cart" />} shortcut="⌘N">New sale</CommandItem>
          <CommandItem icon={<Icon name="package" />}>Inventory</CommandItem>
        </CommandGroup>
        <CommandGroup heading="Settings">
          <CommandItem icon={<Icon name="users" />}>Staff</CommandItem>
          <CommandItem icon={<Icon name="storefront" />}>Store details</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
};
