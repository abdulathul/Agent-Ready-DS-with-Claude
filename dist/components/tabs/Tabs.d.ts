import { ComponentProps } from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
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
export declare function Tabs({ className, ...props }: ComponentProps<typeof TabsPrimitive.Root>): import('react').JSX.Element;
export declare function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>): import('react').JSX.Element;
export declare function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>): import('react').JSX.Element;
export declare function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>): import('react').JSX.Element;
