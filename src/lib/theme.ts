import type { SiteConfig } from "@/types/site";
import type { CSSProperties } from "react";

/**
 * Inline CSS custom properties for the active client's colours.
 * Applied once, on <html>, in the root layout — every Tailwind utility
 * that references var(--color-*) (see globals.css) picks these up.
 */
export function themeStyle(theme: SiteConfig["theme"]): CSSProperties {
  return {
    "--primary": theme.primary,
    "--accent": theme.accent,
    "--background": theme.bg,
  } as CSSProperties;
}

/** data-font attribute value used by globals.css to pick the active font pairing. */
export function fontAttr(theme: SiteConfig["theme"]): string {
  return theme.font;
}
