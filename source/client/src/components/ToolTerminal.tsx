import { portfolioContent } from "@/content/portfolioContent";
import Reveal from "@/components/Reveal";

type Copy = typeof portfolioContent.de | typeof portfolioContent.en;

export default function ToolTerminal({ copy }: { copy: Copy }) {
  const t = copy.tools;
  // Tool lines are reports on what runs in the lab, taken from the CV skill panels + stack.
  // Planned roadmap cases (00-003..00-006) are not presented as executed work.
  const lines: Array<{ tag: string; text: string; planned?: boolean }> = [
    ...copy.cv.skills.map((s) => ({ tag: t.ok, text: `${s.title} — ${s.detail}` })),
    ...copy.stack.map((tool) => ({ tag: t.ok, text: `platform // ${tool}` })),
    { tag: t.planned, text: "FALLAKTE 00-003..00-006 // AD lateral movement · brute force · PowerShell · ransomware behaviour", planned: true },
  ];
  return (
    <section id="tools" className="dossier-section toolterm-section" aria-labelledby="tools-title">
      <div className="section-heading">
        <div className="section-marker"><span>03</span><img className="section-node" src="/assets/marco-signal-logo.png" alt="" /><i /><strong>{t.marker}</strong></div>
        <div><h2 id="tools-title">{t.heading[0]}<br /><i>{t.heading[1]}</i></h2><p>{t.intro}</p></div>
      </div>
      <Reveal fromLeft>
        <div className="toolterm" role="log" aria-label={`${t.marker}: tools.txt`}>
          <div className="toolterm-bar">
            <span className="terminal-lights" aria-hidden="true"><i /><i /><i /></span>
            <span>marco@soc-lab: ~/lab</span>
            <span>{t.ok} session</span>
          </div>
          <div className="toolterm-body">
            <p className="toolterm-command">{t.prompt}</p>
            {lines.map((line, i) => (
              <p key={`${line.text}-${i}`} className={`toolterm-line${line.planned ? " is-planned" : ""}`}>
                <b>{line.tag}</b> {line.text}
              </p>
            ))}
            <p className="toolterm-command toolterm-cursor">marco@soc-lab:~$ <span aria-hidden="true">▊</span></p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
