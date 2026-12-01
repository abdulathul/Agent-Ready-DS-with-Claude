// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-276
// source=src/components/toast/Toaster.tsx
// component=toast
// Figma "Molecules/Toast" → a toast() call (render <Toaster /> once at the app root).
// Variant=Success → toast.success · Destructive → toast.error · Info → toast.info
// Message → first argument · Show action + Action label → { action: { label, onClick } }
import figma from "figma";
const instance = figma.selectedInstance;

const message = instance.getString("Message");
const fn = instance.getEnum("Variant", { Success: "success", Destructive: "error", Info: "info" });
const showAction = instance.getBoolean("Show action");
const actionLabel = instance.getString("Action label");

export default {
  example: figma.code`toast.${fn}("${message}"${showAction ? figma.code`, { action: { label: "${actionLabel}", onClick: () => {} } }` : ""});`,
  imports: ['import { toast } from "@betterone/ui"'],
  id: "toast",
  metadata: { nestable: false },
};
