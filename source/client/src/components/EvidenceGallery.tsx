import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import type { EvidenceItem } from "@/content/evidence";

export function EvidenceGallery({ items, language }: { items: EvidenceItem[]; language: "de" | "en" }) {
  const [selected, setSelected] = useState<EvidenceItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const labels = language === "de"
    ? { empty: "Für diese Seite sind noch keine öffentlich freigegebenen Belege hinterlegt.", source: "Quelle", category: "Kategorie", time: "Erstellt", claim: "Technische Aussage", zoom: "Bild vergrößern", open: "Artefakt öffnen", close: "Schließen", review: "Vor Veröffentlichung prüfen", pending: "Ausstehend · Nachweis fehlt" }
    : { empty: "No evidence has been cleared for publication on this page yet.", source: "Source", category: "Category", time: "Captured", claim: "Technical claim", zoom: "Enlarge image", open: "Open artifact", close: "Close", review: "Review before publication", pending: "Pending · evidence missing" };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  if (!items.length) return <p className="evidence-empty">{labels.empty}</p>;

  return <>
    <div className="evidence-gallery">
      {items.map((item) => <article className="evidence-card" key={item.id}>
        {(() => { const copy = language === "en" ? item.english : item; return <>
        {item.preview && <button className="evidence-image-button" type="button" onClick={() => setSelected(item)} aria-label={`${labels.zoom}: ${copy.title}`}><img src={item.preview} alt={copy.alt} loading="lazy" /></button>}
        {item.placeholder && <div className="evidence-placeholder" role="img" aria-label={`${copy.title}: ${labels.pending}`}><span aria-hidden="true">▧</span><strong>{labels.pending}</strong><span>{copy.title}</span></div>}
        <div className="evidence-card-body">
          <p className="evidence-id">{item.id}{item.publicationStatus === "review-required" && <span className="evidence-review">{item.placeholder ? labels.pending : labels.review}</span>}</p><h3>{copy.title}</h3>
          <dl><div><dt>{labels.source}</dt><dd>{copy.source}</dd></div><div><dt>{labels.category}</dt><dd>{copy.category}</dd></div>{item.capturedAt && <div><dt>{labels.time}</dt><dd>{item.capturedAt}</dd></div>}</dl>
          <p>{copy.caption}</p><p className="evidence-claim"><strong>{labels.claim}:</strong> {copy.claim}</p>
          {(item.artifact || item.original) && <a className="evidence-link" href={item.artifact ?? item.original} target="_blank" rel="noreferrer">{item.artifactLabel ?? labels.open} <ExternalLink size={14} /></a>}
        </div>
        </>; })()}
      </article>)}
    </div>
    {selected?.preview && <dialog ref={dialogRef} className="evidence-lightbox" aria-label={language === "en" ? selected.english.title : selected.title} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
      <button type="button" className="evidence-close" onClick={() => setSelected(null)} aria-label={labels.close}><X /></button>
      <figure onClick={(event) => event.stopPropagation()}><img src={selected.original ?? selected.preview} alt={language === "en" ? selected.english.alt : selected.alt} /><figcaption><strong>{selected.id} · {language === "en" ? selected.english.title : selected.title}</strong><span>{language === "en" ? selected.english.caption : selected.caption}</span></figcaption></figure>
    </dialog>}
  </>;
}
