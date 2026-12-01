/// <reference types="vitest/config" />
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { defineConfig } from "vite";
import pkg from "./package.json" with { type: "json" };

// Everything the library depends on stays external: apps install it once.
const external = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
].map((name) => new RegExp(`^${name}(/.*)?$`));

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      include: ["src"],
      exclude: ["src/**/*.stories.tsx", "src/**/*.test.tsx", "src/**/*.figma.ts", "src/test", "src/stories"],
    }),
  ],
  resolve: { alias: { "@": resolve(import.meta.dirname, "src") } },
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, "src/index.ts"),
        icons: resolve(import.meta.dirname, "src/icons/index.ts"),
        styles: resolve(import.meta.dirname, "src/styles/index.css"),
      },
      formats: ["es"],
    },
    cssCodeSplit: true,
    rolldownOptions: {
      external,
      output: { assetFileNames: (info) => (info.names?.[0]?.endsWith(".css") ? "styles.css" : "assets/[name][extname]") },
    },
    sourcemap: false, // dist/ is committed for GitHub installs; keep it small and diff-friendly
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "examples/**/*.test.{ts,tsx}"],
    // Examples import the package by name, like an app would.
    alias: [
      { find: /^@betterone\/ui\/icons$/, replacement: resolve(import.meta.dirname, "src/icons/index.ts") },
      { find: /^@betterone\/ui$/, replacement: resolve(import.meta.dirname, "src/index.ts") },
    ],
    css: false,
    passWithNoTests: true,
  },
});
