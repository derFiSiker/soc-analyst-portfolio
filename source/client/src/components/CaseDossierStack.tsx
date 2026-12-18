import { useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { portfolioContent } from "@/content/portfolioContent";
import { caseRepositorySlugs, repositoryUrl } from "@/config/siteConfig";
import Reveal from "@/components/Reveal";

type Projects = typeof portfolioContent.de.projects | typeof portfolioContent.en.projects;
type Copy = typeof portfolioContent.de | typeof portfolioContent.en;

function isRepositoryCase(id: string): id is keyof typeof caseRepositorySlugs {
  return id in caseRepositorySlugs;
}

function CaseFolder({ projects, caseFile, tab, panelId, defaultOpen }: {
  projects: Projects;
  caseFile: { id: string; title: string; summary: string; tags: readonly string[]; state: string; timeline: string; verdict: string; evidenceCount: string; date: string };
  tab: string;
  panelId: string;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const articleRef = useRef<HTMLElement>(null);
  const phases = caseFile.timeline.split("→").map((p) => p.trim()).filter(Boolean);
  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    const el = articleRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
  };
  const resetTilt = () => { if (articleRef.current) articleRef.current.style.transform = ""; };
  return (
    <article ref={articleRef} className={`casefolder${open ? " is-open" : ""}`} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
      <span className="casefolder-tab" aria-hidden="true">{tab}</span>
      <span className="casefolder-node" aria-hidden="true" />
      <button
        type="button"
        className="casefolder-head"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="casefolder-head-main">
          <span className="casefolder-state"><i />{caseFile.state}</span>
          <span className="casefolder-title">{caseFile.title}</span>
        </span>
        <span className="casefolder-head-meta">
          <span>{caseFile.date}</span>
          <span>§6 · {caseFile.evidenceCount}</span>
          <ChevronDown size={18} className="casefolder-chevron" aria-hidden="true" />
        </span>
      </button>
      <div id={panelId} className="casefolder-panel" aria-hidden={!open}>
        <div className="casefolder-panel-inner">
          <p className="casefolder-summary">{caseFile.summary}</p>
          <ol className="casefolder-timeline" aria-label={projects.dossier.timeline}>
            {phases.map((phase, i) => (
              <li key={`${phase}-${i}`}><span>{phase}</span></li>
            ))}
          </ol>
          <p className="casefolder-verdict"><span>{projects.dossier.verdict}</span>{caseFile.verdict}</p>
          <ul className="casefolder-tags">{caseFile.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          <div className="casefolder-links">
            <a className="button button-primary" href={`/case-studies/${caseFile.id}/`}>{projects.walkthrough} <ArrowUpRight size={16} /></a>
            {isRepositoryCase(caseFile.id) && (
              <a className="casefolder-repo" href={repositoryUrl(caseFile.id)} target="_blank" rel="noreferrer"><ExternalLink size={14} />{projects.repository}</a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CaseDossierStack({ projects, copy }: { projects: Projects; copy: Copy }) {
  const caseFiles = [
    { id: "lab-00-foundation", title: projects.platform.title, summary: projects.platform.summary, tags: projects.platform.tags, state: projects.platform.state, timeline: projects.platform.timeline, verdict: projects.platform.verdict, evidenceCount: projects.platform.evidenceCount, date: "LAB-00" },
    ...projects.cases.map((p) => ({ id: p.id, title: p.title, summary: p.summary, tags: p.tags, state: p.state, timeline: p.timeline, verdict: p.verdict, evidenceCount: p.evidenceCount, date: p.date })),
  ];
  return (
    <section id="projects" className="dossier-section case-stack-section" aria-labelledby="cases-title">
      <div className="section-heading">
        <div className="section-marker"><span>01</span><img className="section-node" src="/assets/marco-signal-logo.png" alt="" /><i /><strong>{projects.marker}</strong></div>
        <div><h2 id="cases-title">{projects.heading[0]}<br /><i>{projects.heading[1]}</i></h2><p>{projects.intro}</p></div>
      </div>
      <p className="case-stack-hint">{copy.navigation.projects} — {caseFiles.length} / {projects.casesLabel}</p>
      <div className="casefolder-stack">
        {caseFiles.map((caseFile, index) => (
          <Reveal fromLeft key={caseFile.id}>
            <CaseFolder
              projects={projects}
              caseFile={caseFile}
              tab={index === 0 ? "LAB-00" : `FALLAKTE 00-${String(index + 1).padStart(3, "0")}`}
              panelId={`casefolder-panel-${caseFile.id}`}
              defaultOpen={index === 0}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
