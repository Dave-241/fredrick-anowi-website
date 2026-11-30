"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HERO, JOURNEY, PERSON, SPECIMENS, THESES, papersFor } from "@/lib/content";
import Botanical from "./Botanical";
import { LooseLeaf } from "./Bits";

/* ---------- hero ---------- */
function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
    const tick = () => setT(f.format(new Date()).replace(" at ", ", "));
    tick(); const id = setInterval(tick, 20000); return () => clearInterval(id);
  }, []);
  return <span className="clock" suppressHydrationWarning>{t || " "}</span>;
}

export function Hero() {
  const notes = HERO.notes;
  const spots = [[6, 30, -8], [80, 22, 6], [12, 62, 5], [84, 58, -6], [70, 80, 4], [22, 84, -4], [40, 18, 3], [58, 70, -3], [90, 40, 8]];
  return (
    <section className="hero">
      <div className="hero-meta">
        <b>{PERSON.full}.</b>
        <span className="hm-2">{HERO.kicker}.</span>
        <Clock />
        <b className="hm-4">Agulu, Anambra</b>
      </div>
      <p className="hero-kicker rv">Prof. Sir <em>Fredrick Chinedu</em></p>
      <h1 className="hero-title" aria-label={`${PERSON.full}, ${PERSON.title}`}>
        {"ANOWI".split("").map((c, i) => <span key={i} style={{ ["--i" as any]: i }}>{c}</span>)}
      </h1>
      <div className="hero-sprig" aria-hidden><Botanical kind="sprig" seed={11} wash="#cfe9a8" /></div>
      <div className="hero-portrait" data-par="0.06">
        <img src="/img/portrait-cut.webp" alt={PERSON.full} width={1091} height={862} fetchPriority="high" />
      </div>
      {notes.map((n, i) => (
        <span key={n} className="note" style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%`, ["--r" as any]: `${spots[i][2]}deg`, ["--d" as any]: `${0.6 + i * 0.12}s` }}>{n}</span>
      ))}
      {[["8%", "38%", "#a9e6b0", 0.5, 0], ["86%", "14%", "#d6ec8f", 0.8, 1], ["74%", "64%", "#ffe27a", 0.35, 2], ["16%", "74%", "#9fdcf0", 0.65, 3]].map(([l, t, h, p, i]) => (
        <div key={String(i)} className="leaf-float" style={{ left: l as string, top: t as string, ["--k" as any]: i }} data-par={String(p)}><LooseLeaf hue={h as string} /></div>
      ))}
      <div className="hero-foot">
        <p className="hero-lead rv" data-delay="200">{HERO.lead}</p>
        <div className="scroll-cue" aria-hidden><span>s</span><span>c</span><span>r</span><span>o</span><span>l</span><span>l</span><i /></div>
      </div>
    </section>
  );
}

/* ---------- the trail (after Ironhill) ---------- */
export function Trail() {
  const sec = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [k, setK] = useState(0);
  const n = JOURNEY.length;
  const pts = JOURNEY.map((_, i) => ({ x: i % 2 ? 72 : 28, y: ((i + 0.5) / n) * 100 }));
  // a wandering trail through the milestones: S-curves with a little wobble, like a path on a map
  let d = `M50,0 C50,${pts[0].y * 0.6} ${pts[0].x},${pts[0].y * 0.3} ${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], b = pts[i], dy = b.y - a.y, w = i % 2 ? 7 : -7;
    d += ` C${a.x},${a.y + dy * 0.45} ${(a.x + b.x) / 2 + w},${a.y + dy * 0.35} ${(a.x + b.x) / 2},${a.y + dy * 0.5}`;
    d += ` S${b.x},${b.y - dy * 0.45} ${b.x},${b.y}`;
  }
  d += ` C${pts[n - 1].x},${pts[n - 1].y + 4} 50,96 50,100`;

  useEffect(() => {
    const el = sec.current!, p = path.current!;
    const f = () => {
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      p.style.strokeDashoffset = `${1 - v}`;
      setK(v);
    };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);

  return (
    <div className="trail" ref={sec} style={{ ["--n" as any]: n }}>
      <svg className="trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d={d} className="trail-ghost" vectorEffect="non-scaling-stroke" />
        <path ref={path} d={d} className="trail-line" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" />
      </svg>
      {JOURNEY.map((j, i) => (
        <div key={j.year} className={`stop ${i % 2 ? "r" : "l"}${k * 100 > pts[i].y - 4 ? " on" : ""}`} style={{ top: `${pts[i].y}%`, left: `${pts[i].x}%` }}>
          <span className="stop-dot" />
          <div className="stop-card">
            <span className="stop-yr">{j.year}</span>
            <h3>{j.title}</h3>
            <p>{j.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- specimens: pinned on desktop, stacked on phones ---------- */
function SlideCard({ code, latin, count }: { code: string; latin: string; count: number }) {
  return (
    <div className="slide">
      <div className="slide-top"><span>{code}</span><b>A</b></div>
      <div className="slide-win"><Botanical kind="sprig" seed={code.length * 3} wash="#55663b" /></div>
      <div className="slide-name">{latin}</div>
      <div className="slide-n">{count} {count === 1 ? "paper" : "papers"}</div>
    </div>
  );
}

function SpecimenText({ s, i }: { s: (typeof SPECIMENS)[number]; i: number }) {
  const n = papersFor(s.latin).length;
  return (
    <>
      <p className="label">Specimen {String(i + 1).padStart(2, "0")} · {s.family}</p>
      <h3 className="sp-name"><i>{s.latin}</i></h3>
      {s.common && <p className="sp-common">{s.common}</p>}
      <p className="sp-text">{s.text}</p>
      <div className="sp-tags">{s.tested.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <Link className="btn" href={`/publications?plant=${encodeURIComponent(s.latin)}`}><span>See the {n} {n === 1 ? "paper" : "papers"}</span><i>→</i></Link>
    </>
  );
}

export function Specimens() {
  const sec = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const el = sec.current!;
    const f = () => {
      const r = el.getBoundingClientRect();
      const v = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      setCur(Math.floor(v * SPECIMENS.length));
    };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  const go = (i: number) => {
    const el = sec.current!; const top = el.getBoundingClientRect().top + scrollY;
    const y = top + ((i + 0.5) / SPECIMENS.length) * (el.offsetHeight - innerHeight);
    const l = (window as any).__lenis; l ? l.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" });
  };
  const s = SPECIMENS[cur];
  return (
    <>
      <section className="specs" ref={sec} style={{ ["--n" as any]: SPECIMENS.length }} aria-label="Plants he studies">
        <div className="specs-pin">
          <div className="specs-art">
            {SPECIMENS.map((x, i) => (
              <div key={x.id} className={`specs-plate${i === cur ? " on" : ""}`}><Botanical kind={x.kind} seed={i + 2} wash={x.wash} label={`Drawing of ${x.latin}`} /></div>
            ))}
            <div className="specs-slide" key={s.id}><SlideCard code={s.code} latin={s.latin} count={papersFor(s.latin).length} /></div>
          </div>
          <div className="specs-copy" key={s.id}><SpecimenText s={s} i={cur} /></div>
          <div className="specs-dots" role="tablist" aria-label="Choose a plant">
            {SPECIMENS.map((x, i) => <button key={x.id} className={i === cur ? "on" : ""} onClick={() => go(i)} aria-label={x.latin} />)}
          </div>
        </div>
      </section>
      <section className="specs-m" aria-label="Plants he studies">
        {SPECIMENS.map((x, i) => (
          <article key={x.id} className="spm rv">
            <div className="spm-art"><Botanical kind={x.kind} seed={i + 2} wash={x.wash} label={`Drawing of ${x.latin}`} /></div>
            <div className="spm-copy"><SpecimenText s={x} i={i} /></div>
          </article>
        ))}
      </section>
    </>
  );
}

/* ---------- students: a list that opens like readily's audit card ---------- */
export function ThesisList({ items = THESES }: { items?: typeof THESES }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="tlist">
      {items.map((t, i) => (
        <div key={t.title} className={`ti${open === i ? " open" : ""}`}>
          <button className="ti-h" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <i className="ti-chev" aria-hidden>⌄</i>
            <span className="ti-plant"><em>{t.plant}</em></span>
            <span className={`pill ${t.status === "Completed" ? "done" : "grow"}`}><b />{t.status}</span>
          </button>
          <div className="ti-b"><div>
            <p className="ti-t">{t.title}</p>
            <p className="ti-m">{t.level} · {t.student} · {t.year}</p>
          </div></div>
        </div>
      ))}
    </div>
  );
}
