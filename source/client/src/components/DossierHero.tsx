import { ArrowDown, Github } from "lucide-react";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import SceneMount from "@/scene/SceneMount";

type Copy = typeof portfolioContent.de | typeof portfolioContent.en;

export default function DossierHero({ copy, language }: { copy: Copy; language: Language }) {
  const { hero } = copy;
  const d = hero.dossier;
  const meta: Array<[string, string]> = [
    [d.subject, d.subjectValue],
    [d.role, d.roleValue],
    [d.lab, d.labValue],
    [d.status, d.statusValue],
  ];
  return (
    <section className="dossier-hero" aria-labelledby="hero-title">
      <SceneMount loader={() => import("@/scene/HeroScene")} className="r3f-hero" />
      <div className="dossier-hero-scan" aria-hidden="true" />
      <div className="dossier-hero-main">
        <p className="dossier-fileno"><span className="live-dot" />{d.fileNo}</p>
        <h1 id="hero-title" className="dossier-hero-title">
          {hero.titleLines.map((line) => <span key={line} data-text={line}>{line}</span>)}
        </h1>
        <p className="dossier-hero-intro">{hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{hero.inspect} <ArrowDown size={17} /></a>
          <a className="button button-quiet" href="https://github.com/derFiSiker" target="_blank" rel="noreferrer"><Github size={17} /> {hero.github}</a>
        </div>
        <div className="dossier-stamp" role="img" aria-label={`${d.stamp}. ${d.stampSub}`}>
          <strong>{d.stamp}</strong>
          <span>{d.stampSub}</span>
        </div>
      </div>
      <dl className="dossier-hero-meta" aria-label={language === "de" ? "Akte-Metadaten" : "File metadata"}>
        {meta.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}
