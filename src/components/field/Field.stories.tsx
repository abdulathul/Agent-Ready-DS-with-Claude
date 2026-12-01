import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeCompare } from "../../stories/ThemeCompare";
import { Input } from "../input/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/Select";
import { Field } from "./Field";

const meta = {
  title: "Molecules/Field",
  component: Field,
  args: { label: "Email", hint: "Helper text", children: <Input placeholder="you@example.com" /> },
  argTypes: { children: { control: false } },
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-110" } },
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function States() {
  return (
    <div className="flex w-72 flex-col gap-6">
      <Field label="Label" hint="Helper text"><Input placeholder="Placeholder" /></Field>
      <Field label="Label" error="This field is required"><Input placeholder="Placeholder" /></Field>
      <Field label="Label" hint="Helper text" disabled><Input placeholder="Placeholder" /></Field>
      <Field label="Payment method" required>
        <Select><SelectTrigger><SelectValue placeholder="Select an option" /></SelectTrigger>
          <SelectContent><SelectItem value="card">Card</SelectItem><SelectItem value="cash">Cash</SelectItem></SelectContent>
        </Select>
      </Field>
    </div>
  );
}
export const AllStates: Story = { render: () => <States /> };
export const LightAndDark: Story = { render: () => <ThemeCompare><States /></ThemeCompare>, parameters: { layout: "fullscreen" } };
