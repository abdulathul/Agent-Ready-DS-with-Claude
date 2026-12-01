import type { Meta, StoryObj } from "@storybook/react-vite";
import { Row, ThemeCompare } from "../../stories/ThemeCompare";
import { Input } from "./Input";
import { Textarea } from "../textarea/Textarea";

const meta = {
  title: "Atoms/Input",
  component: Input,
  args: { placeholder: "Placeholder" },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-26" } },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function States() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Row label="Default"><Input placeholder="Placeholder" /></Row>
      <Row label="Filled"><Input defaultValue="Entered value" /></Row>
      <Row label="Focus"><div className="state-focus w-full"><Input placeholder="Placeholder" /></div></Row>
      <Row label="Error"><Input placeholder="Placeholder" aria-invalid /></Row>
      <Row label="Disabled"><Input placeholder="Placeholder" disabled /></Row>
      <Row label="Textarea"><Textarea placeholder="Type here…" /></Row>
    </div>
  );
}
const pseudo = { pseudo: { focusVisible: [".state-focus input"] } };
export const AllStates: Story = { render: () => <States />, parameters: pseudo };
export const LightAndDark: Story = { render: () => <ThemeCompare><States /></ThemeCompare>, parameters: { ...pseudo, layout: "fullscreen" } };
