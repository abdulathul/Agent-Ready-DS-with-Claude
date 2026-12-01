import { render, screen } from "@testing-library/react";
import { Icon } from "../../icons";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("maps status variants to muted backgrounds", () => {
    render(<Badge variant="warning" icon={<Icon name="warning" />}>Low stock</Badge>);
    const b = screen.getByText("Low stock");
    expect(b.className).toContain("bg-warning-muted");
    expect(b.className).toContain("text-warning-muted-foreground");
    expect(b.querySelector("svg")).toBeTruthy();
  });
});
