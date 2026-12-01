import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Input } from "../input/Input";
import { Textarea } from "../textarea/Textarea";
import { Field } from "./Field";

describe("Field + Input", () => {
  it("connects label, hint and control", () => {
    render(<Field label="Email" hint="We never share it."><Input /></Field>);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("We never share it.");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input.className).toContain("border-input");
  });

  it("marks the control invalid and shows the error instead of the hint", () => {
    render(<Field label="Email" hint="hint" error="Required"><Input /></Field>);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Required");
    expect(screen.queryByText("hint")).toBeNull();
    expect(screen.getByRole("alert")).toHaveTextContent("Required");
  });

  it("disables and requires the control", () => {
    render(<Field label="Note" disabled required><Textarea /></Field>);
    const ta = screen.getByLabelText(/Note/);
    expect(ta).toBeDisabled();
    expect(ta).toBeRequired();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Field label="Email" hint="Helper" error="Required"><Input /></Field>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
