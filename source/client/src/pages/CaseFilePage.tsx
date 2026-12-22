import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Camera, FileText, Github, Package } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import { getCaseFile, getCaseMarkdown, isCaseFileId, stripFrontMatter, type CaseFileEntry } from "@/content/caseFiles";
import caseEvidenceManifest from "@/content/caseEvidence.generated.json";
import "./caseFilePage.css";
import SceneMount from "@/scene/SceneMount";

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
type CaseEvidenceArtifact = {
  id: string;
  title: string;
  phase: string;
  kind: string;
  file: string;
  url: string;
  bytes: number;
  preview: string[];
  macRedacted: boolean;
  pathsShortened: boolean;
};

function parseEvidenceRegister(markdown: string): EvidenceRow[] {
  const section = markdown.split(/^## 6\. (?:Evidenzregister|Evidence register)/m)[1] ?? "";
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

type MarkdownChapter = { title: string; id: string; body: string };

function splitMarkdownChapters(markdown: string): { preamble: string; chapters: MarkdownChapter[] } {
  const headings = Array.from(markdown.matchAll(/^## .+$/gm));
  if (headings.length === 0) return { preamble: markdown, chapters: [] };
  const preamble = markdown.slice(0, headings[0].index ?? 0);
  const chapters = headings.map((heading, index) => {
    const start = heading.index ?? 0;
    const end = index + 1 < headings.length ? headings[index + 1].index : markdown.length;
    const title = heading[0].replace(/^##\s+/, "").trim();
    return { title, id: headingId(title), body: markdown.slice(start, end) };
  });
  return { preamble, chapters };
}

export default function CaseFilePage({ caseId }: { caseId: string }) {
  const caseFile = isCaseFileId(caseId) ? getCaseFile(caseId) : undefined;

  if (!caseFile) {
    return (
      <main className="casefile-missing">
        <h1>404 / FALLAKTE</h1>
        <a href="/">Portfolio-Übersicht</a>
      </main>
    );
  }

  return <CaseFileDocument caseFile={caseFile} />;
}

function CaseFileDocument({ caseFile }: { caseFile: CaseFileEntry }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = window.localStorage.getItem("marco-soc-language");
    return stored === "en" || stored === "de" ? stored : "de";
  });
  const [activeSection, setActiveSection] = useState("");
  const [readingProgress, setReadingProgress] = useState(0);
  const tocListRef = useRef<HTMLOListElement>(null);
  const copy = language === "de"
    ? { back: "Portfolio-Übersicht", toc: "Aktennavigation", overview: "Zur Projektübersicht", language: "Sprache auswählen", dossier: "Technische Fallakte", caseLabel: "Fallakte", repository: "Repository öffnen", timelineLabel: "Zeitlinie / Phasen", evidenceHeading: "Evidenzregister — Artefakte", evidencePending: "Artefakt ausstehend — wird ergänzt", evidenceHistorical: "Historischer Vorgängerbeleg — kein Rohartefakt mehr vorhanden", evidenceNote: "Die Einträge E-014 bis E-029 sind als bereinigte Artefakt-Kopien hinterlegt (MAC-Adressen redigiert, lokale Pfade gekürzt) und direkt abrufbar. E-001 bis E-013 sind historische Vorgängerbelege ohne erhaltene Rohdaten. Screenshots werden ergänzt, sobald geprüfte Aufnahmen vorliegen.", evidenceOpen: "Artefakt öffnen", evidenceRedacted: "MAC-Adressen redigiert", evidenceShortened: "lokale Pfade gekürzt", loopTitle: "Purple Loop / Detection Engineering", loopSteps: ["Attack", "Detect", "Lücke finden", "Regel schreiben", "Re-Run", "Beweis sichern"], loopStatus: "Baseline und PL-001-Auswertung sind verifiziert. Nach der Sysmon-Nachinstallation auf DC-01 und Alice-PC ist die zentrale Telemetrie belegt (E-026); der L3-Re-Run löste Regel 92110 mit 9 Treffern aus (E-027). FP- und Negativtest sind dokumentiert (E-028, E-029). 92110 ist nicht scan-spezifisch; alle PL-001-Regeln bleiben DRAFT.", statusLabel: "Arbeitsstand", pagerLabel: "Kapitelnavigation", prevChapter: "Vorheriges Kapitel", nextChapter: "Nächstes Kapitel", backToTop: "Zum Seitenanfang", progressLabel: "Lesefortschritt" }
    : { back: "Portfolio overview", toc: "Case navigation", overview: "Back to projects", language: "Select language", dossier: "Technical case file", caseLabel: "Case file", repository: "Open repository", timelineLabel: "Timeline / phases", evidenceHeading: "Evidence register — artefacts", evidencePending: "Artefact pending — to be added", evidenceHistorical: "Historical predecessor evidence — no raw artefact remains", evidenceNote: "Items E-014 to E-029 are published as sanitized artifact copies (MAC addresses redacted, local paths shortened) and can be opened directly. E-001 to E-013 are historical predecessor evidence without surviving raw data. Screenshots will be added once reviewed captures exist.", evidenceOpen: "Open artifact", evidenceRedacted: "MAC addresses redacted", evidenceShortened: "local paths shortened", loopTitle: "Purple Loop / Detection Engineering", loopSteps: ["Attack", "Detect", "Find the gap", "Write the rule", "Re-run", "Prove the detection"], loopStatus: "The baseline and PL-001 evaluation are verified. After reinstalling Sysmon on DC-01 and Alice-PC, central telemetry is confirmed (E-026); the L3 re-run triggered rule 92110 with 9 hits (E-027). FP and negative tests are documented (E-028, E-029). 92110 is not scan-specific; all PL-001 rules remain DRAFT.", statusLabel: "Current status", pagerLabel: "Chapter navigation", prevChapter: "Previous chapter", nextChapter: "Next chapter", backToTop: "Back to top", progressLabel: "Reading progress" };
  const sourceMarkdown = getCaseMarkdown(caseFile, language);
  const evidenceArtifacts = new Map((caseEvidenceManifest as CaseEvidenceArtifact[]).map((artifact) => [artifact.id, artifact]));
  const translationMissing = language === "en" && sourceMarkdown === undefined;
  const markdown = stripFrontMatter(sourceMarkdown ?? getCaseMarkdown(caseFile, "de") ?? "");
  const markdownTitle = markdown.match(/^#\s+(.+)$/m)?.[1] ?? caseFile.title;
  const title = markdownTitle.replace(/^(?:FALLAKTE|CASE FILE)\s+\d{2}-\d{3}\s*[–—-]?\s*/iu, "");
  const renderMarkdown = markdown.replace(/(^\|[^\r\n]*\|\r?\n)(?:[ \t]*\r?\n)+(?=\|)/gmu, "$1");
  const preambleAndChapters = splitMarkdownChapters(renderMarkdown);
  const { preamble, chapters } = preambleAndChapters;
  const phases = Array.from(markdown.matchAll(/^### (?:\d+(?:\.\d+)?\s+)?((?:LAB|ND)-\d+)\s+(?:-\s+)?(.+)$/gm), (match) => {
    const title = match[2].replace(/[`*]/g, "").trim();
    return { code: match[1], title, id: headingId(match[0].replace(/^###\s+/, "").replace(/[`*]/g, "").trim()) };
  });
  const evidenceItems = parseEvidenceRegister(markdown);
  const tocItems = [
    ...chapters.map((chapter) => ({ id: chapter.id, label: chapter.title })),
    ...(evidenceItems.length > 0 ? [{ id: "casefile-evidence-title", label: copy.evidenceHeading }] : []),
  ];
  const sectionKey = tocItems.map((item) => item.id).join("|");
  const portfolioCase = portfolioContent[language].caseStudies.find((entry) => entry.id === caseFile.id);
  const repositoryHref = caseFile.repo ? `https://github.com/derFiSiker/${caseFile.repo}` : null;
  const caseHref = `/case-studies/${caseFile.id}/`;
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const markdownComponents: Components = {
    h1: () => null,
    h2: ({ children, ...props }) => <h2 id={headingId(nodeText(children))} {...props}>{children}</h2>,
    h3: ({ children, ...props }) => <h3 id={headingId(nodeText(children))} {...props}>{children}</h3>,
  };
  const switchLanguage = (next: Language) => {
    setLanguage(next);
    window.localStorage.setItem("marco-soc-language", next);
  };

  useEffect(() => {
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      // The case file is a lazy-loaded route: on direct deep links the target
      // heading does not exist yet when the browser first handles the hash.
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [caseFile.id, language]);

  useEffect(() => {
    const ids = sectionKey.split("|").filter(Boolean);
    if (ids.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      setReadingProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))));
      let current = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 170) current = id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionKey, language]);

  useEffect(() => {
    const list = tocListRef.current;
    if (!list || !activeSection || !window.matchMedia("(max-width: 900px)").matches) return;
    const active = list.querySelector<HTMLElement>(`[data-section="${activeSection}"]`);
    if (!active) return;
    const listRect = list.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const target = list.scrollLeft + (activeRect.left - listRect.left) - (list.clientWidth - activeRect.width) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [activeSection]);

  useEffect(() => {
    document.documentElement.lang = language;
    const pageTitle = `${portfolioCase?.title ?? caseFile.title} | Marco Lütkemüller`;
    const description = portfolioCase?.lead ?? caseFile.description;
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
  }, [caseFile.description, caseFile.title, language, portfolioCase]);

  return (
    <div className={`casefile-page casefile-${caseFile.variant}`} lang={language}>
      <div className="casefile-progress" role="progressbar" aria-label={copy.progressLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={readingProgress}>
        <i style={{ width: `${readingProgress}%` }} />
      </div>
      <header className="casefile-topbar">
        <a className="casefile-brand" href="/" aria-label={copy.back}>
          <img src="/assets/marco-signal-logo.png" alt="" />
          <span><b>Marco Lütkemüller</b><em>Signal Trace / LAB-00</em></span>
        </a>
        <div className="casefile-topbar-actions">
          {repositoryHref && <a className="casefile-repository" href={repositoryHref} target="_blank" rel="noreferrer"><Github size={15} />{copy.repository}<ArrowUpRight size={13} /></a>}
          <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.language}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => switchLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => switchLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
          <a className="casefile-return" href="/#projects"><ArrowLeft size={15} />{copy.back}</a>
        </div>
      </header>

      <section className="casefile-hero">
        <SceneMount loader={() => import("@/scene/HeroScene")} className="r3f-casehero" variant={caseFile.variant} />
        <div className="casefile-hero-copy">
          <p className="casefile-kicker"><span className="casefile-status-dot" />LAB-00 / {copy.dossier}</p>
          <span className="casefile-number">{caseFile.number}</span>
          <h1>{title}</h1>
        </div>
        <aside className="casefile-hero-stamp" aria-label={`${copy.caseLabel} ${caseFile.number}`}>
          <span>{copy.caseLabel}</span>
          <strong>{caseFile.number}</strong>
          <i />
          <small>{caseFile.stamp}</small>
        </aside>
        <p className="casefile-live-status"><span>{copy.statusLabel}</span>{language === "en" ? caseFile.statusEn || caseFile.status : caseFile.status}</p>
      </section>

      <div className="casefile-layout">
        <nav className="casefile-toc" aria-label={copy.toc}>
          <span className="casefile-toc-label">{copy.toc}</span>
          <div className="casefile-toc-progress" aria-hidden="true"><span>{copy.progressLabel}</span><b>{readingProgress}%</b><i><em style={{ width: `${readingProgress}%` }} /></i></div>
          <ol className="casefile-toc-list" ref={tocListRef}>
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  data-section={item.id}
                  className={activeSection === item.id ? "is-active" : undefined}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  href={`${caseHref}#${item.id}`}
                >{item.label}</a>
              </li>
            ))}
          </ol>
          <div className="casefile-toc-actions">
            <button type="button" className="casefile-toc-top" onClick={scrollToTop}><ArrowUp size={12} />{copy.backToTop}</button>
            <a className="casefile-toc-back" href="/#projects">{copy.overview}<ArrowUpRight size={13} /></a>
          </div>
        </nav>
        <main className="casefile-document" lang={translationMissing ? "de" : language}>
          {translationMissing && <p className="casefile-translation-note" role="note">An English translation is not available yet. The German source document is shown below.</p>}
          {phases.length > 0 && (
            <nav className="casefile-timeline" aria-label={copy.timelineLabel}>
              <span className="casefile-timeline-label">{copy.timelineLabel}</span>
              <ol>{phases.map((phase) => <li key={phase.code}><a href={`${caseHref}#${phase.id}`}><b>{phase.code}</b><span>{phase.title}</span></a></li>)}</ol>
            </nav>
          )}
          {caseFile.id === "network-discovery" && (
            <section className="casefile-purple-loop" aria-labelledby="casefile-loop-title">
              <p className="casefile-purple-loop-label">PL-001 / {copy.loopTitle}</p>
              <h2 id="casefile-loop-title">{copy.loopTitle}</h2>
              <ol>{copy.loopSteps.map((step, index) => <li key={step}><b>0{index + 1}</b><span>{step}</span></li>)}</ol>
              <p className="casefile-purple-loop-status">{copy.loopStatus}</p>
            </section>
          )}
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{preamble}</ReactMarkdown>
          {chapters.map((chapter, index) => {
            const previous = index > 0 ? chapters[index - 1] : null;
            const nextChapter = index + 1 < chapters.length
              ? { id: chapters[index + 1].id, title: chapters[index + 1].title }
              : (evidenceItems.length > 0 ? { id: "casefile-evidence-title", title: copy.evidenceHeading } : null);
            return (
              <div className="casefile-chapter" key={chapter.id}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{chapter.body}</ReactMarkdown>
                <nav className="casefile-pager" aria-label={copy.pagerLabel}>
                  {previous ? (
                    <a className="casefile-pager-link is-prev" href={`${caseHref}#${previous.id}`}>
                      <span><ArrowLeft size={13} />{copy.prevChapter}</span>
                      <strong>{previous.title}</strong>
                    </a>
                  ) : <span className="casefile-pager-spacer" aria-hidden="true" />}
                  {nextChapter ? (
                    <a className="casefile-pager-link is-next" href={`${caseHref}#${nextChapter.id}`}>
                      <span>{copy.nextChapter}<ArrowRight size={13} /></span>
                      <strong>{nextChapter.title}</strong>
                    </a>
                  ) : (
                    <button type="button" className="casefile-pager-link is-next is-top" onClick={scrollToTop}>
                      <span>{copy.backToTop}<ArrowUp size={13} /></span>
                      <strong>{copy.overview}</strong>
                    </button>
                  )}
                </nav>
              </div>
            );
          })}
          {evidenceItems.length > 0 && (
            <section className="casefile-evidence" aria-labelledby="casefile-evidence-title">
              <h2 id="casefile-evidence-title">{copy.evidenceHeading}</h2>
              <p className="casefile-evidence-note">{copy.evidenceNote}</p>
              <div className="casefile-evidence-grid">
                {evidenceItems.map((item) => {
                  const Icon = evidenceIcon(item);
                  const artifact = evidenceArtifacts.get(item.id);
                  const historical = /Historischer Vorgängerbeleg|Historical predecessor evidence/iu.test(item.statement);
                  const sanitizedLabels = artifact
                    ? [
                        artifact.macRedacted && copy.evidenceRedacted,
                        artifact.pathsShortened && copy.evidenceShortened,
                      ].filter(Boolean).join(" · ")
                    : "";
                  return (
                    <article className="casefile-evidence-card" key={item.id}>
                      {artifact ? (
                        <div className="casefile-evidence-preview" aria-label={`${item.id}: ${artifact.title}`}>
                          <pre><code>{artifact.preview.join("\n")}</code></pre>
                        </div>
                      ) : (
                        <div className={`casefile-evidence-placeholder${historical ? " is-historical" : ""}`} role="img" aria-label={`${item.id}: ${historical ? copy.evidenceHistorical : copy.evidencePending}`}>
                          <Icon size={22} aria-hidden="true" />
                          <strong>{historical ? copy.evidenceHistorical : copy.evidencePending}</strong>
                          <span>{item.title}</span>
                        </div>
                      )}
                      <div className="casefile-evidence-body">
                        <p className="casefile-evidence-id">{item.id} · {item.source}</p>
                        <p>{item.statement}</p>
                        {artifact ? (
                          <>
                            <a className="casefile-evidence-link" href={artifact.url} target="_blank" rel="noreferrer">{copy.evidenceOpen} <ArrowUpRight size={13} /></a>
                            <p className="casefile-evidence-path">{artifact.file} · {artifact.bytes} Bytes{sanitizedLabels ? ` · ${sanitizedLabels}` : ""}</p>
                          </>
                        ) : (
                          <p className="casefile-evidence-path">docs/fallakten/evidence/{caseFile.number}/</p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
              <nav className="casefile-pager casefile-evidence-pager" aria-label={copy.pagerLabel}>
                {chapters.length > 0 ? (
                  <a className="casefile-pager-link is-prev" href={`${caseHref}#${chapters[chapters.length - 1].id}`}>
                    <span><ArrowLeft size={13} />{copy.prevChapter}</span>
                    <strong>{chapters[chapters.length - 1].title}</strong>
                  </a>
                ) : <span className="casefile-pager-spacer" aria-hidden="true" />}
                <button type="button" className="casefile-pager-link is-next is-top" onClick={scrollToTop}>
                  <span>{copy.backToTop}<ArrowUp size={13} /></span>
                  <strong>{copy.overview}</strong>
                </button>
              </nav>
            </section>
          )}
          <footer className="casefile-document-footer"><span>© 2026 Marco Lütkemüller</span><a href="/#projects">{copy.back}<ArrowUpRight size={13} /></a></footer>
        </main>
      </div>
    </div>
  );
}
