/**
 * Runs after `vite build`.
 * 1. Fonts: copies every font referenced by src/styles/fonts.css into dist/fonts/, writes
 *    dist/fonts.css with relative URLs, and makes dist/styles.css start with `@import "./fonts.css";`
 *    (Vite library mode would otherwise inline fonts as base64).
 * 2. Theme for Tailwind apps: writes dist/theme.css = tokens + Tailwind @theme + text-style
 *    utilities, unprocessed, for apps that run their own Tailwind v4 (see README).
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { createRequire } from "node:module";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(resolve(root, "package.json"));
const read = (p: string) => readFileSync(resolve(root, p), "utf8");

// 1. Fonts
mkdirSync(resolve(root, "dist/fonts"), { recursive: true });
const fonts = read("src/styles/fonts.css").replace(/url\("([^"]+)"\)/g, (_m, ref: string) => {
  const file = ref.startsWith("@") ? require.resolve(ref) : resolve(root, "src/styles", ref);
  copyFileSync(file, resolve(root, "dist/fonts", basename(file)));
  return `url("./fonts/${basename(file)}")`;
});
writeFileSync(resolve(root, "dist/fonts.css"), fonts);
const stylesPath = resolve(root, "dist/styles.css");
const styles = readFileSync(stylesPath, "utf8");
if (!styles.startsWith('@import "./fonts.css";')) writeFileSync(stylesPath, `@import "./fonts.css";\n${styles}`);

// 2. Theme for apps with their own Tailwind
const theme = [
  "/* @betterone/ui/theme.css — for apps that run Tailwind v4 themselves.",
  ' * Use: @import "tailwindcss"; @import "@betterone/ui/theme.css"; @source "../node_modules/@betterone/ui/dist";',
  " * Generated from tokens/figma-variables.json. */",
  '@import "./fonts.css";',
  '@import "tw-animate-css";',
  read("src/styles/generated/tokens.css"),
  read("src/styles/generated/theme.css"),
  read("src/styles/foundation.css").replace(/@import[^\n]*\n/g, ""),
].join("\n");
writeFileSync(resolve(root, "dist/theme.css"), theme);

console.log("✓ fonts copied and linked; dist/theme.css written");
