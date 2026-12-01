import type { ComponentProps } from "react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { overlayScrim } from "../../lib/styles";
import { Icon } from "../../icons/Icon";
import { IconButton } from "../icon-button/IconButton";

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
export function Sheet(props: ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}
export function SheetTrigger(props: ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}
export function SheetClose(props: ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

const sheetVariants = cva(
  [
    "fixed z-modal flex flex-col gap-6 border-border bg-background p-6 text-foreground shadow-xl",
    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:duration-300 data-[state=closed]:duration-200",
  ],
  {
    variants: {
      side: {
        right: "inset-y-0 right-0 h-full w-full max-w-120 border-l data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
        left: "inset-y-0 left-0 h-full w-full max-w-120 border-r data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
        bottom: "inset-x-0 bottom-0 max-h-[85vh] rounded-t-xl border-t data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
        top: "inset-x-0 top-0 max-h-[85vh] rounded-b-xl border-b data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
      },
    },
    defaultVariants: { side: "right" },
  },
);

export interface SheetContentProps extends ComponentProps<typeof SheetPrimitive.Content> {
  /** Edge it slides from. Figma shows `right`. @default "right" */
  side?: "right" | "left" | "bottom" | "top";
  /** Show the ✕ close button. @default true */
  showClose?: boolean;
}

export function SheetContent({ className, children, side = "right", showClose = true, ...props }: SheetContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay data-slot="sheet-overlay" className={overlayScrim} />
      <SheetPrimitive.Content data-slot="sheet-content" className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        {showClose ? (
          <SheetPrimitive.Close asChild>
            <IconButton variant="ghost" size="sm" icon={<Icon name="x" />} aria-label="Close" className="absolute right-4 top-4" />
          </SheetPrimitive.Close>
        ) : null}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5 pr-8", className)} {...props} />;
}
export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}
export function SheetTitle({ className, ...props }: ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn("type-heading-h4 text-foreground", className)} {...props} />;
}
export function SheetDescription({ className, ...props }: ComponentProps<typeof SheetPrimitive.Description>) {
  return <SheetPrimitive.Description data-slot="sheet-description" className={cn("type-body-small text-muted-foreground", className)} {...props} />;
}
