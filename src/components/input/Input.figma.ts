// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-26
// source=src/components/input/Input.tsx
// component=Input
// Figma "Atoms/Input" → <Input>. Text → placeholder (Content=Placeholder) or defaultValue (Filled).
// State=Error → aria-invalid · State=Disabled → disabled · Focus is a CSS state.
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");
const filled = instance.getEnum("Content", { Placeholder: false, Filled: true });
const state = instance.getEnum("State", { Default: "default", Focus: "default", Error: "error", Disabled: "disabled" });

export default {
  example: figma.code`<Input ${filled ? figma.code`defaultValue="${text}"` : figma.code`placeholder="${text}"`}${state === "error" ? " aria-invalid" : ""}${state === "disabled" ? " disabled" : ""} />`,
  imports: ['import { Input } from "@betterone/ui"'],
  id: "input",
  metadata: { nestable: true },
};
