// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=13-24
// source=src/components/progress/Progress.tsx
// component=Progress
// Figma Value (25/60/100) is a preview; pass the real percentage.
import figma from "figma";
const instance = figma.selectedInstance;
const value = instance.getEnum("Value", { "25": "25", "60": "60", "100": "100" });

export default {
  example: figma.code`<Progress value={${value}} aria-label="Describe the task" />`,
  imports: ['import { Progress } from "@betterone/ui"'],
  id: "progress",
  metadata: { nestable: true },
};
