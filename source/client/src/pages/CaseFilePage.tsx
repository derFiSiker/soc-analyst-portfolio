import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Camera, FileText, Github, Package } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import { caseRepositorySlugs, repositoryUrl } from "@/config/siteConfig";
import lab00Markdown from "../../../../docs/fallakten/Fallakte 00-001.md?raw";
import networkDiscoveryMarkdown from "../../../../docs/fallakten/Fallakte 00-002.md?raw";
import "./caseFilePage.css";
import SceneMount from "@/scene/SceneMount";

const caseFiles = {
  "lab-00-foundation": {
    markdown: lab00Markdown,
    number: "00-001",
    title: "Fallakte LAB-00",
    englishTitle: "LAB-00 Case File",
  },
  "network-discovery": {
    markdown: networkDiscoveryMarkdown,
    number: "00-002",
    title: "Network Discovery & Detection",
    englishTitle: "Network Discovery & Detection",
  },
} as const;

type CaseFileId = keyof typeof caseFiles;

function isCaseFileId(value: string): value is CaseFileId {
  return value in caseFiles;
}

function isRepositoryCase(value: string): value is keyof typeof caseRepositorySlugs {
  return value in caseRepositorySlugs;
}

function headingId(value: string) {
  return value.toLocaleLowerCase("de-DE").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (node && typeof node === "object" && "props" in node) return nodeText((node as { props?: { children?: ReactNode } }).props?.children);
  return "";
}

type EvidenceRow = { id: string; title: string; source: string; statement: string };

function parseEvidenceRegister(markdown: string): EvidenceRow[] {
  const section = markdown.split(/^## 6\. Evidenzregister/m)[1] ?? "";
  return Array.from(section.matchAll(/^\|\s*\*\*(E-\d+)\*\*\s*\|([^|]*)\|([^|]*)\|([^|]*)\|/gm), (match) => ({
    id: match[1],
    title: match[2].replace(/[*`]/g, "").trim(),
    source: match[3].replace(/[*`]/g, "").trim(),
    statement: match[4].replace(/[*`]/g, "").trim(),
  }));
}

function evidenceIcon(item: EvidenceRow) {
  const text = `${item.title} ${item.statement}`.toLowerCase();
  if (text.includes("pcap")) return Package;
  if (text.includes("screenshot")) return Camera;
  return FileText;
}

export default function CaseFilePage({ caseId }: { caseId: string }) {
  const isValidCaseFile = isCaseFileId(caseId);
  const fileId = isValidCaseFile ? caseId : "lab-00-foundation";
  const caseFile = caseFiles[fileId];
  const [language, setLanguage] = useState<Language>(() => {
    const stored = window.localStorage.getItem("marco-soc-language");
    return stored === "en" || stored === "de" ? stored : "de";
  });
  const copy = language === "de"
    ? { back: "Portfolio-Übersicht", toc: "Aktennavigation", overview: "Zur Projektübersicht", language: "Sprache auswählen", translationNotice: "Die technische Falldokumentation ist derzeit nur auf Deutsch verfügbar.", dossier: "Technische Fallakte", caseLabel: "Fallakte", repository: "Repository öffnen", timelineLabel: "Zeitlinie / Phasen", evidenceHeading: "Evidenzregister — Artefakte", evidencePending: "Artefakt ausstehend — wird ergänzt", evidenceNote: "Die Platzhalter markieren die im Evidenzregister (§6) geführten Belege. Originaldateien (Screenshots, Log-Exporte, PCAPs) werden nach Prüfung hier eingebettet." }
    : { back: "Portfolio overview", toc: "Case navigation", overview: "Back to projects", language: "Select language", translationNotice: "The technical case documentation is currently available in German only.", dossier: "Technical case file", caseLabel: "Case file", repository: "Open repository", timelineLabel: "Timeline / phases", evidenceHeading: "Evidence register — artefacts", evidencePending: "Artefact pending — to be added", evidenceNote: "These placeholders mark the items listed in the evidence register (§6). Original files (screenshots, log exports, PCAPs) will be embedded here after review." };
  const markdownTitle = caseFile.markdown.match(/^#\s+(.+)$/m)?.[1] ?? caseFile.title;
  const title = markdownTitle.replace(/^FALLAKTE\s+\d{2}-\d{3}\s*[–—-]?\s*/iu, "");
  const renderMarkdown = caseFile.markdown.replace(/(^\|[^\r\n]*\|\r?\n)(?:[ \t]*\r?\n)+(?=\|)/gmu, "$1");
  const sections = Array.from(caseFile.markdown.matchAll(/^## (\d+\. .+)$/gm), (match) => match[1]);
  const phases = Array.from(caseFile.markdown.matchAll(/^### (?:\d+(?:\.\d+)?\s+)?((?:LAB|ND)-\d+)\s+(?:-\s+)?(.+)$/gm), (match) => {
    const title = match[2].replace(/[`*]/g, "").trim();
    return { code: match[1], title, id: headingId(match[0].replace(/^###\s+/, "").replace(/[`*]/g, "").trim()) };
  });
  const evidenceItems = parseEvidenceRegister(caseFile.markdown);
  const portfolioCase = portfolioContent[language].caseStudies.find((entry) => entry.id === fileId);
  const switchLanguage = (next: Language) => {
    setLanguage(next);
    window.localStorage.setItem("marco-soc-language", next);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    const pageTitle = fileId === "lab-00-foundation"
      ? language === "de" ? "Fallakte LAB-00 | Marco Lütkemüller" : "LAB-00 Case File | Marco Lütkemüller"
      : `${portfolioCase?.title ?? caseFile.title} | Marco Lütkemüller`;
    const description = fileId === "lab-00-foundation"
      ? language === "de"
        ? "Technische Aufbau- und Validierungsdokumentation der Active-Directory-Laborumgebung LAB-00."
        : "Technical build and validation documentation for the LAB-00 Active Directory lab environment. The full case file is currently available in German only."
      : portfolioCase?.lead ?? "";
    document.title = pageTitle;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta && description) meta.content = description;
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = pageTitle;
    }
    window.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: language }));
  }, [caseFile.title, fileId, language, portfolioCase]);

  if (!isValidCaseFile) {
    return <main className="casefile-missing"><h1>404 / FALLAKTE</h1><a href="/">{copy.back}</a></main>;
  }

  return (
    <div className={`casefile-page ${fileId === "network-discovery" ? "casefile-network" : "casefile-foundation"}`} lang={language}>
      <header className="casefile-topbar">
        <a className="casefile-brand" href="/" aria-label={copy.back}>
          <img src="/assets/marco-signal-logo.png" alt="" />
          <span><b>Marco Lütkemüller</b><em>Signal Trace / LAB-00</em></span>
        </a>
        <div className="casefile-topbar-actions">
          {isRepositoryCase(fileId) && <a className="casefile-repository" href={repositoryUrl(fileId)} target="_blank" rel="noreferrer"><Github size={15} />{copy.repository}<ArrowUpRight size={13} /></a>}
          <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.language}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => switchLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => switchLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
          <a className="casefile-return" href="/#projects"><ArrowLeft size={15} />{copy.back}</a>
        </div>
      </header>

      <section className="casefile-hero">
        <SceneMount loader={() => import("@/scene/HeroScene")} className="r3f-casehero" variant={fileId === "network-discovery" ? "red" : "cyan"} />
        <div className="casefile-hero-copy">
          <p className="casefile-kicker"><span className="casefile-status-dot" />LAB-00 / {copy.dossier}</p>
          <span className="casefile-number">{caseFile.number}</span>
          <h1>{title}</h1>
        </div>
        <aside className="casefile-hero-stamp" aria-label={`${copy.caseLabel} ${caseFile.number}`}>
          <span>{copy.caseLabel}</span>
          <strong>{caseFile.number}</strong>
          <i />
          <small>{fileId === "network-discovery" ? "DETECTION / TELEMETRY" : "FOUNDATION / VALIDATION"}</small>
        </aside>
      </section>

      <div className="casefile-layout">
        <nav className="casefile-toc" aria-label={copy.toc}>
          <span className="casefile-toc-label">{copy.toc}</span>
          <ol>{sections.map((section) => <li key={section}><a href={`#${headingId(section)}`}>{section}</a></li>)}</ol>
          <a className="casefile-toc-back" href="/#projects">{copy.overview}<ArrowUpRight size={13} /></a>
        </nav>
        <main className="casefile-document" lang="de">
          {language === "en" && <p className="casefile-translation-note" role="note">{copy.translationNotice}</p>}
          {phases.length > 0 && (
            <nav className="casefile-timeline" aria-label={copy.timelineLabel}>
              <span className="casefile-timeline-label">{copy.timelineLabel}</span>
              <ol>{phases.map((phase) => <li key={phase.code}><a href={`#${phase.id}`}><b>{phase.code}</b><span>{phase.title}</span></a></li>)}</ol>
            </nav>
          )}
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            h1: () => null,
            h2: ({ children, ...props }) => <h2 id={headingId(nodeText(children))} {...props}>{children}</h2>,
            h3: ({ children, ...props }) => <h3 id={headingId(nodeText(children))} {...props}>{children}</h3>,
          }}>{renderMarkdown}</ReactMarkdown>
          {evidenceItems.length > 0 && (
            <section className="casefile-evidence" aria-labelledby="casefile-evidence-title">
              <h2 id="casefile-evidence-title">{copy.evidenceHeading}</h2>
              <p className="casefile-evidence-note">{copy.evidenceNote}</p>
              <div className="casefile-evidence-grid">
                {evidenceItems.map((item) => {
                  const Icon = evidenceIcon(item);
                  return (
                    <article className="casefile-evidence-card" key={item.id}>
                      {/* Publish step: replace the placeholder div below with
                          <img src={`/evidence/fallakten/${caseFile.number}/${item.id.toLowerCase()}-<type>.<ext>`} alt="…" />
                          after copying the reviewed file to source/client/public/evidence/. */}
                      <div className="casefile-evidence-placeholder" role="img" aria-label={`${item.id}: ${copy.evidencePending}`}>
                        <Icon size={22} aria-hidden="true" />
                        <strong>{copy.evidencePending}</strong>
                        <span>{item.title}</span>
                      </div>
                      <div className="casefile-evidence-body">
                        <p className="casefile-evidence-id">{item.id} · {item.source}</p>
                        <p>{item.statement}</p>
                        <p className="casefile-evidence-path">docs/fallakten/evidence/{caseFile.number}/</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
          <footer className="casefile-document-footer"><span>© 2026 Marco Lütkemüller</span><a href="/#projects">{copy.back}<ArrowUpRight size={13} /></a></footer>
        </main>
      </div>
    </div>
  );
}
