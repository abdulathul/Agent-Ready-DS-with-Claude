import { ComponentProps } from 'react';
import { Avatar as AvatarPrimitive } from 'radix-ui';
export interface AvatarProps extends Omit<ComponentProps<typeof AvatarPrimitive.Root>, "children"> {
    /** Figma `Size`: sm 24px, md 32px, lg 48px. @default "md" */
    size?: "sm" | "md" | "lg";
    /** Picture URL. If it fails or is missing, the initials show. */
    src?: string;
    /** Who this is, for screen readers (e.g. the person's name). */
    alt: string;
    /** Fallback text, 1–2 letters. Figma `Initials`. */
    initials?: string;
}
/**
 * A person's picture or initials (Figma: Atoms/Avatar). Use in user menus, comments, staff lists.
 *
 * @example <Avatar alt="Su Myat" initials="SM" src={user.photo} size="lg" />
 */
export declare function Avatar({ size, src, alt, initials, className, ...props }: AvatarProps): import('react').JSX.Element;
