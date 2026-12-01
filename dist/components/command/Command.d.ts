import { ComponentProps, ReactNode } from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { Dialog } from '../dialog/Dialog';
/**
 * Searchable list of commands — the ⌘K palette (Figma: Organisms/Command, rows: Molecules/Command Item).
 * Use for power-user navigation and actions. Use inline, or `CommandDialog` for a ⌘K overlay.
 *
 * @example
 * <CommandDialog open={open} onOpenChange={setOpen}>
 *   <CommandInput placeholder="Type a command or search…" />
 *   <CommandList>
 *     <CommandEmpty>No results.</CommandEmpty>
 *     <CommandGroup heading="Suggestions">
 *       <CommandItem icon={<Icon name="squares-four" />} shortcut="⌘D" onSelect={goDashboard}>Go to Dashboard</CommandItem>
 *     </CommandGroup>
 *   </CommandList>
 * </CommandDialog>
 */
export declare function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>): import('react').JSX.Element;
export interface CommandDialogProps extends ComponentProps<typeof Dialog> {
    /** Screen-reader title. @default "Command palette" */
    title?: string;
    children: ReactNode;
}
/** Command inside a modal, for ⌘K. */
export declare function CommandDialog({ title, children, ...props }: CommandDialogProps): import('react').JSX.Element;
/** Search row with magnifying-glass icon and bottom border. */
export declare function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>): import('react').JSX.Element;
export declare function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>): import('react').JSX.Element;
export declare function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>): import('react').JSX.Element;
/** Group with a small heading (Caption/Default, muted). */
export declare function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>): import('react').JSX.Element;
export declare function CommandSeparator({ className, ...props }: ComponentProps<typeof CommandPrimitive.Separator>): import('react').JSX.Element;
export interface CommandItemProps extends ComponentProps<typeof CommandPrimitive.Item> {
    /** Leading icon. Figma `Icon`. */
    icon?: ReactNode;
    /** Keyboard hint. Figma `Shortcut`. Display only. */
    shortcut?: ReactNode;
}
/** One result row, 40px tall; the highlighted row uses `accent` (Figma State=Selected). */
export declare function CommandItem({ className, icon, shortcut, children, ...props }: CommandItemProps): import('react').JSX.Element;
export declare function CommandShortcut({ className, ...props }: ComponentProps<"span">): import('react').JSX.Element;
