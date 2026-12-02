import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { ThemeProvider } from "@betterone/ui";
import { App } from "./App";
import { ItemsPage, type ItemsPageProps } from "./ItemsPage";
import { catalog } from "../../shared/catalog";

function Harness(props: Partial<ItemsPageProps> & { initialSku?: string | null }) {
  const [sku, setSku] = useState<string | null>(props.initialSku ?? null);
  return (
    <ThemeProvider storageKey={null}>
      <ItemsPage items={catalog} openSku={sku} onOpenSkuChange={setSku} onSave={props.onSave ?? (async () => {})} />
    </ThemeProvider>
  );
}

describe("Items page + item detail sheet", () => {
  it("opens the sheet with stock and valuation details (Figma 29:3379)", async () => {
    render(<Harness initialSku="BEV-001" />);
    const sheet = await screen.findByRole("dialog", { name: "Iced Milk Tea" });
    expect(within(sheet).getByText("BEV-001")).toBeInTheDocument();
    expect(within(sheet).getByText("In stock")).toBeInTheDocument();
    for (const [label, value] of [["On hand", "24"], ["Reserved", "3"], ["Reorder at", "10"], ["Unit", "Cup"], ["Valuation rate", "2,500 Ks"], ["Selling price", "4,000 Ks"], ["Warehouse", "Main store"]]) {
      expect(within(sheet).getByText(label!).nextElementSibling).toHaveTextContent(value!);
    }
  });

  it("item names open the sheet; Close closes it", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const link = screen.getByRole("link", { name: "Lime Soda" });
    expect(link).toHaveAttribute("href", "/items?item=BEV-002");
    await user.click(link);
    const sheet = await screen.findByRole("dialog", { name: "Lime Soda" });
    await user.click(within(sheet).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Edit item: validates, saves and returns to the details", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(<Harness initialSku="BEV-001" onSave={onSave} />);
    const sheet = await screen.findByRole("dialog");
    await user.click(within(sheet).getByRole("button", { name: "Edit item" }));

    const price = within(sheet).getByRole("textbox", { name: /Selling price/ });
    await user.clear(price);
    await user.type(price, "4.5");
    await user.click(within(sheet).getByRole("button", { name: "Save changes" }));
    expect(onSave).not.toHaveBeenCalled();
    expect(price).toHaveFocus();
    expect(within(sheet).getByText("Enter a whole number, 0 or more")).toBeInTheDocument();

    await user.clear(price);
    await user.type(price, "4500");
    await user.click(within(sheet).getByRole("button", { name: "Save changes" }));
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ sku: "BEV-001" }), { name: "Iced Milk Tea", price: 4500, cost: 2500, reorderLevel: 10 });
    expect(await within(sheet).findByRole("button", { name: "Edit item" })).toBeInTheDocument();
  });

  it("has no accessibility violations with the sheet open", async () => {
    render(<Harness initialSku="BEV-001" />);
    await screen.findByRole("dialog");
    expect(await axe(document.body)).toHaveNoViolations();
  });
});

describe("Dashboard → Items routing", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("/items?item=BEV-001 opens the Items page with that item's sheet", async () => {
    window.history.replaceState(null, "", "/items?item=BEV-001");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Items", hidden: true })).toBeInTheDocument();
    expect(await screen.findByRole("dialog", { name: "Iced Milk Tea" }, { timeout: 3000 })).toBeInTheDocument();
    const crumbs = screen.getByRole("navigation", { name: "Breadcrumb", hidden: true });
    expect(within(crumbs).getByText("Iced Milk Tea")).toHaveAttribute("aria-current", "page");
  });

  it("Dashboard 'Edit item' goes to the item on the Items page", async () => {
    const user = userEvent.setup();
    const assign = vi.fn();
    vi.spyOn(window, "location", "get").mockReturnValue({ ...window.location, pathname: "/", search: "", assign } as Location);
    render(<App />);
    await user.click(await screen.findByRole("button", { name: "Actions for Lime Soda" }, { timeout: 3000 }));
    await user.click(await screen.findByRole("menuitem", { name: "Edit item" }));
    expect(assign).toHaveBeenCalledWith("/items?item=BEV-002");
    vi.restoreAllMocks();
  });
});
