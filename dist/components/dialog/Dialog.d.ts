import { ComponentProps } from 'react';
import { Dialog as DialogPrimitive } from 'radix-ui';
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
export declare function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>): import('react').JSX.Element;
export declare function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>): import('react').JSX.Element;
export declare function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>): import('react').JSX.Element;
export interface DialogContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
    /** Show the ✕ close button in the corner (Figma: Close). @default true */
    showClose?: boolean;
}
/** The modal panel: 480px wide, overlay behind it. */
export declare function DialogContent({ className, children, showClose, ...props }: DialogContentProps): import('react').JSX.Element;
export declare function DialogHeader({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function DialogFooter({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>): import('react').JSX.Element;
export declare function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>): import('react').JSX.Element;
