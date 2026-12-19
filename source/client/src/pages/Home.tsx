/**
 * Dossier design: opening a case file, not a portfolio template. Full-viewport dark hero,
 * expanding case folders on a timeline rail, homelab topology placeholder, terminal tool
 * list, and a single PDF closing CTA. Palette and #FDE100 signal accent unchanged.
 */
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpenCheck, Github, Menu, X } from "lucide-react";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import DossierHero from "@/components/DossierHero";
import CaseDossierStack from "@/components/CaseDossierStack";
import HomelabTopology from "@/components/HomelabTopology";
import ToolTerminal from "@/components/ToolTerminal";
import ClosingCta from "@/components/ClosingCta";
import Reveal from "@/components/Reveal";

const githubUrl = "https://github.com/derFiSiker";

export default function Home() {
  const [language, setLanguage] = useState<Language>(() => {
    const storedLanguage = window.localStorage.getItem("marco-soc-language");
    return storedLanguage === "en" || storedLanguage === "de" ? storedLanguage : "de";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = portfolioContent[language];

  useEffect(() => {
    window.localStorage.setItem("marco-soc-language", language);
    document.documentElement.lang = language;
    document.title = copy.metaTitle;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = copy.metaDescription;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = copy.metaTitle;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = copy.metaDescription;
    const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = language === "de" ? "de_DE" : "en_US";
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = copy.metaTitle;
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.content = copy.metaDescription;
    window.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: language }));
  }, [language, copy]);

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) return;
    requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView());
  }, []);

  const switchLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    setMenuOpen(false);
  };

  return (
    <div className="signal-site" lang={language}>
      <header className="site-header dossier-header">
        <a className="brand" href="#top" aria-label={copy.brandBackToTop}><img src="/assets/marco-signal-logo.png" alt="" /><span><b>Marco</b><em>Lütkemüller</em></span></a>
        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label={language === "de" ? "Hauptnavigation" : "Main navigation"}>
          <a href="#projects" onClick={() => setMenuOpen(false)}>{copy.navigation.projects}</a>
          <a href="#homelab" onClick={() => setMenuOpen(false)}>{copy.navigation.homelab}</a>
          <a href="#tools" onClick={() => setMenuOpen(false)}>{copy.navigation.tools}</a>
          <a href="#profile" onClick={() => setMenuOpen(false)}>{copy.navigation.profile}</a>
        </nav>
        <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.languageSwitchLabel}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => switchLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => switchLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
        <a className="header-link" href={githubUrl} target="_blank" rel="noreferrer"><Github size={16} /><span>{copy.navigation.github}</span><ArrowUpRight size={14} /></a>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? copy.menuClose : copy.menuOpen} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main id="top">
        <DossierHero copy={copy} language={language} />

        <CaseDossierStack projects={copy.projects} copy={copy} />

        <section id="profile" className="subject-strip" aria-labelledby="profile-title">
          <Reveal>
            <div className="subject-grid">
              <div>
                <p className="eyebrow"><span className="live-dot" /> {copy.profile.marker}</p>
                <p id="profile-title" className="subject-statement">{copy.profile.statement}</p>
                <p className="subject-body">{copy.profile.body}</p>
                <div className="capability-chips">{copy.profile.capabilities.map((capability) => <span key={capability}>{capability}</span>)}</div>
              </div>
              <dl className="subject-facts">
                {copy.profile.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
          </Reveal>
        </section>

        <HomelabTopology copy={copy} />

        <ToolTerminal copy={copy} />

        <section id="learning" className="learning-section dossier-learning" aria-labelledby="learning-title">
          <div className="section-heading"><div className="section-marker"><span>04</span><img className="section-node" src="/assets/marco-signal-logo.png" alt="" /><i /><strong>{copy.learning.marker}</strong></div><div><h2 id="learning-title">{copy.learning.heading[0]}<br /><i>{copy.learning.heading[1]}</i></h2><p>{copy.learning.intro}</p></div></div>
          <div className="learning-timeline">{copy.learning.items.map((item, index) => (
            <Reveal key={item.title}>
              <article className="learning-item">
                <div className="learning-node"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
                <div className="learning-meta"><span>{item.date}</span><b className={item.status.toLowerCase().includes("planned") || item.status.toLowerCase().includes("geplant") ? "is-planned" : ""}>{item.status}</b></div>
                <div className="learning-item-copy"><h3>{item.title}</h3><p>{item.detail}</p>{"href" in item && item.href && <a className="learning-item-link" href={item.href}>{copy.learning.openCaseFile}<ArrowUpRight size={14} /></a>}</div>
                <BookOpenCheck size={20} />
              </article>
            </Reveal>
          ))}</div>
        </section>
      </main>

      <ClosingCta copy={copy} language={language} />
    </div>
  );
}
