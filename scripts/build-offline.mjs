import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*\r?\n?/gm, "")
    .replace(/^\s*export\s+(?=(async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, "");
}

async function main() {
  const [wordlistSrc, engineSrc, appSrc] = await Promise.all([
    fs.readFile(path.join(rootDir, "src", "wordlist.js"), "utf8"),
    fs.readFile(path.join(rootDir, "src", "engine.js"), "utf8"),
    fs.readFile(path.join(rootDir, "src", "app.js"), "utf8"),
  ]);

  const bundled = [
    "// Auto-generated classic offline bundle for direct file:// usage (no server required)",
    "(function () {",
    '  "use strict";',
    "",
    "  // --- wordlist.js ---",
    stripModuleSyntax(wordlistSrc),
    "",
    "  // --- engine.js ---",
    stripModuleSyntax(engineSrc),
    "",
    "  // --- app.js ---",
    stripModuleSyntax(appSrc),
    "})();",
    "",
  ].join("\n");

  const outPath = path.join(rootDir, "app.bundle.js");
  await fs.writeFile(outPath, bundled, "utf8");
  console.log(`Built offline bundle: ${outPath}`);
}

main();
