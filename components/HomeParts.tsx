"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HERO, JOURNEY, PERSON, SPECIMENS, THESES, papersFor } from "@/lib/content";
import Botanical from "./Botanical";
import { Arrow, ArrowSvg, LooseLeaf } from "./Bits";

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
  return (
    <section className="hero">
      <div className="hero-meta">
        <b>{PERSON.full}</b>
        <span className="hm-2">{HERO.kicker}</span>
        <Clock />
        <b className="hm-4">Agulu, Anambra</b>
      </div>
      <p className="hero-kicker">Prof. Sir <em>Fredrick Chinedu</em></p>
      <h1 className="hero-title" data-par="-0.08"><span className="sr-only">Prof. Sir Fredrick Chinedu </span>ANOWI<span className="sr-only">, {PERSON.title}</span></h1>
      <div className="hero-sprig" aria-hidden><Botanical kind="sprig" seed={11} wash="#cfe9a8" /></div>
      <div className="hero-portrait">
        <img src="/img/portrait-cut.webp" alt={PERSON.full} width={1091} height={862} fetchPriority="high" />
      </div>
      <div className="leaf-float l1" data-par="0.5" aria-hidden><LooseLeaf hue="#a9e6b0" /></div>
      <div className="leaf-float l2" data-par="0.7" aria-hidden><LooseLeaf hue="#ffe27a" /></div>
      <div className="hero-foot">
        <p className="hero-lead">{HERO.lead}</p>
      </div>
    </section>
  );
}

/** Where he works, drawn like a map reading. */
export function Coords() {
  return (
    <div className="coords">
      <div className="c-cell"><small>Latitude</small><b>{PERSON.coords[0]}</b></div>
      <svg className="compass" viewBox="0 0 100 100" aria-hidden data-par="0.6">
        <circle cx="50" cy="50" r="46" />
        <circle cx="50" cy="50" r="34" className="thin" />
        {Array.from({ length: 24 }, (_, i) => <line key={i} x1="50" y1="6" x2="50" y2={i % 6 ? 10 : 14} transform={`rotate(${i * 15} 50 50)`} />)}
        <path d="M50,16 L57,50 L50,84 L43,50 Z" className="needle" />
        <path d="M50,16 L57,50 L43,50 Z" className="north" />
        <text x="50" y="30" textAnchor="middle">N</text>
      </svg>
      <div className="c-cell"><small>Longitude</small><b>{PERSON.coords[1]}</b></div>
      <p className="c-place">Faculty of Pharmaceutical Sciences · Agulu, Anambra State</p>
    </div>
  );
}

/* ---------- the trail (after Ironhill) ---------- */
export function Trail() {
  const sec = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [k, setK] = useState(0);
  const n = JOURNEY.length;
  const pts = JOURNEY.map((_, i) => ({ x: i % 2 ? 63 : 37, y: ((i + 0.5) / n) * 100 }));
  // a smooth trail that swings from one milestone to the next
  let d = `M50,0 C50,${pts[0].y * 0.6} ${pts[0].x},${pts[0].y * 0.4} ${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], b = pts[i], dy = b.y - a.y;
    d += ` C${a.x},${a.y + dy * 0.55} ${b.x},${b.y - dy * 0.55} ${b.x},${b.y}`;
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
    <div className="trail" ref={sec} style={{ ["--n" as any]: n, ["--k" as any]: k }}>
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

/* ---------- specimens: a staggered wall of herbarium sheets ---------- */
export function SpecimenGrid() {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className={`herbs${all ? " all" : ""}`}>
        {SPECIMENS.map((x, i) => {
          const n = papersFor(x.latin).length;
          return (
            <Link key={x.id} href={`/publications?plant=${encodeURIComponent(x.latin)}`} className={`hs rv c${i % 3}`} data-delay={String((i % 3) * 90)} style={{ ["--wash" as any]: x.wash }}>
              <div className="hs-img">
                {x.photo ? <img src={x.photo} alt={`${x.latin}`} loading="lazy" /> : <div className="hs-draw bt-wrap"><Botanical kind={x.kind} seed={i + 2} wash={x.wash} label={`Drawing of ${x.latin}`} /></div>}
                <span className="hs-tape" aria-hidden />
                <span className="hs-no">No. {String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="hs-label">
                <p className="hs-fam">{x.family}{x.common ? ` · ${x.common}` : ""}</p>
                <h3><i>{x.latin}</i></h3>
                <p className="hs-text">{x.text}</p>
                <div className="hs-tags">{x.tested.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <span className="hs-go">See the {n} {n === 1 ? "paper" : "papers"}<Arrow /></span>
              </div>
            </Link>
          );
        })}
      </div>
      <button className={`btn ghost hs-more${all ? " open" : ""}`} onClick={() => setAll(!all)} aria-expanded={all}>
        <span>{all ? "Show fewer plants" : `See all ${SPECIMENS.length} plants`}</span><Arrow d={all ? "up" : "down"} />
      </button>
      <p className="credits">
        Plant photos: {SPECIMENS.filter((x) => x.credit).map((x, i, a) => (
          <span key={x.id}><a href={x.creditUrl} target="_blank" rel="noreferrer"><i>{x.latin}</i>, {x.credit!.replace(/^Photo: /, "")}</a>{i < a.length - 1 ? "; " : ". "}</span>
        ))}
        <i>Buchholzia coriacea</i> drawn for this site.
      </p>
    </>
  );
}

/* ---------- students ---------- */
export function StudentCards() {
  return (
    <div className="stc">
      {THESES.map((t, i) => (
        <Link key={t.slug} href={`/mentoring/${t.slug}`} className={`stc-card rv ${t.status === "Completed" ? "done" : "grow"}`} data-delay={String((i % 3) * 80)}>
          <div className="stc-top">
            <span className={`pill ${t.status === "Completed" ? "done" : "grow"}`}><b />{t.status === "Completed" ? "Completed · published" : "In progress"}</span>
            <span className="stc-lv">{t.level}</span>
          </div>
          <h3><i>{t.plant}</i></h3>
          <p className="stc-t">{t.title}</p>
          <p className="stc-who">{t.student} · {t.year}</p>
          <span className="stc-go">Read about this thesis<Arrow /></span>
        </Link>
      ))}
      <Link href="/mentoring" className="btn ghost stc-all"><span>See all students</span><Arrow /></Link>
    </div>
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
            <i className="ti-chev" aria-hidden><ArrowSvg d="down" /></i>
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
