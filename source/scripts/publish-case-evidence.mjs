/**
 * Publishes curated case-file evidence as sanitized, downloadable artifacts.
 *
 * Input : docs/fallakten/evidence/00-002/**\/E-*
 * Output: source/client/public/evidence/fallakten/00-002/**\/*
 *         source/client/src/content/caseEvidence.generated.json
 *
 * Sanitization: local home paths are shortened and MAC addresses are redacted.
 * The technical statement stays unchanged; the public copy is labelled as a
 * reviewed extract in the website.
 */
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceRoot = path.resolve(import.meta.dirname, "..");
const repoRoot = path.resolve(sourceRoot, "..");
const caseNumber = "00-002";
const inputRoot = path.join(repoRoot, "docs", "fallakten", "evidence", caseNumber);
const publicRoot = path.join(sourceRoot, "client", "public", "evidence", "fallakten", caseNumber);
const manifestPath = path.join(sourceRoot, "client", "src", "content", "caseEvidence.generated.json");

const titles = {
  "E-014": "ND-001 – Host Discovery (Nmap)",
  "E-015": "ND-001 – Wazuh-API-Verifikation",
  "E-016": "ND-002 – Port Discovery (Nmap)",
  "E-017": "ND-002 – Wazuh-API-Verifikation",
  "E-018": "ND-003 – Service Discovery Clients (Nmap)",
  "E-019": "ND-003 – Service Discovery DC-01 (Nmap)",
  "E-020": "ND-003 – Wazuh-API-Verifikation",
  "E-021": "Sysmon-Abdeckung 21.12.2026 (Wazuh-Archiv)",
  "E-022": "ND-004 – DNS-/AD-SRV-Abfragen (dig)",
  "E-023": "ND-004 – Wazuh-API-Verifikation",
  "E-024": "PL-001 – Verifikationsübersicht Run 20261221T100751Z",
  "E-025": "PL-001-L3 – Suricata-Default-Alerts 86601",
  "E-026": "Sysmon-Zentralabdeckung 21.12.2026 (Wazuh-Archiv)",
  "E-027": "PL-001-L3 – Regel 92110 Hit (Run 20261221T153042Z)",
  "E-028": "PL-001-L3 – False-Positive-Test 92110",
  "E-029": "PL-001-L3 – Negativtest 92110",
};

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.isFile() && /^E-\d+.*\.(nmap|json|txt)$/u.test(entry.name)) files.push(full);
  }
  return files;
}

function sanitize(text) {
  return text
    .replaceAll("/home/kali/soc-analyst-portfolio/", "~/")
    .replace(/(MAC Address:\s*)(?:[0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}/gu, "$1[redacted]");
}

function previewLines(text) {
  return text
    .split(/\r?\n/u)
    .filter((line) => line.trim().length > 0)
    .slice(0, 9)
    .map((line) => (line.length > 118 ? `${line.slice(0, 117)}…` : line));
}

await rm(publicRoot, { recursive: true, force: true });
await mkdir(publicRoot, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

const files = (await walk(inputRoot)).sort();
const manifest = [];

for (const file of files) {
  const id = path.basename(file).match(/^(E-\d+)/u)?.[1];
  if (!id) continue;
  const relative = path.relative(inputRoot, file);
  const publicFile = path.join(publicRoot, relative);
  const raw = await readFile(file, "utf8");
  const macRedacted = /MAC Address:\s*(?:[0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}/u.test(raw);
  const pathsShortened = raw.includes("/home/kali/soc-analyst-portfolio/");
  const text = sanitize(raw);
  await mkdir(path.dirname(publicFile), { recursive: true });
  await writeFile(publicFile, text, "utf8");

  manifest.push({
    id,
    title: titles[id] ?? `${id} – ${path.basename(file)}`,
    phase: relative.split(path.sep)[0],
    kind: path.extname(file).slice(1),
    file: relative.split(path.sep).join("/"),
    url: `/evidence/fallakten/${caseNumber}/${relative.split(path.sep).join("/")}`,
    bytes: Buffer.byteLength(text, "utf8"),
    preview: previewLines(text),
    macRedacted,
    pathsShortened,
  });
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`[case-evidence] ${manifest.length} Artefakt(e) veröffentlicht → ${path.relative(repoRoot, publicRoot)}`);
