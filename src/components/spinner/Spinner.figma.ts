// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=148-9
// source=src/components/spinner/Spinner.tsx
// component=Spinner
import figma from "figma";
const instance = figma.selectedInstance;
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });

export default {
  example: figma.code`<Spinner${size !== "md" ? figma.code` size="${size}"` : ""} />`,
  imports: ['import { Spinner } from "@betterone/ui"'],
  id: "spinner",
  metadata: { nestable: true },
};
