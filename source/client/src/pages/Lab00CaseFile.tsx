import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import caseFileMarkdown from "../../../../docs/fallakten/FALLAKTE LAB-00.md?raw";
import "./lab00CaseFile.css";

const sections = Array.from(caseFileMarkdown.matchAll(/^## (\d+\. .+)$/gm), (match) => match[1]);

function headingId(value: string) {
  return value.toLocaleLowerCase("de-DE").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function Lab00CaseFile() {
  const [language, setLanguage] = useState<"de" | "en">(() => {
    const stored = window.localStorage.getItem("marco-soc-language");
    return stored === "en" || stored === "de" ? stored : "de";
  });
  const copy = language === "de"
    ? { back: "Portfolio-Übersicht", toc: "Aktennavigation", overview: "Zur Projektübersicht", language: "Sprache auswählen", translationNotice: "Die technische Falldokumentation ist derzeit nur auf Deutsch verfügbar." }
    : { back: "Portfolio overview", toc: "Case navigation", overview: "Back to projects", language: "Select language", translationNotice: "The technical case documentation is currently available in German only." };
  const switchLanguage = (next: "de" | "en") => { setLanguage(next); window.localStorage.setItem("marco-soc-language", next); };

  useEffect(() => {
    document.documentElement.lang = language;
    const title = language === "de" ? "Fallakte LAB-00 | Marco Lütkemüller" : "LAB-00 Case File | Marco Lütkemüller";
    const description = language === "de"
      ? "Technische Aufbau- und Validierungsdokumentation der Active-Directory-Laborumgebung LAB-00."
      : "Technical build and validation documentation for the LAB-00 Active Directory lab environment. The full case file is currently available in German only.";
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = description;
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = title;
    }
    window.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: language }));
  }, [language]);

  return (
    <div className="lab00-casefile" lang={language}>
      <header className="lab00-topbar">
        <a className="lab00-brand" href="../../" aria-label={copy.back}>
          <img src="/assets/marco-signal-logo.png" alt="" />
          <span><b>Marco Lütkemüller</b><em>{language === "de" ? "Fallakte / LAB-00" : "Case File / LAB-00"}</em></span>
        </a>
        <div className="lab00-topbar-actions">
          <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.language}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => switchLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => switchLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
          <a className="lab00-return" href="../../#projects"><ArrowLeft size={16} /> {copy.back}</a>
        </div>
      </header>
      <div className="lab00-shell">
        <nav className="lab00-toc" aria-label={copy.toc}>
          <span className="lab00-toc-label">{copy.toc}</span>
          <ol>{sections.map((section) => <li key={section}><a href={`#${headingId(section)}`}>{section}</a></li>)}</ol>
          <a className="lab00-toc-back" href="../../#projects">{copy.overview} <ArrowUpRight size={14} /></a>
        </nav>
        <main className="lab00-document" lang="de">
          {language === "en" && <p className="lab00-translation-notice" role="note">{copy.translationNotice}</p>}
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            h2: ({ children, ...props }) => <h2 id={headingId(String(children))} {...props}>{children}</h2>,
            h3: ({ children, ...props }) => <h3 id={headingId(String(children))} {...props}>{children}</h3>,
          }}>{caseFileMarkdown}</ReactMarkdown>
        </main>
      </div>
    </div>
  );
}
