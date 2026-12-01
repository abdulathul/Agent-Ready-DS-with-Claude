import type { ComponentProps, ReactNode } from "react";
import { DropdownMenu as MenuPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { floatingAnimation, menuItem, popoverPanel } from "../../lib/styles";
import { Icon } from "../../icons/Icon";

/**
 * List of actions opened from a button (Figma: Molecules/Dropdown Menu, rows are Atoms/Menu Item).
 * Use for "More" menus and row actions. Not for choosing a form value (Select).
 *
 * @example
 * <DropdownMenu>
 *   <DropdownMenuTrigger asChild><IconButton variant="ghost" icon={<Icon name="dots-three" />} aria-label="Order actions" /></DropdownMenuTrigger>
 *   <DropdownMenuContent align="end">
 *     <DropdownMenuLabel>Order actions</DropdownMenuLabel>
 *     <DropdownMenuItem icon={<Icon name="printer" />} shortcut="⌘P">Print receipt</DropdownMenuItem>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem variant="destructive" icon={<Icon name="trash" />}>Void order</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 */
export function DropdownMenu(props: ComponentProps<typeof MenuPrimitive.Root>) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}
export function DropdownMenuTrigger(props: ComponentProps<typeof MenuPrimitive.Trigger>) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}
export function DropdownMenuGroup(props: ComponentProps<typeof MenuPrimitive.Group>) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

/** The panel: popover fill, border, radius lg, Shadow/md, 4px padding. */
export function DropdownMenuContent({ className, sideOffset = 4, ...props }: ComponentProps<typeof MenuPrimitive.Content>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(popoverPanel, "flex min-w-59 flex-col gap-0.5", floatingAnimation, className)}
        {...props}
      />
    </MenuPrimitive.Portal>
  );
}

export interface DropdownMenuItemProps extends ComponentProps<typeof MenuPrimitive.Item> {
  /** Figma `Variant`. `destructive` for delete/void actions. @default "default" */
  variant?: "default" | "destructive";
  /** Leading icon. Figma `Icon`. Use `<Icon name="…" />`. */
  icon?: ReactNode;
  /** Keyboard hint on the right. Figma `Show shortcut` + `Shortcut`. Display only. */
  shortcut?: ReactNode;
}

/** One action row (Figma: Atoms/Menu Item). Hover/keyboard highlight uses `accent`. */
export function DropdownMenuItem({ className, variant = "default", icon, shortcut, children, ...props }: DropdownMenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      className={cn(
        menuItem,
        variant === "destructive" && "text-destructive data-[highlighted]:bg-destructive-muted data-[highlighted]:text-destructive",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="flex-1">{children}</span>
      {shortcut ? <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut> : null}
    </MenuPrimitive.Item>
  );
}

export function DropdownMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
  return (
    <MenuPrimitive.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn(menuItem, "pl-8", className)} {...props}>
      <MenuPrimitive.ItemIndicator className="absolute left-2 grid place-items-center">
        <Icon name="check" />
      </MenuPrimitive.ItemIndicator>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

/** Small heading above a group (Caption/Default, muted). */
export function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof MenuPrimitive.Label>) {
  return <MenuPrimitive.Label data-slot="dropdown-menu-label" className={cn("px-2 py-1.5 type-caption-default text-muted-foreground", className)} {...props} />;
}
/** Thin divider between groups (Figma: Atoms/Separator). */
export function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof MenuPrimitive.Separator>) {
  return <MenuPrimitive.Separator data-slot="dropdown-menu-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
export function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="dropdown-menu-shortcut" className={cn("ml-auto type-caption-regular text-muted-foreground", className)} {...props} />;
}
