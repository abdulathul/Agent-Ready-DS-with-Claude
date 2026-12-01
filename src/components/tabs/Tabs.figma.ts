// url=https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=10-36
// source=src/components/tabs/Tabs.tsx
// component=Tabs
// Active → defaultValue (the value of that tab). Each Tab Item renders via its own template.
import figma from "figma";
const instance = figma.selectedInstance;
const active = instance.getEnum("Active", { "1": 0, "2": 1, "3": 2 });
const tabs = instance.findConnectedInstances((n) => n.codeConnectId() === "tab-item");
const t0 = tabs[0] ? tabs[0].executeTemplate() : undefined;
const t1 = tabs[1] ? tabs[1].executeTemplate() : undefined;
const t2 = tabs[2] ? tabs[2].executeTemplate() : undefined;
const chosen = [t0, t1, t2][active ?? 0];
const value = String(chosen?.metadata?.props?.value ?? "tab-1");

export default {
  example: figma.code`<Tabs defaultValue="${value}">
  <TabsList>
    ${t0 ? t0.example : ""}
    ${t1 ? t1.example : ""}
    ${t2 ? t2.example : ""}
  </TabsList>
  <TabsContent value="${value}">{/* panel */}</TabsContent>
</Tabs>`,
  imports: ['import { Tabs, TabsContent, TabsList } from "@betterone/ui"'],
  id: "tabs",
  metadata: { nestable: true },
};
