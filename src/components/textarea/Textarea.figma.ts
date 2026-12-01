// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-76
// source=src/components/textarea/Textarea.tsx
// component=Textarea
// Figma "Atoms/Textarea" → <Textarea>. Same mapping as Input.
import figma from "figma";
const instance = figma.selectedInstance;

const text = instance.getString("Text");
const filled = instance.getEnum("Content", { Placeholder: false, Filled: true });
const state = instance.getEnum("State", { Default: "default", Focus: "default", Error: "error", Disabled: "disabled" });

export default {
  example: figma.code`<Textarea ${filled ? figma.code`defaultValue="${text}"` : figma.code`placeholder="${text}"`}${state === "error" ? " aria-invalid" : ""}${state === "disabled" ? " disabled" : ""} />`,
  imports: ['import { Textarea } from "@betterone/ui"'],
  id: "textarea",
  metadata: { nestable: true },
};
