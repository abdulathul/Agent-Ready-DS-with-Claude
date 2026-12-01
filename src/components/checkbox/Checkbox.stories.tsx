import type { Meta, StoryObj } from "@storybook/react-vite";
import { Row, ThemeCompare } from "../../stories/ThemeCompare";
import { Label } from "../label/Label";
import { Checkbox } from "./Checkbox";
import { Switch } from "../switch/Switch";
import { SwitchField } from "../switch/SwitchField";
import { RadioGroup, RadioGroupItem } from "../radio-group/RadioGroup";

const meta = {
  title: "Atoms/Checkbox, Switch & Radio",
  component: Checkbox,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-247" } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2"><Checkbox id="terms" {...args} /><Label htmlFor="terms">Accept terms</Label></div>
  ),
};

const cols = (render: (state: "default" | "focus" | "disabled") => React.ReactNode) =>
  (["default", "focus", "disabled"] as const).map((s) => <div key={s} className={`state-${s} w-16`}>{render(s)}</div>);

function States() {
  return (
    <div className="flex flex-col gap-4">
      <Row label="">{["Default", "Focus", "Disabled"].map((s) => <span key={s} className="w-16 type-caption-default text-muted-foreground">{s}</span>)}</Row>
      <Row label="Checkbox off">{cols((s) => <Checkbox disabled={s === "disabled"} aria-label="x" />)}</Row>
      <Row label="Checkbox on">{cols((s) => <Checkbox defaultChecked disabled={s === "disabled"} aria-label="x" />)}</Row>
      <Row label="Indeterminate">{cols((s) => <Checkbox checked="indeterminate" disabled={s === "disabled"} aria-label="x" />)}</Row>
      <Row label="Switch off">{cols((s) => <Switch disabled={s === "disabled"} aria-label="x" />)}</Row>
      <Row label="Switch on">{cols((s) => <Switch defaultChecked disabled={s === "disabled"} aria-label="x" />)}</Row>
      <Row label="Radio">{cols((s) => <RadioGroup defaultValue="a" aria-label="x" disabled={s === "disabled"}><RadioGroupItem value="a" aria-label="a" /></RadioGroup>)}</Row>
      <Row label="Radio group">
        <RadioGroup defaultValue="card" aria-label="Payment method">
          <RadioGroupItem value="card" label="Card" /><RadioGroupItem value="cash" label="Cash" /><RadioGroupItem value="bank" label="Bank transfer" />
        </RadioGroup>
      </Row>
      <Row label="Switch field"><SwitchField className="w-80" title="Redeem loyalty points" description="120 points available" /></Row>
    </div>
  );
}
const pseudo = { pseudo: { focusVisible: [".state-focus button"] } };
export const AllStates: Story = { render: () => <States />, parameters: pseudo };
export const LightAndDark: Story = { render: () => <ThemeCompare><States /></ThemeCompare>, parameters: { ...pseudo, layout: "fullscreen" } };
