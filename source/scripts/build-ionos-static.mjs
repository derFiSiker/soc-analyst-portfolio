/**
 * Creates a static IONOS upload directory from a Vite production build.
 * Run from the source folder after `pnpm build`:
 *   node scripts/build-ionos-static.mjs
 *
 * The source package must contain `deployment-assets/` with the files named below.
 */
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const staticBuild = path.join(root, "dist", "public");
const deploymentAssets = path.join(root, "deployment-assets");
const output = path.join(root, "ionos-static");

// Generated from docs/fallakten/*.md — a new case file needs no code change here.
const caseFileManifest = JSON.parse(
  await readFile(path.join(root, "client/src/content/caseFiles.generated.json"), "utf8"),
);

// Legacy CaseStudyPage routes live in portfolioContent.ts and are not Markdown
// case files. They keep their physical entry points for direct links.
const legacyCaseStudyIds = ["siem-implementation", "ad-lateral-movement", "brute-force", "powershell", "ransomware"];
const caseStudyIds = [...new Set([...legacyCaseStudyIds, ...caseFileManifest.map((entry) => entry.id)])];
const assetNames = [
  "marco-soc-hero.jpg",
  "project-siem.jpg",
  "marco-signal-logo.png",
];

await rm(output, { recursive: true, force: true });
await cp(staticBuild, output, { recursive: true });
await mkdir(path.join(output, "assets"), { recursive: true });
for (const assetName of assetNames) {
  await cp(path.join(deploymentAssets, assetName), path.join(output, "assets", assetName));
}

// Each case gets a physical entry point so direct links work on static hosting.
const rootIndex = (await readFile(path.join(output, "index.html"), "utf8")).replace(/\r\n?/gu, "\n");
for (const caseStudyId of caseStudyIds) {
  const caseDirectory = path.join(output, "case-studies", caseStudyId);
  await mkdir(caseDirectory, { recursive: true });
  const caseIndex = rootIndex.replace("<head>", "<head>\n    <base href=\"../../\" />");
  await writeFile(path.join(caseDirectory, "index.html"), caseIndex);
}
for (const legalPath of ["impressum", "datenschutz"]) {
  const legalDirectory = path.join(output, legalPath);
  await mkdir(legalDirectory, { recursive: true });
  const legalIndex = rootIndex.replace("<head>", "<head>\n    <base href=\"../\" />");
  await writeFile(path.join(legalDirectory, "index.html"), legalIndex);
}
await writeFile(
  path.join(output, ".htaccess"),
  [
    "Options -MultiViews",
    "DirectoryIndex index.html",
    "",
    "<IfModule mod_headers.c>",
    "  Header always set Strict-Transport-Security \"max-age=31536000; includeSubDomains\"",
    "  Header always set X-Content-Type-Options \"nosniff\"",
    "  Header always set X-Frame-Options \"DENY\"",
    "  Header always set Content-Security-Policy \"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; script-src 'self'; connect-src 'self' https://formspree.io; form-action 'self' https://formspree.io; frame-ancestors 'none'; base-uri 'self'\"",
    "  Header always set Referrer-Policy \"strict-origin-when-cross-origin\"",
    "</IfModule>",
    "",
  ].join("\n"),
);
console.log(`IONOS-ready static site created at: ${output}`);
