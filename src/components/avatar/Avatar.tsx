import type { ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "radix-ui";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const avatarVariants = cva("relative flex shrink-0 overflow-hidden rounded-full bg-muted text-foreground", {
  variants: {
    size: {
      sm: "size-6 type-caption-default",
      md: "size-8 type-caption-default",
      lg: "size-12 type-label-semibold",
    },
  },
  defaultVariants: { size: "md" },
});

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
export function Avatar({ size, src, alt, initials, className, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn(avatarVariants({ size }), className)} {...props}>
      {src ? <AvatarPrimitive.Image src={src} alt={alt} className="aspect-square size-full object-cover" /> : null}
      <AvatarPrimitive.Fallback
        aria-label={alt}
        role="img"
        className="flex size-full items-center justify-center uppercase"
        delayMs={src ? 300 : undefined}
      >
        {initials ?? alt.slice(0, 2)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
