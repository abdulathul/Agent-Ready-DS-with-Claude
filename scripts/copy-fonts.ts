/**
 * After `vite build`: ship fonts as real files instead of base64 inside styles.css.
 * - copies every font referenced by src/styles/fonts.css into dist/fonts/
 * - writes dist/fonts.css with relative URLs
 * - makes dist/styles.css start with `@import "./fonts.css";`
 * Apps keep importing one file: "@betterone/ui/styles.css".
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { createRequire } from "node:module";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(resolve(root, "package.json"));
const src = readFileSync(resolve(root, "src/styles/fonts.css"), "utf8");
mkdirSync(resolve(root, "dist/fonts"), { recursive: true });

const out = src.replace(/url\("([^"]+)"\)/g, (_m, ref: string) => {
  const file = ref.startsWith("@") ? require.resolve(ref) : resolve(root, "src/styles", ref);
  copyFileSync(file, resolve(root, "dist/fonts", basename(file)));
  return `url("./fonts/${basename(file)}")`;
});
writeFileSync(resolve(root, "dist/fonts.css"), out);

const stylesPath = resolve(root, "dist/styles.css");
const styles = readFileSync(stylesPath, "utf8");
if (!styles.startsWith('@import "./fonts.css";')) writeFileSync(stylesPath, `@import "./fonts.css";\n${styles}`);
console.log("✓ fonts copied to dist/fonts and linked from styles.css");
