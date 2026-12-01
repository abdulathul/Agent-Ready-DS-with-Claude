// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-59
// source=src/components/select/Select.tsx
// component=Select
// Figma "Atoms/Select" (the closed trigger) → the Select composite.
// Text → SelectValue placeholder (Content=Placeholder) or the chosen item (Filled).
// State=Error → aria-invalid on SelectTrigger · State=Disabled → disabled on Select.
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");
const filled = instance.getEnum("Content", { Placeholder: false, Filled: true });
const state = instance.getEnum("State", { Default: "default", Focus: "default", Error: "error", Disabled: "disabled" });
const value = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "option";

export default {
  example: figma.code`<Select${filled ? figma.code` defaultValue="${value}"` : ""}${state === "disabled" ? " disabled" : ""}>
  <SelectTrigger aria-label="Describe the choice"${state === "error" ? " aria-invalid" : ""}>
    <SelectValue placeholder="${filled ? "Select an option" : text}" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="${value}">${filled ? text : "Option"}</SelectItem>
  </SelectContent>
</Select>`,
  imports: ['import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@betterone/ui"'],
  id: "select",
  metadata: { nestable: true },
};
