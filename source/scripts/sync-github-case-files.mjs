#!/usr/bin/env node
/**
 * Syncs published case files into the staging folders for the per-case GitHub
 * repositories. `docs/fallakten/` is canonical; the copies under
 * `source/github-repositories/` are upload artifacts and must not drift.
 *
 * The generated copy contains the same Markdown body without the YAML front
 * matter, prefixed with a short HTML comment that marks it as generated.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");

const COPIES = [
  {
    source: "docs/fallakten/Fallakte 00-002.md",
    target: "source/github-repositories/network-discovery-monitoring/FALLAKTE 00-002.md",
  },
];

const FRONT_MATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/u;
const GENERATED_HEADER = /^<!--\s*Generated from [^>]*?-->\s*\n?/u;

let changed = 0;

for (const { source, target } of COPIES) {
  const sourcePath = path.join(root, source);
  const targetPath = path.join(root, target);

  const raw = await readFile(sourcePath, "utf8");
  const body = raw
    .replace(FRONT_MATTER, "")
    .replace(GENERATED_HEADER, "")
    .replace(/^\s*\n/u, "");

  const header =
    `<!-- Generated from ${source}. ` +
    "Do not edit manually; run node source/scripts/sync-github-case-files.mjs. -->\n\n";
  const next = `${header}${body.endsWith("\n") ? body : `${body}\n`}`;

  let current = "";
  try {
    current = await readFile(targetPath, "utf8");
  } catch {
    // Target does not exist yet; it will be created.
  }

  if (current === next) {
    console.log(`[case-sync] unverändert: ${target}`);
    continue;
  }

  await writeFile(targetPath, next, "utf8");
  changed += 1;
  console.log(`[case-sync] aktualisiert: ${target}`);
}

console.log(`[case-sync] ${COPIES.length} Kopie(n) geprüft, ${changed} aktualisiert.`);
