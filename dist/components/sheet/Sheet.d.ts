import { ComponentProps } from 'react';
import { Dialog as SheetPrimitive } from 'radix-ui';
/**
 * Panel that slides in from an edge for secondary tasks while keeping context
 * (Figma: Organisms/Sheet), e.g. "Edit item". Not for short decisions (Dialog / AlertDialog).
 *
 * Figma → code: `Title` → SheetTitle. Body is free content (usually Fields); footer holds actions.
 *
 * @example
 * <Sheet>
 *   <SheetTrigger asChild><Button variant="outline">Edit</Button></SheetTrigger>
 *   <SheetContent>
 *     <SheetHeader><SheetTitle>Edit item</SheetTitle><SheetDescription>Make changes to the item.</SheetDescription></SheetHeader>
 *     <div className="flex flex-1 flex-col gap-4">…Fields…</div>
 *     <SheetFooter><SheetClose asChild><Button variant="outline">Cancel</Button></SheetClose><Button>Save changes</Button></SheetFooter>
 *   </SheetContent>
 * </Sheet>
 */
export declare function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>): import('react').JSX.Element;
export declare function SheetTrigger(props: ComponentProps<typeof SheetPrimitive.Trigger>): import('react').JSX.Element;
export declare function SheetClose(props: ComponentProps<typeof SheetPrimitive.Close>): import('react').JSX.Element;
export interface SheetContentProps extends ComponentProps<typeof SheetPrimitive.Content> {
    /** Edge it slides from. Figma shows `right`. @default "right" */
    side?: "right" | "left" | "bottom" | "top";
    /** Show the ✕ close button. @default true */
    showClose?: boolean;
}
export declare function SheetContent({ className, children, side, showClose, ...props }: SheetContentProps): import('react').JSX.Element;
export declare function SheetHeader({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function SheetFooter({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>): import('react').JSX.Element;
export declare function SheetDescription({ className, ...props }: ComponentProps<typeof SheetPrimitive.Description>): import('react').JSX.Element;
