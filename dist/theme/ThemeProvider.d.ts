import { ReactNode } from 'react';
export type Theme = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";
interface ThemeContextValue {
    /** The theme the user picked ("system" follows the device). */
    theme: Theme;
    /** The theme actually shown right now. */
    resolvedTheme: ResolvedTheme;
    setTheme: (theme: Theme) => void;
}
export interface ThemeProviderProps {
    children: ReactNode;
    /** Theme used before the user picks one. Gaga DS default: `"dark"`. */
    defaultTheme?: Theme;
    /** localStorage key that remembers the user's pick. Pass `null` to not remember. */
    storageKey?: string | null;
}
/**
 * Applies the Gaga DS theme by setting `data-theme` on `<html>`.
 * Wrap the app once. Dark is the default; light and "system" are opt-in.
 */
export declare function ThemeProvider({ children, defaultTheme, storageKey }: ThemeProviderProps): import('react').JSX.Element;
/** Like `useTheme`, but returns `null` outside a ThemeProvider (for components that adapt if present). */
export declare function useOptionalTheme(): ThemeContextValue | null;
/** Read or change the current theme. Must be used inside `ThemeProvider`. */
export declare function useTheme(): ThemeContextValue;
export {};
