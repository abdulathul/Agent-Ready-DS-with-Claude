import { ReactNode } from 'react';
import { SwitchProps } from './Switch';
export interface SwitchFieldProps extends Omit<SwitchProps, "children" | "title"> {
    /** Setting name. Figma: `Title`. */
    title: ReactNode;
    /** Extra detail under the title. Figma: `Description`. */
    description?: ReactNode;
}
/**
 * Switch with title and description, for settings rows (Figma: Molecules/Switch Field).
 * The whole row is labelled for screen readers.
 *
 * @example <SwitchField title="Redeem loyalty points" description="120 points available" />
 */
export declare function SwitchField({ title, description, className, id, ...props }: SwitchFieldProps): import('react').JSX.Element;
