import type { ComponentProps } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { cn } from "../../lib/utils";
import { modalPanel, overlayScrim } from "../../lib/styles";
import { Icon } from "../../icons/Icon";
import { IconButton } from "../icon-button/IconButton";

/**
 * Modal window that blocks the page for a focused task or decision (Figma: Organisms/Dialog).
 * Not for confirming destructive actions (AlertDialog) or side panels (Sheet).
 *
 * Figma → code: `Title` → DialogTitle · `Description` → DialogDescription ·
 * `Variant=Destructive` → the confirm Button uses `variant="destructive"`.
 * Every Dialog needs a DialogTitle (screen readers announce it).
 *
 * @example
 * <Dialog>
 *   <DialogTrigger asChild><Button>Close shift</Button></DialogTrigger>
 *   <DialogContent>
 *     <DialogHeader>
 *       <DialogTitle>Close shift</DialogTitle>
 *       <DialogDescription>Count the cash in the drawer before closing.</DialogDescription>
 *     </DialogHeader>
 *     …content…
 *     <DialogFooter>
 *       <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
 *       <Button>Close shift</Button>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 */
export function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}
export function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}
export function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export interface DialogContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
  /** Show the ✕ close button in the corner (Figma: Close). @default true */
  showClose?: boolean;
}

/** The modal panel: 480px wide, overlay behind it. */
export function DialogContent({ className, children, showClose = true, ...props }: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay data-slot="dialog-overlay" className={overlayScrim} />
      <DialogPrimitive.Content data-slot="dialog-content" className={cn(modalPanel, "max-w-120", className)} {...props}>
        {children}
        {showClose ? (
          <DialogPrimitive.Close asChild>
            <IconButton variant="ghost" size="sm" icon={<Icon name="x" />} aria-label="Close" className="absolute right-4 top-4" />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5 pr-8", className)} {...props} />;
}
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}
export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title data-slot="dialog-title" className={cn("type-heading-h4 text-foreground", className)} {...props} />;
}
export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description data-slot="dialog-description" className={cn("type-body-small text-muted-foreground", className)} {...props} />;
}
