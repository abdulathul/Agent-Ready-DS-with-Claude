import { ComponentProps } from 'react';
import { IconName } from './registry';
declare const sizeClass: {
    readonly xs: "size-icon-xs";
    readonly sm: "size-icon-sm";
    readonly md: "size-icon-md";
    readonly lg: "size-icon-lg";
};
export interface IconProps extends Omit<ComponentProps<"svg">, "ref" | "children"> {
    /** Icon name from the curated Gaga DS set (Figma: Atoms/Icon/<name>). */
    name: IconName;
    /** Size from the Figma icon tokens. Default `"sm"` (16px), the size used inside controls. */
    size?: keyof typeof sizeClass;
    /**
     * Accessible name. Leave empty for decorative icons next to text (they are hidden from
     * screen readers). Give a label when the icon is the only content.
     */
    label?: string;
}
/**
 * A Phosphor Regular icon from the curated Gaga DS set. Color follows the text color
 * (`currentColor`), so set it with text utilities such as `text-muted-foreground`.
 *
 * @example <Icon name="plus" />
 * @example <Icon name="trash" size="md" className="text-destructive" label="Delete" />
 */
export declare function Icon({ name, size, label, className, ...props }: IconProps): import('react').JSX.Element;
export {};
