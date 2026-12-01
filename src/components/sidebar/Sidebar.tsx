import type { ComponentProps, ReactNode } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/utils";
import { focusRing } from "../../lib/styles";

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
export function Sidebar({ className, ...props }: ComponentProps<"aside">) {
  return (
    <aside
      data-slot="sidebar"
      className={cn("flex h-full w-62 shrink-0 flex-col gap-1 border-r border-sidebar-border bg-sidebar p-3 text-sidebar-foreground", className)}
      {...props}
    />
  );
}
/** Top area: brand/logo row (Figma: Brand). */
export function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("flex items-center gap-2 p-2", className)} {...props} />;
}
export function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("mt-auto flex flex-col gap-1 p-2", className)} {...props} />;
}
export function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sidebar-group" role="group" className={cn("flex flex-col gap-1", className)} {...props} />;
}
/** Small section heading (Figma: Group label, Caption/Default muted). */
export function SidebarGroupLabel({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sidebar-group-label" className={cn("px-2 py-1.5 type-caption-default text-muted-foreground", className)} {...props} />;
}
export function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex flex-col gap-1", className)} {...props} />;
}
export function SidebarMenuItem(props: ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" {...props} />;
}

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
export function SidebarMenuButton({ className, icon, active, count, asChild, children, ...props }: SidebarMenuButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const classes = cn(
    "flex w-full min-h-control-sm items-center gap-2 rounded-md px-2 py-1.5 text-left type-label-medium text-muted-foreground transition-colors cursor-pointer",
    "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
    "aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:type-label-semibold",
    focusRing,
    "focus-visible:outline-sidebar-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-icon-sm [&_svg]:shrink-0",
    className,
  );
  const extra = count !== undefined ? <span className="ml-auto type-caption-default">{count}</span> : null;
  if (asChild) {
    return (
      <Slot.Root data-slot="sidebar-menu-button" aria-current={active ? "page" : undefined} className={classes} {...props}>
        {icon}
        <Slot.Slottable>{children}</Slot.Slottable>
        {extra}
      </Slot.Root>
    );
  }
  return (
    <Comp data-slot="sidebar-menu-button" type="button" aria-current={active ? "page" : undefined} className={classes} {...props}>
      {icon}
      <span className="flex-1 truncate">{children}</span>
      {extra}
    </Comp>
  );
}
