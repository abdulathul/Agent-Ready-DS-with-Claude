// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=13-8
// source=src/components/avatar/Avatar.tsx
// component=Avatar
import figma from "figma";
const instance = figma.selectedInstance;
const initials = instance.getString("Initials");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });

export default {
  example: figma.code`<Avatar alt="Person's name" initials="${initials}"${size !== "md" ? figma.code` size="${size}"` : ""} />`,
  imports: ['import { Avatar } from "@betterone/ui"'],
  id: "avatar",
  metadata: { nestable: true },
};
