import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { ThemeCompare } from "../../stories/ThemeCompare";
import { Badge } from "./Badge";

const variants = ["default", "secondary", "outline", "destructive", "success", "warning", "info"] as const;

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  args: { children: "Badge", variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: variants }, icon: { control: false } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-156" } },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithIcon: Story = { args: { icon: <Icon name="info" /> } };

function All() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">{variants.map((v) => <Badge key={v} variant={v}>Badge</Badge>)}</div>
      <div className="flex gap-2">{variants.map((v) => <Badge key={v} variant={v} icon={<Icon name="info" />}>Badge</Badge>)}</div>
    </div>
  );
}
export const AllVariants: Story = { render: () => <All /> };
export const LightAndDark: Story = { render: () => <ThemeCompare><All /></ThemeCompare>, parameters: { layout: "fullscreen" } };
