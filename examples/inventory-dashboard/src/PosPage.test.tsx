import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { ThemeProvider, Toaster } from "@betterone/ui";
import { App } from "./App";
import { PosPage, type PosPageProps } from "./PosPage";
import { catalog } from "../../shared/catalog";
import { DEMO_ORDER } from "./data/pos";

function renderPos(props: Partial<PosPageProps> = {}) {
  const onStockSold = vi.fn();
  const completeSale = vi.fn().mockResolvedValue({ number: "S-2001", at: new Date(2026, 11, 1, 10, 15) });
  render(
    <ThemeProvider storageKey={null}>
      <PosPage items={catalog} onStockSold={onStockSold} completeSale={completeSale} {...props} />
      <Toaster />
    </ThemeProvider>,
  );
  return { onStockSold, completeSale };
}

const order = () => screen.getByRole("region", { name: "Current order" });
const dd = (label: string) => within(order()).getByText(label).nextElementSibling;

describe("Orders (POS register)", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("shows the Figma order with net, 5% tax and grand total", () => {
    renderPos();
    expect(within(order()).getByText("3 items")).toBeInTheDocument();
    // 2 × 4,000 + 3 × 1,500 + 1 × 18,500 = 31,000; tax 1,550
    expect(dd("Net total")).toHaveTextContent("31,000 Ks");
    expect(dd("Commercial tax (5%)")).toHaveTextContent("1,550 Ks");
    expect(dd("Grand total")).toHaveTextContent("32,550 Ks");
  });

  it("tapping an item adds it; the card shows how many are in the order", async () => {
    const user = userEvent.setup();
    renderPos();
    await user.click(screen.getByRole("button", { name: /^Add Lime Soda/ }));
    expect(within(order()).getByText("Lime Soda")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Add Lime Soda.*1 in order/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Add Mango Smoothie.*out of stock/ })).toBeDisabled();
  });

  it("can't sell more than stock on hand; '−' at 1 removes the line", async () => {
    const user = userEvent.setup();
    renderPos();
    const more = screen.getByRole("button", { name: "Increase quantity of Paw San Rice 5kg" });
    await user.click(more);
    await user.click(more); // stock is 3
    expect(more).toBeDisabled();
    expect(screen.getByRole("button", { name: /^Add Paw San Rice 5kg/ })).toBeDisabled();

    const less = screen.getByRole("button", { name: "Decrease quantity of Paw San Rice 5kg" });
    await user.click(less); // 3 → 2
    await user.click(less); // 2 → 1
    await user.click(screen.getByRole("button", { name: "Remove Paw San Rice 5kg" }));
    expect(within(order()).queryByText("Paw San Rice 5kg")).not.toBeInTheDocument();
  });

  it("filters by category and search; Enter adds an exact item code", async () => {
    const user = userEvent.setup();
    renderPos({ initialOrder: [] });
    await user.click(screen.getByRole("radio", { name: "Household" }));
    expect(within(screen.getByRole("region", { name: "Items" })).getAllByRole("button", { name: /^Add / })).toHaveLength(3);
    await user.click(screen.getByRole("radio", { name: "All" }));
    await user.type(screen.getByRole("searchbox", { name: "Search items" }), "snk-001{Enter}");
    expect(within(order()).getByText("Potato Chips")).toBeInTheDocument();
  });

  it("MY shows Burmese item names", async () => {
    const user = userEvent.setup();
    renderPos();
    await user.click(screen.getByRole("radio", { name: /MY/ }));
    expect(within(order()).getByText("လက်ဖက်ရည်အေး")).toBeInTheDocument();
  });

  it("adds a customer and selects them", async () => {
    const user = userEvent.setup();
    renderPos();
    await user.click(screen.getByRole("button", { name: "Add customer" }));
    const dialog = await screen.findByRole("dialog", { name: "Add customer" });
    await user.type(within(dialog).getByRole("textbox", { name: /Name/ }), "Ko Zaw");
    await user.click(within(dialog).getByRole("button", { name: "Add customer" }));
    expect(screen.getByRole("combobox", { name: "Customer" })).toHaveTextContent("Ko Zaw");
  });

  it("Checkout opens the payment page at /orders/checkout; Back returns", async () => {
    const user = userEvent.setup();
    renderPos();
    await user.click(screen.getByRole("button", { name: "Checkout" }));
    expect(window.location.pathname).toBe("/orders/checkout");
    const pay = screen.getByRole("region", { name: "Payment" });
    expect(within(pay).getByText("Grand total").nextElementSibling).toHaveTextContent("32,550 Ks");
    expect(within(pay).getByText("Remaining").nextElementSibling).toHaveTextContent("32,550 Ks");
    expect(screen.queryByRole("button", { name: "Checkout" })).not.toBeInTheDocument();
    await user.click(within(pay).getByRole("button", { name: "Back" }));
    expect(window.location.pathname).toBe("/orders");
    expect(screen.getByRole("region", { name: "Items" })).toBeInTheDocument();
  });

  it("split payment: 20,000 cash + KBZPay exact, then Complete order", async () => {
    const user = userEvent.setup();
    const { onStockSold, completeSale } = renderPos();
    await user.click(screen.getByRole("button", { name: "Checkout" }));
    const pay = screen.getByRole("region", { name: "Payment" });
    const complete = within(pay).getByRole("button", { name: "Complete order" });
    expect(complete).toBeDisabled();

    await user.click(within(pay).getByRole("button", { name: "20,000" }));
    expect(await screen.findByText("Payment of 20,000 Ks added")).toBeInTheDocument();
    expect(within(pay).getByText("Paid").nextElementSibling).toHaveTextContent("20,000 Ks");
    expect(within(pay).getByText("Remaining").nextElementSibling).toHaveTextContent("12,550 Ks");

    await user.click(within(pay).getByRole("radio", { name: /KBZPay/ }));
    await user.click(within(pay).getByRole("button", { name: "Exact" }));
    expect(within(pay).getByText("Remaining").nextElementSibling).toHaveTextContent("0 Ks");
    await user.click(complete);

    expect(completeSale).toHaveBeenCalledWith(
      expect.objectContaining({ total: 32550, change: 0, payments: [{ method: "cash", amount: 20000 }, { method: "kbzpay", amount: 12550 }] }),
    );
    expect(onStockSold).toHaveBeenCalledWith(DEMO_ORDER);
    expect(await screen.findByText("Sale S-2001 completed · 32,550 Ks")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/orders");
    expect(within(order()).getByText("No items yet. Tap an item to add it.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Recent orders \(1\)/ }));
    const recent = await screen.findByRole("dialog", { name: "Recent orders" });
    expect(within(recent).getByText("Cash + KBZPay")).toBeInTheDocument();
  });

  it("number pad enters cash; overpaying cash shows change", async () => {
    const user = userEvent.setup();
    const { completeSale } = renderPos();
    await user.click(screen.getByRole("button", { name: "Checkout" }));
    const pay = screen.getByRole("region", { name: "Payment" });
    const pad = within(pay).getByRole("group", { name: "Number pad" });
    for (const k of ["4", "000", "0"]) await user.click(within(pad).getByRole("button", { name: k }));
    expect(within(pay).getByRole("textbox", { name: "Amount in Cash" })).toHaveValue("40,000");
    await user.click(within(pay).getByRole("button", { name: "Add" }));
    expect(within(pay).getByText("Change").nextElementSibling).toHaveTextContent("7,450 Ks");
    await user.click(within(pay).getByRole("button", { name: "Complete order" }));
    expect(completeSale).toHaveBeenCalledWith(expect.objectContaining({ change: 7450 }));
  });

  it("non-cash payments can't exceed what's left; loyalty needs a customer balance", async () => {
    const user = userEvent.setup();
    renderPos();
    await user.click(screen.getByRole("button", { name: "Checkout" }));
    const pay = screen.getByRole("region", { name: "Payment" });
    expect(within(pay).getByRole("radio", { name: /Loyalty/ })).toBeDisabled();
    await user.click(within(pay).getByRole("radio", { name: /Wave/ }));
    await user.type(within(pay).getByRole("textbox", { name: "Amount in Wave" }), "99999");
    await user.click(within(pay).getByRole("button", { name: "Add" }));
    expect(within(pay).getByText("Paid").nextElementSibling).toHaveTextContent("32,550 Ks");
  });

  it("/orders/checkout opens straight on the payment step", () => {
    window.history.replaceState(null, "", "/orders/checkout");
    renderPos();
    expect(screen.getByRole("region", { name: "Payment" })).toBeInTheDocument();
  });

  it("payment step has no accessibility violations", async () => {
    window.history.replaceState(null, "", "/orders/checkout");
    renderPos();
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it("has no accessibility violations", async () => {
    renderPos();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});

describe("Sidebar 'Orders' → register", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("the sidebar link points to /orders and /orders shows the register", async () => {
    render(<App />);
    expect(within(screen.getByRole("navigation", { name: "Main" })).getByRole("link", { name: "Orders" })).toHaveAttribute("href", "/orders");
  });

  it("/orders renders the POS register", async () => {
    window.history.replaceState(null, "", "/orders");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Shwe Retail · Counter 1" })).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: "Current order" }, { timeout: 3000 })).toBeInTheDocument();
  });
});
