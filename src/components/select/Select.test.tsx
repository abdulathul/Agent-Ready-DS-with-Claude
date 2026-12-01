import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Select";

const Example = (props: { invalid?: boolean; value?: string }) => (
  <Select defaultValue={props.value}>
    <SelectTrigger aria-label="Payment method" aria-invalid={props.invalid}><SelectValue placeholder="Select an option" /></SelectTrigger>
    <SelectContent><SelectItem value="card">Card</SelectItem><SelectItem value="cash">Cash</SelectItem></SelectContent>
  </Select>
);

describe("Select", () => {
  it("shows the placeholder, then the chosen value", () => {
    const { unmount } = render(<Example />);
    expect(screen.getByRole("combobox", { name: "Payment method" })).toHaveTextContent("Select an option");
    unmount();
    render(<Example value="cash" />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Cash");
  });

  it("uses the shared field look and error state", () => {
    render(<Example invalid />);
    const trigger = screen.getByRole("combobox");
    expect(trigger.className).toContain("aria-invalid:border-destructive");
    expect(trigger).toHaveAttribute("aria-invalid", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Example />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
