import { ComponentProps, ReactNode } from 'react';
export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
    /** Meaning. Figma `Variant`. @default "default" */
    variant?: "default" | "destructive" | "success" | "warning" | "info";
    /** Bold first line. Figma `Title`. */
    title?: ReactNode;
    /** Body text. Figma `Description`. Or pass children. */
    description?: ReactNode;
    /** Replace the variant's icon, or `null` for none. */
    icon?: ReactNode | null;
}
/**
 * Inline message about a condition on the page (Figma: Molecules/Alert): info, success,
 * warning, destructive. Stays until the condition changes. Not for transient confirmations (toast).
 * Destructive and warning alerts are announced to screen readers (`role="alert"`).
 *
 * @example <Alert variant="warning" title="Low stock" description="Only 3 items left." />
 */
export declare function Alert({ variant, title, description, icon, className, children, ...props }: AlertProps): import('react').JSX.Element;
