import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, FileText, Github, Package } from "lucide-react";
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

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, [query]);
  return matches;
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

type RawChapter = { title: string; id: string; body: string };
type ReaderSheet = {
  anchor: string;
  chapterId: string;
  chapterTitle: string;
  title: string;
  kind: "cover" | "markdown" | "loop" | "evidence";
  markdown?: string;
  evidence?: EvidenceRow[];
  evidenceFirst?: boolean;
  ids: string[];
};
type ReaderChapter = { id: string; title: string; firstSheet: number; sheetCount: number };

function cleanHeading(raw: string) {
  return raw.replace(/^#{2,4}\s+/, "").replace(/[`*]/g, "").trim();
}

function splitRawChapters(markdown: string): { preamble: string; chapters: RawChapter[] } {
  const headings = Array.from(markdown.matchAll(/^## .+$/gm));
  if (headings.length === 0) return { preamble: markdown, chapters: [] };
  const preamble = markdown.slice(0, headings[0].index ?? 0);
  const chapters = headings.map((heading, index) => {
    const start = heading.index ?? 0;
    const end = index + 1 < headings.length ? headings[index + 1].index : markdown.length;
    const bodyWithHeading = markdown.slice(start, end);
    const firstLineEnd = bodyWithHeading.indexOf("\n");
    const body = (firstLineEnd === -1 ? "" : bodyWithHeading.slice(firstLineEnd + 1)).replace(/^[ \t]*---+[ \t]*$/gm, "").trim();
    const title = heading[0].replace(/^##\s+/, "").trim();
    return { title, id: headingId(title), body };
  });
  return { preamble, chapters };
}

function explodeBlock(block: string, budget: number): string[] {
  const lines = block.split("\n");
  if (/^\s*\|/.test(lines[0] ?? "")) {
    const rows = lines.slice(2).filter((line) => line.trim().startsWith("|"));
    if (rows.length > 8) {
      const chunks: string[] = [];
      for (let index = 0; index < rows.length; index += 8) {
        chunks.push([...lines.slice(0, 2), ...rows.slice(index, index + 8)].join("\n"));
      }
      return chunks;
    }
    return [block];
  }
  if (/^(?:[*+-]|\d+\.)\s/.test(lines[0] ?? "")) {
    if (block.length + 140 <= budget) return [block];
    const items: string[][] = [];
    let current: string[] = [];
    for (const line of lines) {
      if (/^(?:[*+-]|\d+\.)\s/.test(line) && current.length > 0) {
        items.push(current);
        current = [line];
      } else {
        current.push(line);
      }
    }
    if (current.length > 0) items.push(current);
    const ordered = /^\d+\.\s/.test(lines[0] ?? "");
    if (ordered) return [block];
    return items.map((item) => item.join("\n"));
  }
  return [block];
}

function blockWeight(block: string) {
  const lines = block.split("\n");
  if (/^\s*\|/.test(lines[0] ?? "")) return 200 + Math.max(1, lines.length - 2) * 180;
  return Math.max(140, block.length);
}

function splitBodyIntoSheets(body: string, chapterId: string, chapterTitle: string, budget = 2300): Omit<ReaderSheet, "chapterId" | "chapterTitle">[] {
  const blocks = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .flatMap((block) => explodeBlock(block, budget));

  if (blocks.length === 0) {
    return [{ anchor: chapterId, title: chapterTitle, kind: "markdown", markdown: "", ids: [chapterId] }];
  }

  const groups: string[][] = [];
  let current: string[] = [];
  let weight = 0;
  blocks.forEach((block, index) => {
    const isHeading = /^#{3,4} /.test(block);
    const next = blocks[index + 1];
    const needed = blockWeight(block) + (isHeading && next && !/^#{3,4} /.test(next) ? blockWeight(next) : 0);
    if (current.length > 0 && weight + needed > budget) {
      groups.push(current);
      current = [];
      weight = 0;
    }
    current.push(block);
    weight += blockWeight(block);
  });
  if (current.length > 0) groups.push(current);

  return groups.map((group, index) => {
    const markdown = group.join("\n\n");
    const ids = Array.from(markdown.matchAll(/^#{3,4} .+$/gm), (match) => headingId(cleanHeading(match[0])));
    if (index === 0) ids.unshift(chapterId);
    const heading = group.find((block) => /^#{3,4} /.test(block));
    return {
      anchor: ids[0] ?? chapterId,
      title: heading ? cleanHeading(heading) : chapterTitle,
      kind: "markdown" as const,
      markdown,
      ids,
    };
  });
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
  const [sheetIndex, setSheetIndex] = useState(0);
  const sheetScrollRef = useRef<HTMLDivElement>(null);
  const currentAnchorRef = useRef<string>("");
  const lastCompactRef = useRef<boolean | null>(null);
  const compactViewport = useMediaQuery("(max-width: 900px)");
  const copy = language === "de"
    ? { back: "Portfolio-Übersicht", toc: "Aktenregister", overview: "Zur Projektübersicht", language: "Sprache auswählen", dossier: "Technische Fallakte", caseLabel: "Fallakte", repository: "Repository öffnen", timelineLabel: "Zeitlinie / Phasen", evidenceHeading: "Evidenzregister — Artefakte", evidencePending: "Artefakt ausstehend — wird ergänzt", evidenceHistorical: "Historischer Vorgängerbeleg — kein Rohartefakt mehr vorhanden", evidenceNote: "Die Einträge E-014 bis E-029 sind als bereinigte Artefakt-Kopien hinterlegt (MAC-Adressen redigiert, lokale Pfade gekürzt) und direkt abrufbar. E-001 bis E-013 sind historische Vorgängerbelege ohne erhaltene Rohdaten. Screenshots werden ergänzt, sobald geprüfte Aufnahmen vorliegen.", evidenceOpen: "Artefakt öffnen", evidenceRedacted: "MAC-Adressen redigiert", evidenceShortened: "lokale Pfade gekürzt", loopTitle: "Purple Loop / Detection Engineering", loopSteps: ["Attack", "Detect", "Lücke finden", "Regel schreiben", "Re-Run", "Beweis sichern"], loopStatus: "Baseline und PL-001-Auswertung sind verifiziert. Nach der Sysmon-Nachinstallation auf DC-01 und Alice-PC ist die zentrale Telemetrie belegt (E-026); der L3-Re-Run löste Regel 92110 mit 9 Treffern aus (E-027). FP- und Negativtest sind dokumentiert (E-028, E-029). 92110 ist nicht scan-spezifisch; alle PL-001-Regeln bleiben DRAFT.", statusLabel: "Arbeitsstand", pagerLabel: "Blätternavigation", prevSheet: "Vorheriges Blatt", nextSheet: "Nächstes Blatt", coverTitle: "Aktendeckel", registerLabel: "Aktenregister", sheetLabel: "Blatt", sheetsLabel: "Blätter", ofLabel: "von", turnHint: "Mit ← → blättern", startOver: "Zum Anfang", backShort: "Zurück", coverMeta: "Aktenmerkmale", coverTelemetry: "Telemetrie-Status" }
    : { back: "Portfolio overview", toc: "Case register", overview: "Back to projects", language: "Select language", dossier: "Technical case file", caseLabel: "Case file", repository: "Open repository", timelineLabel: "Timeline / phases", evidenceHeading: "Evidence register — artefacts", evidencePending: "Artefact pending — to be added", evidenceHistorical: "Historical predecessor evidence — no raw artefact remains", evidenceNote: "Items E-014 to E-029 are published as sanitized artifact copies (MAC addresses redacted, local paths shortened) and can be opened directly. E-001 to E-013 are historical predecessor evidence without surviving raw data. Screenshots will be added once reviewed captures exist.", evidenceOpen: "Open artifact", evidenceRedacted: "MAC addresses redacted", evidenceShortened: "local paths shortened", loopTitle: "Purple Loop / Detection Engineering", loopSteps: ["Attack", "Detect", "Find the gap", "Write the rule", "Re-run", "Prove the detection"], loopStatus: "The baseline and PL-001 evaluation are verified. After reinstalling Sysmon on DC-01 and Alice-PC, central telemetry is confirmed (E-026); the L3 re-run triggered rule 92110 with 9 hits (E-027). FP and negative tests are documented (E-028, E-029). 92110 is not scan-specific; all PL-001 rules remain DRAFT.", statusLabel: "Current status", pagerLabel: "Page navigation", prevSheet: "Previous sheet", nextSheet: "Next sheet", coverTitle: "Case cover", registerLabel: "Case register", sheetLabel: "Sheet", sheetsLabel: "Sheets", ofLabel: "of", turnHint: "Turn with ← →", startOver: "Back to start", backShort: "Back", coverMeta: "Case metadata", coverTelemetry: "Telemetry status" };
  const sourceMarkdown = getCaseMarkdown(caseFile, language);
  const evidenceArtifacts = useMemo(() => new Map((caseEvidenceManifest as CaseEvidenceArtifact[]).map((artifact) => [artifact.id, artifact])), []);
  const translationMissing = language === "en" && sourceMarkdown === undefined;
  const markdown = stripFrontMatter(sourceMarkdown ?? getCaseMarkdown(caseFile, "de") ?? "");
  const markdownTitle = markdown.match(/^#\s+(.+)$/m)?.[1] ?? caseFile.title;
  const title = markdownTitle.replace(/^(?:FALLAKTE|CASE FILE)\s+\d{2}-\d{3}\s*[–—-]?\s*/iu, "");
  const renderMarkdown = markdown.replace(/(^\|[^\r\n]*\|\r?\n)(?:[ \t]*\r?\n)+(?=\|)/gmu, "$1");
  const phases = Array.from(markdown.matchAll(/^### (?:\d+(?:\.\d+)?\s+)?((?:LAB|ND)-\d+)\s+(?:-\s+)?(.+)$/gm), (match) => {
    const phaseTitle = match[2].replace(/[`*]/g, "").trim();
    return { code: match[1], title: phaseTitle, id: headingId(match[0].replace(/^###\s+/, "").replace(/[`*]/g, "").trim()) };
  });
  const evidenceItems = parseEvidenceRegister(markdown);
  const portfolioCase = portfolioContent[language].caseStudies.find((entry) => entry.id === caseFile.id);
  const repositoryHref = caseFile.repo ? `https://github.com/derFiSiker/${caseFile.repo}` : null;
  const caseHref = `/case-studies/${caseFile.id}/`;
  const statusText = language === "en" ? caseFile.statusEn || caseFile.status : caseFile.status;
  const switchLanguage = (next: Language) => {
    setLanguage(next);
    window.localStorage.setItem("marco-soc-language", next);
  };

  const { sheets, chapters } = useMemo(() => {
    const raw = splitRawChapters(renderMarkdown);
    const allSheets: ReaderSheet[] = [];
    const allChapters: ReaderChapter[] = [];
    const addChapter = (id: string, chapterTitle: string, chapterSheets: Omit<ReaderSheet, "chapterId" | "chapterTitle">[]) => {
      const firstSheet = allSheets.length;
      for (const sheet of chapterSheets) {
        allSheets.push({ ...sheet, chapterId: id, chapterTitle });
      }
      allChapters.push({ id, title: chapterTitle, firstSheet, sheetCount: chapterSheets.length });
    };

    const budget = compactViewport ? 1250 : 1950;
    const preambleBody = raw.preamble.replace(/^#\s+.+$/m, "").replace(/^[ \t]*---+[ \t]*$/gm, "").trim();
    const coverDetails = splitBodyIntoSheets(preambleBody, "casefile-cover-details", copy.coverTitle, budget).map((part, index) => ({
      ...part,
      kind: "markdown" as const,
      title: index === 0 ? copy.coverMeta : copy.coverTelemetry,
    }));
    addChapter("casefile-cover", copy.coverTitle, [
      {
        anchor: "casefile-cover",
        title: copy.coverTitle,
        kind: "cover",
        markdown: "",
        ids: ["casefile-cover"],
      },
      ...coverDetails,
    ]);

    for (const chapter of raw.chapters) {
      const isLoopChapter = caseFile.id === "network-discovery" && /^7\./.test(chapter.title);
      const firstSheet = allSheets.length;
      if (isLoopChapter) {
        allSheets.push({
          anchor: "casefile-loop-title",
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          title: copy.loopTitle,
          kind: "loop",
          ids: ["casefile-loop-title", chapter.id],
        });
      }
      const chapterSheets = splitBodyIntoSheets(chapter.body, chapter.id, chapter.title, budget);
      for (const sheet of chapterSheets) {
        allSheets.push({ ...sheet, chapterId: chapter.id, chapterTitle: chapter.title });
      }
      allChapters.push({ id: chapter.id, title: chapter.title, firstSheet, sheetCount: chapterSheets.length + (isLoopChapter ? 1 : 0) });
    }

    if (evidenceItems.length > 0) {
      const evidenceSheets: Omit<ReaderSheet, "chapterId" | "chapterTitle">[] = [];
      const evidencePageSize = compactViewport ? 3 : 6;
      for (let index = 0; index < evidenceItems.length; index += evidencePageSize) {
        const isFirst = index === 0;
        const ids = isFirst ? ["casefile-evidence-title"] : [];
        const part = Math.floor(index / evidencePageSize) + 1;
        evidenceSheets.push({
          anchor: ids[0] ?? `casefile-evidence-sheet-${part}`,
          title: isFirst ? copy.evidenceHeading : `${copy.evidenceHeading} · ${copy.sheetLabel} ${part}`,
          kind: "evidence",
          evidence: evidenceItems.slice(index, index + evidencePageSize),
          evidenceFirst: isFirst,
          ids,
        });
      }
      addChapter("casefile-evidence-title", copy.evidenceHeading, evidenceSheets);
    }
    return { sheets: allSheets, chapters: allChapters };
  }, [caseFile.id, compactViewport, copy.coverMeta, copy.coverTelemetry, copy.coverTitle, copy.evidenceHeading, copy.loopTitle, copy.sheetLabel, evidenceItems, language, renderMarkdown]);

  const sheet = sheets[Math.min(sheetIndex, sheets.length - 1)] ?? sheets[0];
  const safeIndex = sheets.indexOf(sheet);
  const activeChapter = chapters.find((chapter) => chapter.id === sheet?.chapterId);
  const progress = sheets.length > 1 ? Math.round(((safeIndex + 1) / sheets.length) * 100) : 100;
  const sheetLookup = useMemo(() => {
    const map = new Map<string, number>();
    sheets.forEach((entry, index) => entry.ids.forEach((id) => {
      if (!map.has(id)) map.set(id, index);
    }));
    return map;
  }, [sheets]);
  const sheetLookupKey = useMemo(() => Array.from(sheetLookup.keys()).join("|"), [sheetLookup]);

  const goToSheet = (nextIndex: number) => {
    const clamped = Math.min(sheets.length - 1, Math.max(0, nextIndex));
    setSheetIndex(clamped);
  };
  const goToChapter = (chapterId: string) => {
    const chapter = chapters.find((entry) => entry.id === chapterId);
    if (chapter) setSheetIndex(chapter.firstSheet);
  };

  const markdownComponents: Components = {
    h1: () => null,
    h2: ({ children, ...props }) => <h2 id={headingId(nodeText(children))} {...props}>{children}</h2>,
    h3: ({ children, ...props }) => <h3 id={headingId(nodeText(children))} {...props}>{children}</h3>,
    h4: ({ children, ...props }) => <h4 id={headingId(nodeText(children))} {...props}>{children}</h4>,
  };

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

  useEffect(() => {
    const openHashTarget = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const index = sheetLookup.get(id);
      if (index === undefined) return;
      setSheetIndex(index);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
      });
    };
    openHashTarget();
    window.addEventListener("hashchange", openHashTarget);
    return () => window.removeEventListener("hashchange", openHashTarget);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheetLookupKey, language]);

  useEffect(() => {
    sheetScrollRef.current?.scrollTo({ top: 0 });
  }, [sheetIndex, language]);

  useEffect(() => {
    if (lastCompactRef.current === null) {
      lastCompactRef.current = compactViewport;
      return;
    }
    if (lastCompactRef.current === compactViewport) return;
    lastCompactRef.current = compactViewport;
    const anchor = currentAnchorRef.current;
    const index = sheets.findIndex((entry) => entry.anchor === anchor || entry.ids.includes(anchor));
    if (index >= 0) setSheetIndex(index);
  }, [compactViewport, sheets]);

  useEffect(() => {
    currentAnchorRef.current = sheet?.anchor ?? "";
  }, [sheet]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        setSheetIndex((current) => Math.min(sheets.length - 1, current + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        setSheetIndex((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sheets.length]);

  const previousSheet = sheets[safeIndex - 1];
  const nextSheet = sheets[safeIndex + 1];

  return (
    <div className={`casefile-page casefile-${caseFile.variant}`} lang={language}>
      <div className="casefile-progress" role="progressbar" aria-label={copy.sheetLabel} aria-valuemin={1} aria-valuemax={sheets.length} aria-valuenow={safeIndex + 1}>
        <i style={{ width: `${progress}%` }} />
      </div>
      <header className="casefile-topbar">
        <a className="casefile-brand" href="/" aria-label={copy.back}>
          <img src="/assets/marco-signal-logo.png" alt="" />
          <span><b>Marco Lütkemüller</b><em>Signal Trace / LAB-00</em></span>
        </a>
        <div className="casefile-topbar-actions">
          {repositoryHref && <a className="casefile-repository" href={repositoryHref} target="_blank" rel="noreferrer"><Github size={15} />{copy.repository}<ArrowUpRight size={13} /></a>}
          <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.language}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => switchLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => switchLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
          <a className="casefile-return" href="/#projects" aria-label={copy.back}><ArrowLeft size={15} /><span className="casefile-return-long">{copy.back}</span><span className="casefile-return-short">{copy.backShort}</span></a>
        </div>
      </header>

      <div className="casefile-workspace">
        <aside className="casefile-register">
          <div className="casefile-cover">
            <SceneMount loader={() => import("@/scene/HeroScene")} className="r3f-casehero" variant={caseFile.variant} />
            <p className="casefile-kicker"><span className="casefile-status-dot" />LAB-00 / {copy.dossier}</p>
            <span className="casefile-cover-number">{caseFile.number}</span>
            <h1>{title}</h1>
            <p className="casefile-cover-status"><span>{copy.statusLabel}</span>{statusText}</p>
          </div>

          <nav className="casefile-tabs" aria-label={copy.toc}>
            <span className="casefile-toc-label">{copy.toc}</span>
            <ol className="casefile-toc-list">
              {chapters.map((chapter) => {
                const active = chapter.id === sheet?.chapterId;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      className={active ? "is-active" : undefined}
                      aria-current={active ? "true" : undefined}
                      onClick={() => goToChapter(chapter.id)}
                    >
                      <span>{chapter.title}</span>
                      <b>{chapter.sheetCount} {chapter.sheetCount === 1 ? copy.sheetLabel : copy.sheetsLabel}</b>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="casefile-register-foot">
            <div className="casefile-register-progress">
              <span>{copy.sheetLabel} {safeIndex + 1} {copy.ofLabel} {sheets.length}</span>
              <b>{progress}%</b>
              <i><em style={{ width: `${progress}%` }} /></i>
            </div>
            <p className="casefile-turn-hint">{copy.turnHint}</p>
            <button type="button" className="casefile-register-top" onClick={() => goToSheet(0)}>{copy.startOver}</button>
            <a className="casefile-toc-back" href="/#projects">{copy.overview}<ArrowUpRight size={13} /></a>
          </div>
        </aside>

        <main className="casefile-reader" lang={translationMissing ? "de" : language}>
          <div className="casefile-reader-head">
            <div className="casefile-reader-folio">
              <span>{copy.sheetLabel} {String(safeIndex + 1).padStart(2, "0")} / {String(sheets.length).padStart(2, "0")}</span>
              <strong>{sheet?.chapterTitle}</strong>
            </div>
            <div className="casefile-reader-actions">
              <span className="casefile-reader-sheet-title">{sheet?.title}</span>
              <button type="button" onClick={() => goToSheet(safeIndex - 1)} disabled={!previousSheet} aria-label={copy.prevSheet} title={copy.prevSheet}><ArrowLeft size={17} /></button>
              <button type="button" onClick={() => goToSheet(safeIndex + 1)} disabled={!nextSheet} aria-label={copy.nextSheet} title={copy.nextSheet}><ArrowRight size={17} /></button>
            </div>
          </div>

          <div className="casefile-sheet-scroll" ref={sheetScrollRef}>
            <article className={`casefile-sheet casefile-sheet-${sheet?.kind}`} key={`${language}-${safeIndex}`}>
              {translationMissing && <p className="casefile-translation-note" role="note">An English translation is not available yet. The German source document is shown below.</p>}

              {sheet?.kind === "cover" && (
                <>
                  <div className="casefile-sheet-coverhead">
                    <span>{copy.coverTitle} / {caseFile.number}</span>
                    <h2 id="casefile-cover-title">{title}</h2>
                    <p><span>{copy.statusLabel}</span>{statusText}</p>
                  </div>
                  {phases.length > 0 && (
                    <nav className="casefile-timeline" aria-label={copy.timelineLabel}>
                      <span className="casefile-timeline-label">{copy.timelineLabel}</span>
                      <ol>{phases.map((phase) => <li key={phase.code}><a href={`${caseHref}#${phase.id}`}><b>{phase.code}</b><span>{phase.title}</span></a></li>)}</ol>
                    </nav>
                  )}
                  <div className="casefile-document">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{sheet.markdown ?? ""}</ReactMarkdown>
                  </div>
                </>
              )}

              {sheet?.kind === "markdown" && (
                <div className="casefile-document">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{sheet.markdown ?? ""}</ReactMarkdown>
                </div>
              )}

              {sheet?.kind === "loop" && (
                <section className="casefile-purple-loop" aria-labelledby="casefile-loop-title">
                  <p className="casefile-purple-loop-label">PL-001 / {copy.loopTitle}</p>
                  <h2 id="casefile-loop-title">{copy.loopTitle}</h2>
                  <ol>{copy.loopSteps.map((step, index) => <li key={step}><b>0{index + 1}</b><span>{step}</span></li>)}</ol>
                  <p className="casefile-purple-loop-status">{copy.loopStatus}</p>
                </section>
              )}

              {sheet?.kind === "evidence" && (
                <section className="casefile-evidence" aria-labelledby={sheet.evidenceFirst ? "casefile-evidence-title" : undefined}>
                  {sheet.evidenceFirst && (
                    <>
                      <h2 id="casefile-evidence-title">{copy.evidenceHeading}</h2>
                      <p className="casefile-evidence-note">{copy.evidenceNote}</p>
                    </>
                  )}
                  <div className="casefile-evidence-grid">
                    {(sheet.evidence ?? []).map((item) => {
                      const Icon = evidenceIcon(item);
                      const artifact = evidenceArtifacts.get(item.id);
                      const historical = /Historischer Vorgängerbeleg|Historical predecessor evidence/iu.test(item.statement);
                      const sanitizedLabels = artifact
                        ? [artifact.macRedacted && copy.evidenceRedacted, artifact.pathsShortened && copy.evidenceShortened].filter(Boolean).join(" · ")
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
                </section>
              )}
            </article>
          </div>

          <nav className="casefile-reader-foot" aria-label={copy.pagerLabel}>
            <button type="button" className="casefile-pager-link is-prev" onClick={() => goToSheet(safeIndex - 1)} disabled={!previousSheet}>
              <span><ArrowLeft size={13} />{copy.prevSheet}</span>
              <strong title={previousSheet ? `${previousSheet.chapterTitle} · ${previousSheet.title}` : copy.overview}>{previousSheet ? previousSheet.title : copy.overview}</strong>
            </button>
            <div className="casefile-folio-dots" aria-hidden="true">
              {chapters.map((chapter) => (
                <i key={chapter.id} className={chapter.id === activeChapter?.id ? "is-active" : undefined} />
              ))}
            </div>
            <button type="button" className="casefile-pager-link is-next" onClick={() => goToSheet(safeIndex + 1)} disabled={!nextSheet}>
              <span>{copy.nextSheet}<ArrowRight size={13} /></span>
              <strong title={nextSheet ? `${nextSheet.chapterTitle} · ${nextSheet.title}` : copy.overview}>{nextSheet ? nextSheet.title : copy.overview}</strong>
            </button>
          </nav>
        </main>
      </div>
    </div>
  );
}
