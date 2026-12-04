import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import caseFileMarkdown from "../../../../docs/fallakten/FALLAKTE LAB-00.md?raw";
import "./lab00CaseFile.css";

const sections = [...caseFileMarkdown.matchAll(/^## (\d+\. .+)$/gm)].map((match) => match[1]);

function headingId(value: string) {
  return value
    .toLocaleLowerCase("de-DE")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/gu, "")
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-|-$/gu, "");
}

export default function Lab00CaseFile() {
  return (
    <div className="lab00-casefile">
      <header className="lab00-topbar">
        <a className="lab00-brand" href="../../" aria-label="Zur Portfolio-Übersicht">
          <img src="/assets/marco-signal-logo.png" alt="" />
          <span><b>Signal Trace</b><em>Case File / LAB-00</em></span>
        </a>
        <a className="lab00-return" href="../../#projects"><ArrowLeft size={16} /> Portfolio-Übersicht</a>
      </header>

      <div className="lab00-shell">
        <nav className="lab00-toc" aria-label="Abschnitte der Fallakte">
          <span className="lab00-toc-label">Aktennavigation</span>
          <ol>{sections.map((section) => <li key={section}><a href={`#${headingId(section)}`}>{section}</a></li>)}</ol>
          <a className="lab00-toc-back" href="../../#projects">Zur Projektübersicht <ArrowUpRight size={14} /></a>
        </nav>

        <main className="lab00-document">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children, ...props }) => <h2 id={headingId(String(children))} {...props}>{children}</h2>,
              h3: ({ children, ...props }) => <h3 id={headingId(String(children))} {...props}>{children}</h3>,
            }}
          >
            {caseFileMarkdown}
          </ReactMarkdown>
        </main>
      </div>
    </div>
  );
}
