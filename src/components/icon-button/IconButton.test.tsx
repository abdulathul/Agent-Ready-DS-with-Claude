import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Icon } from "../../icons";
import { IconButton } from "./IconButton";

describe("IconButton", () => {
  it("is a square, labelled button", () => {
    render(<IconButton icon={<Icon name="trash" />} aria-label="Delete item" size="lg" variant="ghost" />);
    const btn = screen.getByRole("button", { name: "Delete item" });
    expect(btn.className).toContain("size-control-lg");
    expect(btn.className).toContain("px-0");
    expect(btn.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<IconButton icon={<Icon name="x" />} aria-label="Close" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
