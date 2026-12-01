import { ComponentProps, ReactNode } from 'react';
import { DropdownMenu as MenuPrimitive } from 'radix-ui';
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
export declare function DropdownMenu(props: ComponentProps<typeof MenuPrimitive.Root>): import('react').JSX.Element;
export declare function DropdownMenuTrigger(props: ComponentProps<typeof MenuPrimitive.Trigger>): import('react').JSX.Element;
export declare function DropdownMenuGroup(props: ComponentProps<typeof MenuPrimitive.Group>): import('react').JSX.Element;
/** The panel: popover fill, border, radius lg, Shadow/md, 4px padding. */
export declare function DropdownMenuContent({ className, sideOffset, ...props }: ComponentProps<typeof MenuPrimitive.Content>): import('react').JSX.Element;
export interface DropdownMenuItemProps extends ComponentProps<typeof MenuPrimitive.Item> {
    /** Figma `Variant`. `destructive` for delete/void actions. @default "default" */
    variant?: "default" | "destructive";
    /** Leading icon. Figma `Icon`. Use `<Icon name="…" />`. */
    icon?: ReactNode;
    /** Keyboard hint on the right. Figma `Show shortcut` + `Shortcut`. Display only. */
    shortcut?: ReactNode;
}
/** One action row (Figma: Atoms/Menu Item). Hover/keyboard highlight uses `accent`. */
export declare function DropdownMenuItem({ className, variant, icon, shortcut, children, ...props }: DropdownMenuItemProps): import('react').JSX.Element;
export declare function DropdownMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof MenuPrimitive.CheckboxItem>): import('react').JSX.Element;
/** Small heading above a group (Caption/Default, muted). */
export declare function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof MenuPrimitive.Label>): import('react').JSX.Element;
/** Thin divider between groups (Figma: Atoms/Separator). */
export declare function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof MenuPrimitive.Separator>): import('react').JSX.Element;
export declare function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">): import('react').JSX.Element;
