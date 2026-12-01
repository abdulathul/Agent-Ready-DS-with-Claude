import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { Button } from "../button/Button";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "../popover/Popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./DropdownMenu";

const meta = {
  title: "Molecules/Dropdown Menu & Popover",
  component: DropdownMenu,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-191" } },
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const MenuOpen: Story = {
  render: () => (
    <div className="h-80 p-4">
      <DropdownMenu defaultOpen modal={false}>
        <DropdownMenuTrigger asChild><Button variant="outline" trailingIcon={<Icon name="caret-down" />}>Actions</Button></DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Order actions</DropdownMenuLabel>
          <DropdownMenuItem icon={<Icon name="printer" />} shortcut="⌘P">Print receipt</DropdownMenuItem>
          <DropdownMenuItem icon={<Icon name="copy" />}>Duplicate</DropdownMenuItem>
          <DropdownMenuItem icon={<Icon name="pencil-simple" />} disabled>Edit (locked)</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" icon={<Icon name="trash" />}>Void order</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
};

export const PopoverOpen: Story = {
  render: () => (
    <div className="h-60 p-4">
      <Popover defaultOpen>
        <PopoverTrigger asChild><Button variant="outline">Dimensions</Button></PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          <Button size="sm" className="self-start">Apply</Button>
        </PopoverContent>
      </Popover>
    </div>
  ),
};
