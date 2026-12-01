import { ComponentProps } from 'react';
import { AlertDialog as AlertDialogPrimitive } from 'radix-ui';
/**
 * Confirmation that interrupts the user before an important or irreversible action
 * (Figma: Organisms/Alert Dialog). It cannot be dismissed by clicking outside.
 * Use for "Delete this product?" or "Close shift?". For forms and other tasks use Dialog.
 *
 * Figma → code: `Variant=Destructive` → `<AlertDialogAction variant="destructive">`.
 *
 * @example
 * <AlertDialog>
 *   <AlertDialogTrigger asChild><Button variant="destructive">Delete</Button></AlertDialogTrigger>
 *   <AlertDialogContent>
 *     <AlertDialogHeader>
 *       <AlertDialogTitle>Delete this product?</AlertDialogTitle>
 *       <AlertDialogDescription>This permanently removes it from your catalog.</AlertDialogDescription>
 *     </AlertDialogHeader>
 *     <AlertDialogFooter>
 *       <AlertDialogCancel>Cancel</AlertDialogCancel>
 *       <AlertDialogAction variant="destructive" onClick={remove}>Delete</AlertDialogAction>
 *     </AlertDialogFooter>
 *   </AlertDialogContent>
 * </AlertDialog>
 */
export declare function AlertDialog(props: ComponentProps<typeof AlertDialogPrimitive.Root>): import('react').JSX.Element;
export declare function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogPrimitive.Trigger>): import('react').JSX.Element;
/** The panel: 440px wide, no close button (the user must choose). */
export declare function AlertDialogContent({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Content>): import('react').JSX.Element;
export declare function AlertDialogHeader({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function AlertDialogFooter({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function AlertDialogTitle({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Title>): import('react').JSX.Element;
export declare function AlertDialogDescription({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Description>): import('react').JSX.Element;
export interface AlertDialogActionProps extends ComponentProps<typeof AlertDialogPrimitive.Action> {
    /** `destructive` for irreversible actions (Figma Variant=Destructive). @default "default" */
    variant?: "default" | "destructive";
}
/** The confirm button. Closes the dialog when clicked. */
export declare function AlertDialogAction({ className, variant, ...props }: AlertDialogActionProps): import('react').JSX.Element;
/** The cancel button (outline). Closes the dialog. */
export declare function AlertDialogCancel({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Cancel>): import('react').JSX.Element;
