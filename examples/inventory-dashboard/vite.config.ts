import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const repo = resolve(import.meta.dirname, "../..");

/**
 * Inventory dashboard example (Figma: Inventory / Dashboard, node 29:3363).
 * It imports `@betterone/ui` exactly like an app would; here the import points at the library's
 * source so changes to components show up live. In a real app, drop the aliases and install the package.
 */
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@betterone\/ui\/icons$/, replacement: resolve(repo, "src/icons/index.ts") },
      { find: /^@betterone\/ui$/, replacement: resolve(repo, "src/index.ts") },
    ],
  },
  server: { port: 5180 },
  build: { outDir: resolve(import.meta.dirname, "dist"), emptyOutDir: true },
});
