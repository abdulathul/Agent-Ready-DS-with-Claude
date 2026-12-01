import { ComponentProps, ReactNode } from 'react';
/**
 * The app's main vertical navigation (Figma: Organisms/Sidebar, rows: Atoms/Nav Item).
 * 248px wide, `sidebar` fill, right border `sidebar-border`. Uses the sidebar-* tokens so it can
 * differ from the page. On small screens, render the same content inside `<Sheet side="left">`.
 *
 * @example
 * <Sidebar>
 *   <SidebarHeader>…logo + store name…</SidebarHeader>
 *   <SidebarGroup>
 *     <SidebarGroupLabel>Overview</SidebarGroupLabel>
 *     <SidebarMenu>
 *       <SidebarMenuItem><SidebarMenuButton icon={<Icon name="squares-four" />} active>Dashboard</SidebarMenuButton></SidebarMenuItem>
 *       <SidebarMenuItem><SidebarMenuButton asChild icon={<Icon name="package" />} count={3}><a href="/stock">Stock</a></SidebarMenuButton></SidebarMenuItem>
 *     </SidebarMenu>
 *   </SidebarGroup>
 * </Sidebar>
 */
export declare function Sidebar({ className, ...props }: ComponentProps<"aside">): import('react').JSX.Element;
/** Top area: brand/logo row (Figma: Brand). */
export declare function SidebarHeader({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function SidebarFooter({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function SidebarGroup({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
/** Small section heading (Figma: Group label, Caption/Default muted). */
export declare function SidebarGroupLabel({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function SidebarMenu({ className, ...props }: ComponentProps<"ul">): import('react').JSX.Element;
export declare function SidebarMenuItem(props: ComponentProps<"li">): import('react').JSX.Element;
export interface SidebarMenuButtonProps extends ComponentProps<"button"> {
    /** Leading icon. Figma `Icon`. */
    icon?: ReactNode;
    /** The current page (Figma `Active`). Sets `aria-current="page"`. */
    active?: boolean;
    /** Small number on the right, e.g. pending orders. Figma `Show count` + `Count`. */
    count?: ReactNode;
    /** Render your router's Link (`<a>`) instead of a button; icon and count are placed inside it. */
    asChild?: boolean;
}
/**
 * One navigation row (Figma: Atoms/Nav Item). Label/Medium muted; hover and active → `sidebar-accent`;
 * active label in Label/Semibold.
 */
export declare function SidebarMenuButton({ className, icon, active, count, asChild, children, ...props }: SidebarMenuButtonProps): import('react').JSX.Element;
