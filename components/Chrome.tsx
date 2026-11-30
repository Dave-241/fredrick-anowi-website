"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, PERSON } from "@/lib/content";
import Logo, { Seal } from "./Logo";
import Botanical from "./Botanical";
import Landscape from "./Landscape";

export function TopBar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = useRef<HTMLDivElement>(null);
  const blob = useRef<HTMLSpanElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const l = (window as any).__lenis;
    if (l) open ? l.stop() : l.start();
  }, [open]);
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".nav");
    if (!nav) return;
    const set = () => document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(nav, { box: "border-box" });
    nav.addEventListener("transitionend", set);
    return () => { ro.disconnect(); nav.removeEventListener("transitionend", set); };
  }, []);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const isOn = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const moveTo = (el: HTMLElement | null) => {
    const b = blob.current, box = links.current;
    if (!b || !box || !el) { if (b) b.style.opacity = "0"; return; }
    const r = el.getBoundingClientRect(), br = box.getBoundingClientRect();
    b.style.opacity = "1"; b.style.width = `${r.width}px`; b.style.transform = `translateX(${r.left - br.left}px)`;
  };
  const resetBlob = () => moveTo(links.current?.querySelector<HTMLElement>("a.on") ?? null);
  useEffect(() => { const t = setTimeout(resetBlob, 80); return () => clearTimeout(t); });

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <Link href="/" className="nav-logo" aria-label={`${PERSON.short}, home`}><Logo /></Link>
        <div className="nav-links" ref={links} onMouseLeave={resetBlob}>
          <span className="nav-blob" ref={blob} aria-hidden />
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""} onMouseEnter={(e) => moveTo(e.currentTarget)}>{n.label}</Link>
          ))}
        </div>
        <div className="nav-right">
          <a className="nav-cta" href={`mailto:${PERSON.email}`}><span>Write to him</span><i>→</i></a>
          <button className={`burger${open ? " x" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`menu${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="menu-plant" aria-hidden><Botanical kind="nauclea" seed={4} wash="#3d4d2c" /></div>
        <nav className="menu-links">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""} style={{ transitionDelay: open ? `${0.1 + i * 0.05}s` : "0s" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <div className="menu-pills">
            <a href={PERSON.scholar} target="_blank" rel="noreferrer">Google Scholar ↗</a>
            <a href={PERSON.orcid} target="_blank" rel="noreferrer">ORCID ↗</a>
            <a href={PERSON.scopus} target="_blank" rel="noreferrer">Scopus ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-sky"><Landscape scene="valley" /></div>
      <div className="foot-card">
        <div className="foot-cta">
          <p className="foot-big">A plant you want tested,<br />a thesis to supervise,<br /><em>a question about either?</em></p>
          <a className="btn big foot-send" href={`mailto:${PERSON.email}`}><span>Send him an email</span><i>↗</i></a>
        </div>
        <div className="foot-grid">
          <div className="foot-id">
            <Seal size={64} />
            <p>{PERSON.full}<br />{PERSON.title}<br />{PERSON.faculty}<br />{PERSON.uni}</p>
          </div>
          <div>
            <div className="label">Pages</div>
            <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <div className="label">Find his work</div>
            <ul>
              <li><a href={PERSON.scholar} target="_blank" rel="noreferrer">Google Scholar ↗</a></li>
              <li><a href={PERSON.orcid} target="_blank" rel="noreferrer">ORCID ↗</a></li>
              <li><a href={PERSON.scopus} target="_blank" rel="noreferrer">Scopus ↗</a></li>
              <li><a href={PERSON.unizik} target="_blank" rel="noreferrer">UNIZIK profile ↗</a></li>
              <li><a href={PERSON.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            </ul>
          </div>
          <div>
            <div className="label">Write</div>
            <ul>
              <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
              <li>{PERSON.place}</li>
              <li className="muted">{PERSON.coords.join(" · ")}</li>
            </ul>
          </div>
        </div>
        <div className="foot-giant" aria-hidden>Anowi</div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {PERSON.full}</span>
          <button className="totop" onClick={() => { const l = (window as any).__lenis; l ? l.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

/** First-visit loader (after Ironhill): a counter and a sprouting seedling. */
export function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (done) { const t = setTimeout(() => setGone(true), 1200); return () => clearTimeout(t); }
  }, [done]);
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("seen"); sessionStorage.setItem("seen", "1"); } catch {}
    if (seen) { setDone(true); setGone(true); return; }
    const t0 = performance.now(), dur = 1700;
    let id = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setN(Math.round(100 * (1 - Math.pow(1 - k, 2.2))));
      if (k < 1) id = requestAnimationFrame(step); else setTimeout(() => setDone(true), 250);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, []);
  if (gone) return null;
  return (
    <div className={`pre${done ? " out" : ""}`} aria-hidden>
      <div className="pre-n">{String(n).padStart(3, "0")}</div>
      <svg className="pre-sprout" viewBox="0 0 120 160" style={{ ["--k" as any]: n / 100 }}>
        <path d="M60,158 C58,120 64,90 60,40" />
        <path d="M60,104 C40,96 26,80 24,62 C42,66 56,80 60,104 Z" />
        <path d="M61,80 C78,70 92,56 96,36 C76,40 64,56 61,80 Z" />
        <path d="M60,44 C52,30 54,16 62,6 C70,18 68,32 60,44 Z" />
        <path d="M30,158 L90,158" />
      </svg>
      <p className="pre-t">{PERSON.full}</p>
    </div>
  );
}
