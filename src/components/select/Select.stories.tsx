import type { Meta, StoryObj } from "@storybook/react-vite";
import { Row, ThemeCompare } from "../../stories/ThemeCompare";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "./Select";

const meta = {
  title: "Atoms/Select",
  component: Select,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-59" } },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

const Items = () => (
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Payment</SelectLabel>
      <SelectItem value="card">Card</SelectItem>
      <SelectItem value="cash">Cash</SelectItem>
      <SelectItem value="bank" disabled>Bank transfer</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="later">Pay later</SelectItem>
  </SelectContent>
);

export const Playground: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-70" aria-label="Payment method"><SelectValue placeholder="Select an option" /></SelectTrigger>
      <Items />
    </Select>
  ),
};

export const Open: Story = { ...Playground, args: { defaultOpen: true, defaultValue: "card" } };

function States() {
  const trigger = (props: { invalid?: boolean; disabled?: boolean; value?: string }) => (
    <Select disabled={props.disabled} defaultValue={props.value}>
      <SelectTrigger className="w-70" aria-label="Payment method" aria-invalid={props.invalid}><SelectValue placeholder="Select an option" /></SelectTrigger>
      <Items />
    </Select>
  );
  return (
    <div className="flex flex-col gap-3">
      <Row label="Placeholder">{trigger({})}</Row>
      <Row label="Filled">{trigger({ value: "card" })}</Row>
      <Row label="Focus"><div className="state-focus">{trigger({})}</div></Row>
      <Row label="Error">{trigger({ invalid: true })}</Row>
      <Row label="Disabled">{trigger({ disabled: true })}</Row>
    </div>
  );
}
const pseudo = { pseudo: { focusVisible: [".state-focus button"] } };
export const AllStates: Story = { render: () => <States />, parameters: pseudo };
export const LightAndDark: Story = { render: () => <ThemeCompare><States /></ThemeCompare>, parameters: { ...pseudo, layout: "fullscreen" } };
