import { ArrowUpRight, Command, Download, Github, Linkedin, MapPin, Printer } from "lucide-react";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import Reveal from "@/components/Reveal";
import SceneMount from "@/scene/SceneMount";

type Copy = typeof portfolioContent.de | typeof portfolioContent.en;

const githubUrl = "https://github.com/derFiSiker";
const linkedinUrl = "https://www.linkedin.com/in/marco-l%C3%BCtkem%C3%BCller-53b0063ab/";

export default function ClosingCta({ copy, language }: { copy: Copy; language: Language }) {
  const c = copy.closing;
  return (
    <footer className="closing-footer">
      <SceneMount loader={() => import("@/scene/ClosingScene")} className="r3f-closing" />
      <Reveal>
        <div className="closing-inner">
          <p className="eyebrow"><span className="live-dot" /> {c.eyebrow}</p>
          <h2>{c.heading[0]}<br /><i>{c.heading[1]}</i></h2>
          <p className="closing-body">{c.body}</p>
          <a className="button button-primary closing-cta" href="#" aria-disabled="true" onClick={(e) => e.preventDefault()}>
            <Download size={17} /> {c.cta}
          </a>
          <p className="closing-pending">{c.pending}</p>
          <div className="closing-links">
            <span className="closing-location"><MapPin size={15} />{copy.contact.location}</span>
            <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={16} />{copy.contact.github}</a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={16} />{copy.contact.linkedin}</a>
            <button type="button" className="closing-print" onClick={() => window.print()}><Printer size={16} />{c.cvPrint}</button>
          </div>
        </div>
      </Reveal>
      <div className="footer-bottom">
        <span>© 2026 Marco Lütkemüller</span>
        <span><Command size={13} /> {copy.footer.trace}</span>
        <a href="/impressum">{language === "de" ? "Impressum" : "Imprint"}</a>
        <a href="/datenschutz">{language === "de" ? "Datenschutzerklärung" : "Privacy"}</a>
        <a href="#top">{copy.footer.back} <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  );
}
