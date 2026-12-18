/**
 * Generates client/src/content/caseFiles.generated.json from the Markdown case
 * files. Runs before every dev server and production build.
 *
 * A new case file therefore only needs:
 *   1. docs/fallakten/Fallakte NN-NNN.md with a front matter block
 *   2. an optional curated DE/EN card in portfolioContent.ts
 *
 * If a case is missing from portfolioContent.ts the build still succeeds; the
 * homepage falls back to the front matter text.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  CASE_FILE_NAME,
  fallaktenDirectory,
  manifestPath,
  parseFrontMatter,
  toManifestEntry,
} from "./case-files.mjs";

const files = (await readdir(fallaktenDirectory))
  .filter((file) => CASE_FILE_NAME.test(file))
  .sort();

if (files.length === 0) {
  throw new Error(`Keine Fallakten in ${fallaktenDirectory} gefunden.`);
}

const entries = [];
for (const file of files) {
  const source = await readFile(path.join(fallaktenDirectory, file), "utf8");
  entries.push(toManifestEntry(parseFrontMatter(source, file), file));
}

const seen = new Set();
for (const entry of entries) {
  if (seen.has(entry.id)) {
    throw new Error(`Doppelte Fallakten-ID '${entry.id}' in ${entry.file}.`);
  }
  seen.add(entry.id);
}

entries.sort((a, b) => a.number.localeCompare(b.number));

await writeFile(manifestPath, `${JSON.stringify(entries, null, 2)}\n`, "utf8");
console.log(`[case-files] ${entries.length} Fallakte(n) → ${path.relative(process.cwd(), manifestPath)}`);
