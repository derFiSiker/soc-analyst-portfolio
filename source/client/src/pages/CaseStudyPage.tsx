/**
 * Signal Trace case-study view: a focused technical dossier with an independent
 * static URL, compact navigation, and a single evidence-led reading flow.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Github, Menu, ShieldCheck } from "lucide-react";
import { portfolioContent, type Language } from "@/content/portfolioContent";
import { publicEvidence } from "@/content/evidence";
import { EvidenceGallery } from "@/components/EvidenceGallery";
import { caseRepositorySlugs, repositoryUrl } from "@/config/siteConfig";
import "./caseArtifacts.css";

const githubUrl = "https://github.com/derFiSiker";

function isRepositoryCase(id: string): id is keyof typeof caseRepositorySlugs {
  return id in caseRepositorySlugs;
}

export default function CaseStudyPage({ caseId }: { caseId: string }) {
  const [language, setLanguage] = useState<Language>(() => {
    const storedLanguage = window.localStorage.getItem("marco-soc-language");
    return storedLanguage === "en" || storedLanguage === "de" ? storedLanguage : "de";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [caseLoading, setCaseLoading] = useState(true);
  const copy = portfolioContent[language];
  const caseStudy = copy.caseStudies.find((entry) => entry.id === caseId);
  const caseIndex = copy.caseStudies.findIndex((entry) => entry.id === caseId);
  const caseNumber = caseIndex >= 0 ? `00-${String(caseIndex + 1).padStart(3, "0")}` : "00-000";
  const hasRepository = isRepositoryCase(caseId);
  const labels = language === "de"
    ? { back: "Zurück zur Übersicht", environment: "Umgebung", lessons: "Labor-Fokus", tools: "Tools", scenario: "Szenario", method: "Detection-Methode", findings: "Evidenz", repository: "Repository öffnen", home: "Startseite", unavailable: "Case Study nicht gefunden", unavailableCopy: "Diese Dokumentation ist unter dieser Adresse nicht verfügbar.", menu: "Navigation öffnen", artifacts: "Evidenz", loading: "Case Study wird geladen", inPreparation: "in Vorbereitung.", notFoundMarker: "404 / FALLAKTE", architectureEyebrow: "LABOR 00 / NETZWERK · ZUORDNUNG OFFEN", architectureTitle: <>Dokumentierte Namen,<br /><i>offene Zuordnung.</i></>, architectureDescription: "Dokumentiert sind ausschließlich die Adapterbezeichnungen Custom (VMnet8) und Custom (VMnet0). Eine Zuordnung zu einzelnen VMs, Verbindungen und tatsächliche Netzreichweite sind nicht verifiziert.", networks: "DOKUMENTIERTE VMWARE-ADAPTER", topologyOpen: "VM-Zuordnung, Verbindungen und Netzreichweite sind nicht dargestellt oder bestätigt.", systems: "DOKUMENTIERTES INVENTAR · ERREICHBARKEIT OFFEN", domainMember: "Windows Client / Domänenmitglied", brandHome: "Marco Lütkemüller – Startseite", imprint: "Impressum", privacy: "Datenschutzerklärung", caseLabel: "FALLAKTE" }
    : { back: "Back to overview", environment: "Environment", lessons: "Lab focus", tools: "Tools", scenario: "Scenario", method: "Detection method", findings: "Evidence", repository: "Open repository", home: "Home", unavailable: "Case study not found", unavailableCopy: "This documentation is not available at this address.", menu: "Open navigation", artifacts: "Evidence", loading: "Loading case study", inPreparation: "in preparation.", notFoundMarker: "404 / CASE STUDY", architectureEyebrow: "LAB 00 / NETWORK · ASSIGNMENTS OPEN", architectureTitle: <>Documented labels,<br /><i>assignment unknown.</i></>, architectureDescription: "Only the adapter labels Custom (VMnet8) and Custom (VMnet0) are documented. Assignment to individual VMs, connections, and actual network reachability have not been verified.", networks: "DOCUMENTED VMWARE ADAPTERS", topologyOpen: "VM assignments, connections, and network reachability are not shown or confirmed.", systems: "DOCUMENTED INVENTORY · REACHABILITY OPEN", domainMember: "Windows client / domain member", brandHome: "Marco Lütkemüller home", imprint: "Imprint", privacy: "Privacy", caseLabel: "CASE FILE" };
  useEffect(() => { window.localStorage.setItem("marco-soc-language", language); document.documentElement.lang = language; window.dispatchEvent(new CustomEvent("portfolio-language-change", { detail: language })); }, [language]);
  useEffect(() => {
    const title = caseStudy ? `${caseStudy.title} | Marco Lütkemüller` : `${labels.unavailable} | Marco Lütkemüller`;
    const descriptionText = caseStudy?.lead ?? labels.unavailableCopy;
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = descriptionText;
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      const meta = document.querySelector<HTMLMetaElement>(selector);
      if (meta) meta.content = title;
    }
  }, [caseStudy, labels.unavailable, labels.unavailableCopy]);
  useEffect(() => { setCaseLoading(true); const timer = window.setTimeout(() => setCaseLoading(false), 260); return () => window.clearTimeout(timer); }, [caseId]);

  if (!caseStudy) {
    return <div className="signal-site case-page" lang={language}><header className="site-header"><a className="brand" href="../../" aria-label={labels.brandHome}><img src="/assets/marco-signal-logo.png" alt="" /><span><b>Marco</b><em>Lütkemüller</em></span></a></header><main className="case-missing"><p className="eyebrow"><span className="live-dot" /> {labels.notFoundMarker}</p><h1>{labels.unavailable}</h1><p>{labels.unavailableCopy}</p><a className="button button-primary" href="../../">{labels.home} <ArrowLeft size={17} /></a></main></div>;
  }

  return (
    <div className="signal-site case-page" lang={language}>
      <div className={`case-loader ${caseLoading ? "is-visible" : ""}`} aria-live="polite" aria-hidden={!caseLoading}><div><img src="/assets/marco-signal-logo.png" alt="" /><span>{labels.loading}</span><i /></div></div>
      <header className="site-header case-header">
        <a className="brand" href="../../" aria-label={labels.brandHome}><img src="/assets/marco-signal-logo.png" alt="" /><span><b>Marco</b><em>Lütkemüller</em></span></a>
        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label={labels.menu}><a href="../../#projects" onClick={() => setMenuOpen(false)}>{labels.back}</a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a></nav>
        <div className={`language-switch ${language === "en" ? "is-en" : "is-de"}`} role="group" aria-label={copy.languageSwitchLabel}><i className="language-slider" aria-hidden="true" /><button className={language === "de" ? "is-active" : ""} onClick={() => setLanguage("de")} aria-pressed={language === "de"}>DE</button><button className={language === "en" ? "is-active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={labels.menu} aria-expanded={menuOpen}><Menu size={22} /></button>
      </header>

      <main>
        <section className="case-hero">
          <a className="case-back" href="../../#projects"><ArrowLeft size={16} /> {labels.back}</a>
          <div className="case-hero-grid"><div><p className="eyebrow"><span className="live-dot" /> {caseStudy.kind}</p><h1>{caseStudy.title}</h1><p className="case-lead">{caseStudy.lead}</p><div className="case-hero-actions"><a className="button button-primary case-return-button" href="../../#projects"><ArrowLeft size={17} /> {labels.back}</a>{hasRepository && <a className="button button-quiet" href={repositoryUrl(caseId)} target="_blank" rel="noreferrer"><Github size={17} /> {labels.repository} <ExternalLink size={15} /></a>}</div></div><aside className="case-identity"><img src="/assets/marco-signal-logo.png" alt="" /><span>{labels.caseLabel} / {caseNumber}</span><i /><b>{caseNumber}</b></aside></div>
        </section>

        {caseId === "siem-implementation" && (
          <section className="room00-architecture" aria-labelledby="room00-architecture-title">
            <div className="room00-architecture-head">
              <p className="eyebrow"><span className="live-dot" /> {labels.architectureEyebrow}</p>
              <h2 id="room00-architecture-title">{labels.architectureTitle}</h2>
              <p>{labels.architectureDescription}</p>
            </div>
            <div className="room00-diagram room00-neutral">
              <section className="room00-network-list" aria-label={labels.networks}>
                <p className="room00-zone-label">{labels.networks}</p>
                <div className="room00-network-card"><strong>Custom (VMnet8)</strong></div>
                <div className="room00-network-card"><strong>Custom (VMnet0)</strong></div>
                <p className="room00-topology-note">{labels.topologyOpen}</p>
              </section>
              <section className="room00-inventory" aria-label={labels.systems}>
                <p className="room00-zone-label">{labels.systems}</p>
                <ul className="room00-inventory-list">
                  <li><strong>Kali Linux</strong><span>192.168.42.100</span></li>
                  <li><strong>Wazuh</strong><span>192.168.42.20</span></li>
                  <li><strong>DC01</strong><span>192.168.42.40</span></li>
                  <li><strong>ALICE-PC</strong><span>192.168.42.31</span></li>
                  <li><strong>BOB-PC</strong><span>192.168.42.30</span></li>
                  <li><strong>Linux01</strong><span>192.168.42.213</span></li>
                  <li><strong>FreeRADIUS</strong><span>192.168.42.131</span></li>
                </ul>
              </section>
            </div>
          </section>
        )}

        <section className="case-dossier">
          <div className="dossier-rail"><span>{caseNumber}</span><i /><b>{caseStudy.kind}</b></div>
          <div className="dossier-content"><section className="dossier-block environment-block"><span className="case-label">{labels.environment}</span><ul className="case-environment">{caseStudy.environment.map((item) => <li key={item}>{item}</li>)}</ul></section><section className="dossier-block"><span className="case-label">{caseStudy.scenarioTitle || labels.scenario}</span><p>{caseStudy.scenario}</p></section><section className="dossier-block"><span className="case-label">{caseStudy.methodTitle || labels.method}</span><p>{caseStudy.method}</p></section><section className="dossier-block highlight-block"><span className="case-label">{caseStudy.findingsTitle || labels.findings}</span><p>{caseStudy.findings}</p></section></div>
        </section>

        <section className="artifact-section"><div className="artifact-head"><p className="eyebrow"><span className="live-dot" /> {labels.artifacts}</p><h2>{labels.artifacts}<br /><i>{labels.inPreparation}</i></h2></div><EvidenceGallery items={publicEvidence[caseId] ?? []} language={language} /></section>

        <section className="case-evidence"><div><p className="eyebrow"><span className="live-dot" /> {labels.lessons}</p><ul className="case-lessons">{caseStudy.lessons.map((lesson) => <li key={lesson}><Check size={16} />{lesson}</li>)}</ul></div><aside><ShieldCheck size={27} /><span className="case-label">{labels.tools}</span><ul className="tag-list">{caseStudy.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>{hasRepository && <a className="text-link" href={repositoryUrl(caseId)} target="_blank" rel="noreferrer">{labels.repository} <ArrowUpRight size={14} /></a>}</aside></section>
      </main>
      <footer className="case-footer"><span>© 2026 Marco Lütkemüller</span><a href="../../impressum/">{labels.imprint}</a><a href="../../datenschutz/">{labels.privacy}</a><a href="../../#projects">{labels.back} <ArrowUpRight size={13} /></a></footer>
    </div>
  );
}
