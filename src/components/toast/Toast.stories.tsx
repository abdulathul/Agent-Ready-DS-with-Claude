import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button/Button";
import { Toaster, toast } from "./Toaster";

const meta = {
  title: "Molecules/Toast",
  component: Toaster,
  parameters: { design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-276" } },
} satisfies Meta<typeof Toaster>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Click the buttons. The Toaster lives once at the app root. */
export const Playground: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toaster />
      <Button variant="outline" onClick={() => toast.success("Order complete")}>Success</Button>
      <Button variant="outline" onClick={() => toast.error("Payment failed")}>Destructive</Button>
      <Button variant="outline" onClick={() => toast.info("Shift starts in 10 minutes", { action: { label: "Undo", onClick: () => {} } })}>Info + action</Button>
    </div>
  ),
};

/** All three variants open at once, for comparing with Figma. */
export const AllVariants: Story = {
  render: () => {
    setTimeout(() => {
      toast.success("Order complete", { id: "s", duration: Infinity });
      toast.error("Order complete", { id: "e", duration: Infinity });
      toast.info("Order complete", { id: "i", duration: Infinity, action: { label: "Undo", onClick: () => {} } });
    }, 0);
    return <Toaster position="top-center" expand visibleToasts={3} />;
  },
};
