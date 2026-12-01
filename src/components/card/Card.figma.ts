// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-161
// source=src/components/card/Card.tsx
// component=Card
// Title → CardTitle · Description → CardDescription · Show footer → CardFooter with the two buttons.
import figma from "figma";
const instance = figma.selectedInstance;
const title = instance.getString("Title");
const description = instance.getString("Description");
const showFooter = instance.getBoolean("Show footer");
const secondary = instance.findInstance("Secondary action");
const primary = instance.findInstance("Primary action");
const s = secondary && secondary.type === "INSTANCE" ? secondary.executeTemplate().example : undefined;
const p = primary && primary.type === "INSTANCE" ? primary.executeTemplate().example : undefined;

export default {
  example: figma.code`<Card>
  <CardHeader>
    <CardTitle>${title}</CardTitle>
    <CardDescription>${description}</CardDescription>
  </CardHeader>
  <CardContent>{/* content */}</CardContent>${showFooter ? figma.code`
  <CardFooter>
    ${s}
    ${p}
  </CardFooter>` : ""}
</Card>`,
  imports: ['import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@betterone/ui"'],
  id: "card",
  metadata: { nestable: true },
};
