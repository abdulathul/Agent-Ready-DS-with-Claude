import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { Label } from "../label/Label";
import { RadioGroup, RadioGroupItem } from "../radio-group/RadioGroup";
import { Switch } from "../switch/Switch";
import { SwitchField } from "../switch/SwitchField";
import { Checkbox } from "./Checkbox";

describe("Checkbox, Switch, RadioGroup", () => {
  it("toggles a checkbox and supports indeterminate", async () => {
    const { rerender } = render(<><Checkbox id="t" /><Label htmlFor="t">Terms</Label></>);
    const cb = screen.getByRole("checkbox", { name: "Terms" });
    await userEvent.click(cb);
    expect(cb).toHaveAttribute("data-state", "checked");
    rerender(<><Checkbox id="t" checked="indeterminate" /><Label htmlFor="t">Terms</Label></>);
    expect(cb).toHaveAttribute("aria-checked", "mixed");
  });

  it("toggles a switch", async () => {
    const onChange = vi.fn();
    render(<Switch aria-label="Notifications" onCheckedChange={onChange} />);
    await userEvent.click(screen.getByRole("switch", { name: "Notifications" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("labels a SwitchField by its title", () => {
    render(<SwitchField title="Redeem points" description="120 available" />);
    expect(screen.getByRole("switch", { name: /Redeem points/ })).toBeInTheDocument();
  });

  it("selects one radio at a time", async () => {
    render(
      <RadioGroup defaultValue="card" aria-label="Payment">
        <RadioGroupItem value="card" label="Card" />
        <RadioGroupItem value="cash" label="Cash" />
      </RadioGroup>,
    );
    await userEvent.click(screen.getByRole("radio", { name: "Cash" }));
    expect(screen.getByRole("radio", { name: "Cash" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Card" })).not.toBeChecked();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Checkbox aria-label="a" /><Switch aria-label="b" />
        <RadioGroup aria-label="c"><RadioGroupItem value="x" label="X" /></RadioGroup>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
