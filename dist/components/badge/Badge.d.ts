import { ComponentProps, ReactNode } from 'react';
export declare const badgeVariants: (props?: ({
    variant?: "default" | "secondary" | "outline" | "destructive" | "info" | "warning" | "success" | null | undefined;
} & import('class-variance-authority/types').ClassProp) | undefined) => string;
export interface BadgeProps extends ComponentProps<"span"> {
    /**
     * Meaning of the status. Figma `Variant`.
     * Status variants (destructive, success, warning, info) use soft tinted backgrounds.
     * @default "default"
     */
    variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning" | "info";
    /** Small icon before the label. Figma `Show icon`. Use `<Icon name="…" />`. */
    icon?: ReactNode;
    /** Render the child element (e.g. a link) with the badge look. */
    asChild?: boolean;
}
/**
 * Short status label: "Paid", "Low stock", "New" (Figma: Atoms/Badge).
 * Not clickable by default; not for filters (Chip) or counts in navigation (Nav Item count).
 *
 * Figma → props: `Variant` → `variant` · `Label` → children · `Show icon` → `icon`.
 *
 * @example <Badge variant="success" icon={<Icon name="check-circle" />}>Paid</Badge>
 */
export declare function Badge({ className, variant, icon, asChild, children, ...props }: BadgeProps): import('react').JSX.Element;
