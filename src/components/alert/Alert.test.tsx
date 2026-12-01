import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Progress } from "../progress/Progress";
import { Skeleton } from "../skeleton/Skeleton";
import { Spinner } from "../spinner/Spinner";
import { Alert } from "./Alert";

describe("Feedback", () => {
  it("Alert: urgent variants use role=alert and muted backgrounds", () => {
    render(<Alert variant="destructive" title="Payment failed" description="Card declined." />);
    const a = screen.getByRole("alert");
    expect(a).toHaveTextContent("Payment failed");
    expect(a.className).toContain("bg-destructive-muted");
    expect(a.querySelector("svg")).toBeTruthy();
  });

  it("Alert: info is a polite status", () => {
    render(<Alert variant="info" title="Heads up" />);
    expect(screen.getByRole("status")).toHaveTextContent("Heads up");
  });

  it("Progress: clamps and turns success at 100", () => {
    const { rerender } = render(<Progress value={140} aria-label="Upload" />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar.firstElementChild?.className).toContain("bg-success");
    rerender(<Progress value={40} aria-label="Upload" />);
    expect(bar.firstElementChild?.className).toContain("bg-primary");
    expect(bar.firstElementChild).toHaveStyle({ width: "40%" });
  });

  it("Spinner is announced; Skeleton is hidden", () => {
    render(<div><Spinner /><Skeleton data-testid="sk" /></div>);
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    expect(screen.getByTestId("sk")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <div><Alert title="Saved" /><Progress value={50} aria-label="Half" /><Spinner /><Skeleton /></div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
