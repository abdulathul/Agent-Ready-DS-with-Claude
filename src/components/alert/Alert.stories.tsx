import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeCompare } from "../../stories/ThemeCompare";
import { Alert } from "./Alert";

const variants = ["default", "destructive", "success", "warning", "info"] as const;
const meta = {
  title: "Molecules/Alert",
  component: Alert,
  args: { title: "Heads up", description: "Alert description with supporting detail.", variant: "default" },
  argTypes: { variant: { control: "inline-radio", options: variants } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-260" } },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
const All = () => (
  <div className="flex w-120 flex-col gap-3">
    {variants.map((v) => <Alert key={v} variant={v} title="Heads up" description="Alert description with supporting detail." />)}
  </div>
);
export const AllVariants: Story = { render: () => <All /> };
export const LightAndDark: Story = { render: () => <ThemeCompare><All /></ThemeCompare>, parameters: { layout: "fullscreen" } };
