/**
 * Markdown-driven case files.
 *
 * The manifest is generated from the YAML front matter of
 * `docs/fallakten/Fallakte NN-NNN.md` (see scripts/generate-case-manifest.mjs).
 * The Markdown bodies are imported at build time, so adding a case file is the
 * only step required to publish it.
 */
import manifest from "./caseFiles.generated.json";
import type { Language } from "./portfolioContent";

export type CaseFileEntry = {
  id: string;
  number: string;
  title: string;
  status: string;
  statusEn: string;
  statusKey: string;
  date: string;
  tags: string[];
  attack: string[];
  variant: string;
  stamp: string;
  repo: string | null;
  description: string;
  summary: string;
  summaryEn: string;
  file: string;
};

export const caseFiles = manifest as CaseFileEntry[];

const markdownFiles = {
  ...import.meta.glob(
    "../../../../docs/fallakten/Fallakte [0-9][0-9]-[0-9][0-9][0-9].md",
    { query: "?raw", import: "default", eager: true },
  ),
  ...import.meta.glob(
    "../../../../docs/fallakten/Fallakte [0-9][0-9]-[0-9][0-9][0-9].en.md",
    { query: "?raw", import: "default", eager: true },
  ),
} as Record<string, string>;

const markdownByFile = new Map(
  Object.entries(markdownFiles).map(([filePath, markdown]) => [filePath.split("/").pop() ?? filePath, markdown]),
);

export function isCaseFileId(value: string): boolean {
  return caseFiles.some((entry) => entry.id === value);
}

export function getCaseFile(value: string): CaseFileEntry | undefined {
  return caseFiles.find((entry) => entry.id === value);
}

export function getCaseMarkdown(entry: CaseFileEntry, language: Language): string | undefined {
  const file = language === "en" ? entry.file.replace(/\.md$/u, ".en.md") : entry.file;
  return markdownByFile.get(file);
}

/** Removes the YAML front matter so it never renders as document content. */
export function stripFrontMatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/u, "");
}
