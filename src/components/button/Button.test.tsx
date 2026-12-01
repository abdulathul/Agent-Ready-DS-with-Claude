import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { Icon } from "../../icons";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a button with md + default as defaults", () => {
    render(<Button>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveAttribute("type", "button");
    expect(btn).toHaveAttribute("data-variant", "default");
    expect(btn).toHaveAttribute("data-size", "md");
    expect(btn.className).toContain("bg-primary");
    expect(btn.className).toContain("h-control-md");
  });

  it("maps every Figma variant to token classes", () => {
    const expected = {
      default: "bg-primary",
      secondary: "bg-secondary",
      outline: "border-input",
      ghost: "hover:bg-accent",
      destructive: "bg-destructive",
      link: "text-link",
    } as const;
    for (const [variant, cls] of Object.entries(expected)) {
      const { unmount } = render(<Button variant={variant as keyof typeof expected}>{variant}</Button>);
      expect(screen.getByRole("button").className).toContain(cls);
      unmount();
    }
  });

  it("uses the lg text style only once", () => {
    render(<Button size="lg">Big</Button>);
    const cls = screen.getByRole("button").className;
    expect(cls).toContain("type-body-default-medium");
    expect(cls).not.toContain("type-label-medium");
  });

  it("renders leading and trailing icons around the label", () => {
    render(<Button leadingIcon={<Icon name="plus" />} trailingIcon={<Icon name="caret-down" />}>Add</Button>);
    const btn = screen.getByRole("button", { name: "Add" });
    expect(btn.querySelectorAll("svg")).toHaveLength(2);
    expect(btn.firstChild?.nodeName).toBe("svg");
    expect(btn.lastChild?.nodeName).toBe("svg");
  });

  it("does not fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>No</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders as a link with asChild", () => {
    render(<Button asChild><a href="/orders">Orders</a></Button>);
    const link = screen.getByRole("link", { name: "Orders" });
    expect(link).toHaveAttribute("href", "/orders");
    expect(link).not.toHaveAttribute("type");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<Button leadingIcon={<Icon name="plus" />}>Add item</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
