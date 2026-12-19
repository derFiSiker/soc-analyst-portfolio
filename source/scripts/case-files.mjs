/**
 * Case-file discovery for the portfolio build.
 *
 * Every published case file lives in `docs/fallakten/Fallakte NN-NNN.md` and
 * carries a YAML front matter block. This module is the single source of truth
 * for the generated manifest, the Vite build and the static IONOS export, so a
 * new case only requires a new Markdown file.
 */
import path from "node:path";

/** Matches only the published case files, not notes or the old LAB-00 document. */
export const CASE_FILE_NAME = /^Fallakte (\d{2})-(\d{3})\.md$/u;

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/u;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
const REQUIRED_FIELDS = ["id", "number", "title", "status", "date"];

export const fallaktenDirectory = path.resolve(import.meta.dirname, "../../docs/fallakten");
export const manifestPath = path.resolve(import.meta.dirname, "../client/src/content/caseFiles.generated.json");

function fail(file, message) {
  throw new Error(`Datei '${file}': ${message}`);
}

function scalar(raw) {
  const value = raw.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function inlineList(raw) {
  const inner = raw.trim().replace(/^\[/u, "").replace(/\]$/u, "").trim();
  if (!inner) return [];
  return inner.split(",").map(scalar).filter(Boolean);
}

/**
 * Parses the small YAML subset used by the case files:
 * `key: value`, `key: [a, b]` and `key:` followed by `- item` lines.
 */
export function parseFrontMatter(source, file) {
  const match = source.match(FRONT_MATTER);
  if (!match) {
    fail(file, "YAML-Front-Matter fehlt. Die Datei muss mit '---' beginnen.");
  }

  const data = {};
  let listKey = null;

  for (const line of match[1].split(/\r?\n/u)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const listItem = line.match(/^\s+-\s+(.*)$/u);
    if (listItem) {
      if (!listKey) fail(file, `Listenwert ohne Schlüssel: '${trimmed}'`);
      data[listKey].push(scalar(listItem[1]));
      continue;
    }

    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/u);
    if (!pair) fail(file, `Nicht lesbare Front-Matter-Zeile: '${trimmed}'`);

    const [, key, raw] = pair;
    if (raw.trim() === "") {
      data[key] = [];
      listKey = key;
      continue;
    }

    listKey = null;
    data[key] = raw.trim().startsWith("[") ? inlineList(raw) : scalar(raw);
  }

  return data;
}

function asString(value) {
  return typeof value === "string" ? value : "";
}

function asList(value) {
  return Array.isArray(value) ? value.map(asString).filter(Boolean) : [];
}

/** Normalises raw front matter into the manifest shape used by the site. */
export function toManifestEntry(frontMatter, file) {
  for (const field of REQUIRED_FIELDS) {
    if (!asString(frontMatter[field])) fail(file, `Pflichtfeld '${field}' fehlt oder ist leer.`);
  }

  const id = asString(frontMatter.id);
  if (!ID_PATTERN.test(id)) {
    fail(file, `'id' muss kleingeschrieben und mit Bindestrichen geschrieben sein (aktuell: '${id}').`);
  }

  const number = asString(frontMatter.number);
  const fileNumber = file.match(CASE_FILE_NAME)?.[1];
  const expectedNumber = `${fileNumber}-${file.match(CASE_FILE_NAME)?.[2]}`;
  if (number !== expectedNumber) {
    fail(file, `'number' (${number}) passt nicht zum Dateinamen (${expectedNumber}).`);
  }

  return {
    id,
    number,
    title: asString(frontMatter.title),
    status: asString(frontMatter.status),
    statusEn: asString(frontMatter.statusEn),
    statusKey: asString(frontMatter.statusKey) || "in-arbeit",
    date: asString(frontMatter.date),
    tags: asList(frontMatter.tags),
    attack: asList(frontMatter.attack),
    // Matches the CSS variants in caseFilePage.css: foundation | network
    variant: asString(frontMatter.variant) || "foundation",
    stamp: asString(frontMatter.stamp),
    repo: asString(frontMatter.repo) || null,
    description: asString(frontMatter.description),
    summary: asString(frontMatter.summary),
    summaryEn: asString(frontMatter.summaryEn),
    file,
  };
}
