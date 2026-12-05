#!/usr/bin/env node
/**
 * Builds the local packages another package depends on, so that `npm ci && npm test`
 * works in a clean clone without manual steps.
 *
 *   node ../scripts/build-deps.mjs core          (from agent/)
 *   node ../scripts/build-deps.mjs core agent    (from web/)
 *
 * A package is skipped when its dist/index.js already exists.
 */
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

for (const name of process.argv.slice(2)) {
  const dir = join(root, name);
  if (!existsSync(join(dir, "package.json"))) {
    throw new Error(`Unknown package: ${name}`);
  }
  if (existsSync(join(dir, "dist", "index.js"))) continue;
  console.log(`Building ${name} (needed by this package)...`);
  if (!existsSync(join(dir, "node_modules"))) {
    execSync("npm ci --include=dev --include=peer", { cwd: dir, stdio: "inherit" });
  }
  execSync("npm run build", { cwd: dir, stdio: "inherit" });
}
