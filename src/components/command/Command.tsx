import type { ComponentProps, ReactNode } from "react";
import { Command as CommandPrimitive } from "cmdk";
import { cn } from "../../lib/utils";
import { Icon } from "../../icons/Icon";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../dialog/Dialog";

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
export function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn("flex w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-lg", className)}
      {...props}
    />
  );
}

export interface CommandDialogProps extends ComponentProps<typeof Dialog> {
  /** Screen-reader title. @default "Command palette" */
  title?: string;
  children: ReactNode;
}

/** Command inside a modal, for ⌘K. */
export function CommandDialog({ title = "Command palette", children, ...props }: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent showClose={false} className="max-w-110 gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">Search for a command to run.</DialogDescription>
        <Command className="rounded-none border-0 shadow-none">{children}</Command>
      </DialogContent>
    </Dialog>
  );
}

/** Search row with magnifying-glass icon and bottom border. */
export function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex items-center gap-2 border-b border-border p-3">
      <Icon name="magnifying-glass" className="text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn("w-full bg-transparent type-body-small text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50", className)}
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>) {
  return <CommandPrimitive.List data-slot="command-list" className={cn("max-h-75 overflow-y-auto p-1", className)} {...props} />;
}

export function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty data-slot="command-empty" className={cn("py-6 text-center type-body-small text-muted-foreground", className)} {...props} />;
}

/** Group with a small heading (Caption/Default, muted). */
export function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "flex flex-col [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:type-caption-default [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-col [&_[cmdk-group-items]]:gap-0.5",
        className,
      )}
      {...props}
    />
  );
}

export function CommandSeparator({ className, ...props }: ComponentProps<typeof CommandPrimitive.Separator>) {
  return <CommandPrimitive.Separator data-slot="command-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

export interface CommandItemProps extends ComponentProps<typeof CommandPrimitive.Item> {
  /** Leading icon. Figma `Icon`. */
  icon?: ReactNode;
  /** Keyboard hint. Figma `Shortcut`. Display only. */
  shortcut?: ReactNode;
}

/** One result row, 40px tall; the highlighted row uses `accent` (Figma State=Selected). */
export function CommandItem({ className, icon, shortcut, children, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex h-10 cursor-default select-none items-center gap-2 rounded-sm p-2 type-body-small text-foreground outline-none",
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:size-icon-sm [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="flex-1 truncate">{children}</span>
      {shortcut ? <CommandShortcut>{shortcut}</CommandShortcut> : null}
    </CommandPrimitive.Item>
  );
}

export function CommandShortcut({ className, ...props }: ComponentProps<"span">) {
  return <span data-slot="command-shortcut" className={cn("ml-auto type-caption-regular text-muted-foreground", className)} {...props} />;
}
