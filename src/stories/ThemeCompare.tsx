import type { ReactNode } from "react";

/**
 * Storybook helper: renders the same content in light and dark side by side, with color
 * transitions off so screenshots are exact. Used by every component's `LightAndDark` story.
 */
export function ThemeCompare({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap [&_*]:transition-none">
      {(["light", "dark"] as const).map((theme) => (
        <div key={theme} data-theme={theme} className="bg-background p-6 text-foreground">
          {children}
        </div>
      ))}
    </div>
  );
}

/** A labelled row of examples, for matrices. */
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-28 shrink-0 type-caption-regular text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}
