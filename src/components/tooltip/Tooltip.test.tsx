import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button/Button";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  it("shows on keyboard focus", async () => {
    render(<Tooltip content="Add to cart"><Button>Add</Button></Tooltip>);
    await userEvent.tab();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Add to cart");
  });
});
