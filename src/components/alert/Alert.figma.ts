// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=11-260
// source=src/components/alert/Alert.tsx
// component=Alert
// Variant → variant · Title → title · Description → description. The icon follows the variant.
import figma from "figma";
const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const variant = instance.getEnum("Variant", {
  Default: "default",
  Destructive: "destructive",
  Success: "success",
  Warning: "warning",
  Info: "info",
});

export default {
  example: figma.code`<Alert${variant !== "default" ? figma.code` variant="${variant}"` : ""} title="${title}" description="${description}" />`,
  imports: ['import { Alert } from "@betterone/ui"'],
  id: "alert",
  metadata: { nestable: true },
};
