/**
 * AGENTS.md is the same guide as CLAUDE.md, for agents other than Claude (Codex, Cursor, Copilot…).
 *   pnpm docs:agents        → regenerate AGENTS.md from CLAUDE.md
 *   pnpm docs:agents:check  → fail if they differ (CI)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = readFileSync(resolve(root, "CLAUDE.md"), "utf8");
const out = `<!-- GENERATED from CLAUDE.md by scripts/sync-agent-docs.ts — edit CLAUDE.md, then run pnpm docs:agents. -->\n${source}`;
const target = resolve(root, "AGENTS.md");

if (process.argv.includes("--check")) {
  let current = "";
  try { current = readFileSync(target, "utf8"); } catch { /* missing */ }
  if (current !== out) { console.error("✗ AGENTS.md is out of date. Run: pnpm docs:agents"); process.exit(1); }
  console.log("✓ AGENTS.md matches CLAUDE.md");
} else {
  writeFileSync(target, out);
  console.log("✓ wrote AGENTS.md");
}
