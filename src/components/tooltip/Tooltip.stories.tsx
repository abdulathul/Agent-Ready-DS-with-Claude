import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { IconButton } from "../icon-button/IconButton";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  args: { content: "Add to cart", side: "top", children: null },
  argTypes: { side: { control: "inline-radio", options: ["top", "bottom", "left", "right"] }, children: { control: false } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=14-590" } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="p-16"><Tooltip {...args}><IconButton variant="outline" icon={<Icon name="shopping-cart" />} aria-label="Add to cart" /></Tooltip></div>
  ),
};

const Both = () => (
  <div className="flex gap-24 px-10 py-16">
    <Tooltip content="Add to cart" open><IconButton variant="outline" icon={<Icon name="shopping-cart" />} aria-label="Add to cart" /></Tooltip>
    <Tooltip content="Add to cart" side="bottom" open><IconButton variant="outline" icon={<Icon name="shopping-cart" />} aria-label="Add to cart (below)" /></Tooltip>
  </div>
);
export const Open: Story = { render: () => <Both /> };
/** Tooltips render at page level, so use the toolbar theme switch to see light and dark. */
