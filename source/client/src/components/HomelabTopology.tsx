import { ArrowUpRight } from "lucide-react";
import { portfolioContent } from "@/content/portfolioContent";
import Reveal from "@/components/Reveal";
import SceneMount from "@/scene/SceneMount";

type Copy = typeof portfolioContent.de | typeof portfolioContent.en;

export default function HomelabTopology({ copy }: { copy: Copy }) {
  const t = copy.topology;
  return (
    <section id="homelab" className="dossier-section topo-section" aria-labelledby="topology-title">
      <div className="section-heading">
        <div className="section-marker"><span>02</span><img className="section-node" src="/assets/marco-signal-logo.png" alt="" /><i /><strong>{t.marker}</strong></div>
        <div><h2 id="topology-title">{t.heading[0]}<br /><i>{t.heading[1]}</i></h2><p>{t.intro}</p></div>
      </div>
      <Reveal>
        <figure className="topo-frame">
          <SceneMount loader={() => import("@/scene/TopologyScene")} className="r3f-topology" />
          <figcaption className="topo-frame-head">
            <span>{t.placeholder}</span>
            <span aria-hidden="true">LAB-00 // 192.168.42.0/24</span>
          </figcaption>
          <div className="topo-grid" aria-hidden="true">
            {t.nodes.map(([name, role, ip]) => (
              <div className={`topo-node${name === "WAZUH" ? " is-siem" : ""}`} key={name}>
                <strong>{name}</strong>
                <span>{role}</span>
                <code>{ip}</code>
              </div>
            ))}
          </div>
          <div className="topo-caption">
            <p>{t.caption}</p>
            <a href="/case-studies/lab-00-foundation/#2-umgebung--technische-baseline">{t.openCase} <ArrowUpRight size={14} /></a>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}
