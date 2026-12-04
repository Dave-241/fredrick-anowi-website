"use client";
import { useEffect, useState } from "react";
import { PUBS, areaOf, citation, pubLink, pubPath, type Pub } from "@/lib/content";
import { Arrow } from "./Bits";

export function Authors({ s }: { s: string }) {
  const parts = s.split(/(,|;|\band\b)/);
  return <>{parts.map((p, i) => (/anowi|chinedu fred/i.test(p) ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}</>;
}

/** Shared slide-up sheet. */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const l = (window as any).__lenis;
    if (open) { l?.stop(); document.documentElement.classList.add("sheet-open"); }
    else { l?.start(); document.documentElement.classList.remove("sheet-open"); }
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open, onClose]);
  return (
    <div className={`sheet-wrap${open ? " open" : ""}`} aria-hidden={!open}>
      <div className="sheet-shade" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" data-lenis-prevent>
        <button className="sheet-x" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </div>
  );
}

/** Anything with data-pub="<n>" opens that paper here. */
export default function PaperSheet() {
  const [p, setP] = useState<Pub | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-pub]");
      if (!el) return;
      const pub = PUBS.find((x) => x.n === Number(el.dataset.pub));
      if (!pub) return;
      e.preventDefault();
      setP(pub); setCopied(false); setOpen(true); setLoading(true);
      setTimeout(() => setLoading(false), 650);
    };
    const k = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-pub]");
      if (el) el.click();
    };
    document.addEventListener("click", h);
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("click", h); document.removeEventListener("keydown", k); };
  }, []);

  const area = p ? areaOf(p) : null;
  return (
    <Sheet open={open} onClose={() => setOpen(false)}>
      {p && (loading ? (
        <div className="sheet-load"><span className="spin" /><span className="label">Opening the paper…</span></div>
      ) : (
        <div className="sheet-body">
          <div className="sheet-tags">
            <span className="tag big">{p.year}</span>
            {area && <span className="tag lemon">{area.label}</span>}
            {p.plant && <span className="tag sage"><i>{p.plant}</i></span>}
            {p.first && <span className="tag">First author</span>}
            {p.cites > 0 && <span className="tag sky">{p.cites} citations</span>}
          </div>
          <h2>{p.title}</h2>
          <p className="sheet-au"><Authors s={p.authors} /></p>
          <dl className="sheet-dl">
            <div><dt>{p.kind === "conference" ? "Conference" : "Journal"}</dt><dd><i>{p.journal || "—"}</i></dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            {p.doi && <div><dt>DOI</dt><dd>{p.doi}</dd></div>}
          </dl>
          <div className="sheet-cite">
            <div className="label">Cite this paper</div>
            <p>{citation(p)}</p>
            <button className="btn ghost" onClick={() => { navigator.clipboard?.writeText(citation(p)); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>
              <span>{copied ? "Copied ✓" : "Copy citation"}</span>
            </button>
          </div>
          <div className="sheet-actions">
            <a className="btn big" href={pubLink(p)} target="_blank" rel="noreferrer"><span>{p.doi ? "Open the full paper" : "Find it on Google Scholar"}</span><Arrow d="up-right" /></a>
            {p.doi && <a className="btn ghost" href={`https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`} target="_blank" rel="noreferrer"><span>Google Scholar</span></a>}
            <a className="btn ghost" href={pubPath(p)}><span>Paper page</span></a>
          </div>
        </div>
      ))}
    </Sheet>
  );
}
