import type { ComponentProps } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";

/**
 * Switches between views of the same page (Figma: Molecules/Tabs, items: Atoms/Tab Item).
 * Segmented look: muted track, selected tab on a background "pill" with Shadow/sm.
 * Not for moving between pages (Sidebar nav, Breadcrumb).
 *
 * Figma → code: `Active` → `defaultValue`/`value` · Tab Item `Selected` is controlled by Tabs ·
 * `State=Disabled` → `disabled` on TabsTrigger.
 *
 * @example
 * <Tabs defaultValue="overview">
 *   <TabsList>
 *     <TabsTrigger value="overview">Overview</TabsTrigger>
 *     <TabsTrigger value="orders">Orders</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="overview">…</TabsContent>
 *   <TabsContent value="orders">…</TabsContent>
 * </Tabs>
 */
export function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-3", className)} {...props} />;
}
export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn("inline-flex w-fit items-center gap-0.5 rounded-lg bg-muted p-1", className)}
      {...props}
    />
  );
}
export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex min-h-control-sm items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1",
        "type-label-medium text-muted-foreground transition-colors cursor-pointer",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        focusRing,
        "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-icon-sm",
        className,
      )}
      {...props}
    />
  );
}
export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("outline-none", focusRing, className)} {...props} />;
}
