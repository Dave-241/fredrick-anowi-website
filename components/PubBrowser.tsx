"use client";
import { useEffect, useMemo, useState } from "react";
import { AREAS, PUBS } from "@/lib/content";
import { Authors } from "./PaperSheet";
import { Arrow } from "./Bits";

const YEARS = (() => {
  const c = PUBS.reduce<Record<number, number>>((a, p) => { a[p.year] = (a[p.year] || 0) + 1; return a; }, {});
  const lo = Math.min(...PUBS.map((p) => p.year)), hi = Math.max(...PUBS.map((p) => p.year));
  return Array.from({ length: hi - lo + 1 }, (_, i) => [lo + i, c[lo + i] || 0] as [number, number]);
})();
const MAXY = Math.max(...YEARS.map(([, n]) => n));
const PLANTS = Object.entries(PUBS.reduce<Record<string, number>>((a, p) => { if (p.plant) a[p.plant] = (a[p.plant] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

export default function PubBrowser() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("all");
  const [plant, setPlant] = useState("");
  const [year, setYear] = useState(0);
  const [first, setFirst] = useState(false);
  const [sort, setSort] = useState<"new" | "cited">("new");
  const [open, setOpen] = useState(false);

  // /publications?plant=Nauclea%20latifolia&area=malaria&year=2014
  useEffect(() => {
    const u = new URLSearchParams(location.search);
    if (u.get("plant")) setPlant(u.get("plant")!);
    if (u.get("area")) setArea(u.get("area")!);
    if (u.get("year")) setYear(Number(u.get("year")));
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("sheet-open", open);
    const l = (window as any).__lenis; if (l) open ? l.stop() : l.start();
    return () => { document.documentElement.classList.remove("sheet-open"); (window as any).__lenis?.start(); };
  }, [open]);

  const match = (p: (typeof PUBS)[number], skip?: string) => {
    const s = q.trim().toLowerCase();
    return (skip === "area" || area === "all" || p.area === area) && (!first || p.first) && (skip === "plant" || !plant || p.plant === plant) &&
      (skip === "year" || !year || p.year === year) && (!s || `${p.title} ${p.journal} ${p.authors} ${p.year} ${p.plant}`.toLowerCase().includes(s));
  };
  const list = useMemo(() => PUBS.filter((p) => match(p)).sort((a, b) => (sort === "cited" ? b.cites - a.cites || b.year - a.year : b.year - a.year || a.n - b.n)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, area, first, plant, year, sort]);
  const areaCount = (id: string) => PUBS.filter((p) => match(p, "area") && (id === "all" || p.area === id)).length;

  const chips: { k: string; label: React.ReactNode; clear: () => void }[] = [];
  if (area !== "all") chips.push({ k: "a", label: AREAS.find((a) => a.id === area)?.label, clear: () => setArea("all") });
  if (plant) chips.push({ k: "p", label: <i>{plant}</i>, clear: () => setPlant("") });
  if (year) chips.push({ k: "y", label: year, clear: () => setYear(0) });
  if (first) chips.push({ k: "f", label: "First author", clear: () => setFirst(false) });
  if (q.trim()) chips.push({ k: "q", label: `“${q.trim()}”`, clear: () => setQ("") });
  const reset = () => { setArea("all"); setPlant(""); setYear(0); setFirst(false); setQ(""); setSort("new"); };

  let lastYear = 0;
  return (
    <div className="pb">
      <aside className={`pb-side${open ? " open" : ""}`} aria-label="Filter papers">
        <div className="pb-side-in">
          <div className="pb-side-top"><span className="label">Filter papers</span><button className="pb-x" onClick={() => setOpen(false)} aria-label="Close filters"><svg viewBox="0 0 24 24" aria-hidden><path d="M6 6 18 18M18 6 6 18" /></svg></button></div>

          <label className="pb-search">
            <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20,20 L16,16" /></svg>
            <input placeholder="Plant, title, journal, co-author" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search papers" />
          </label>

          <div className="pb-g">
            <span className="label">Topic</span>
            <div className="pb-topics">
              {[{ id: "all", label: "All topics" }, ...AREAS].map((a) => (
                <button key={a.id} className={`pb-topic a-${a.id}${area === a.id ? " on" : ""}`} onClick={() => setArea(a.id)}>
                  <span className="pb-sw" aria-hidden />{a.label}<b>{areaCount(a.id)}</b>
                </button>
              ))}
            </div>
          </div>

          <div className="pb-g">
            <div className="pb-g-h"><span className="label">Year</span>{year > 0 && <button className="pb-clear" onClick={() => setYear(0)}>Any year</button>}</div>
            <div className="pb-years" role="group" aria-label="Year">
              {YEARS.map(([y, n]) => (
                <button key={y} disabled={!n} className={`pb-yr${year === y ? " on" : ""}${year && year !== y ? " dim" : ""}`} onClick={() => setYear(year === y ? 0 : y)} style={{ ["--h" as any]: n / MAXY }} aria-label={`${y}: ${n} papers`} title={`${y}: ${n} papers`}>
                  <i />
                </button>
              ))}
            </div>
            <div className="pb-years-ax"><span>{YEARS[0][0]}</span><span>{year || ""}</span><span>{YEARS[YEARS.length - 1][0]}</span></div>
          </div>

          <div className="pb-g">
            <span className="label">Plant</span>
            <select className="pb-select" value={plant} onChange={(e) => setPlant(e.target.value)} aria-label="Plant">
              <option value="">Any plant ({PLANTS.length})</option>
              {PLANTS.map(([p, n]) => <option key={p} value={p}>{p} · {n}</option>)}
            </select>
          </div>

          <div className="pb-g">
            <span className="label">Show</span>
            <div className="pb-seg" role="group" aria-label="Sort">
              <button className={sort === "new" ? "on" : ""} onClick={() => setSort("new")}>Newest</button>
              <button className={sort === "cited" ? "on" : ""} onClick={() => setSort("cited")}>Most cited</button>
            </div>
            <button className={`pb-switch${first ? " on" : ""}`} onClick={() => setFirst(!first)} aria-pressed={first}><span aria-hidden><i /></span>Only papers where he is first author</button>
          </div>

          <div className="pb-side-foot">
            <button className="pb-reset" onClick={reset}>Reset</button>
            <button className="btn pb-done" onClick={() => setOpen(false)}>Show {list.length} papers<Arrow /></button>
          </div>
        </div>
      </aside>
      <div className="pb-scrim" onClick={() => setOpen(false)} aria-hidden />

      <div className="pb-main">
        <div className="pb-bar">
          <div className="pb-count"><b>{list.length}</b> <span>of {PUBS.length} papers</span></div>
          <div className="pb-chips">
            {chips.map((c) => <button key={c.k} className="chip on" onClick={c.clear}>{c.label} <span aria-hidden>×</span></button>)}
            {chips.length > 1 && <button className="pb-clear" onClick={reset}>Clear all</button>}
          </div>
          <button className="pb-open" onClick={() => setOpen(true)}>Filters{chips.length > 0 && <b>{chips.length}</b>}</button>
        </div>

        <div className="pub-list">
          {list.map((p) => {
            const showYear = sort === "new" && p.year !== lastYear; lastYear = p.year;
            const a = AREAS.find((x) => x.id === p.area);
            return (
              <article key={p.n} className="pub" data-pub={p.n} tabIndex={0} role="button" aria-label={`Open: ${p.title}`}>
                <div className="pub-yr">{showYear || sort === "cited" ? p.year : ""}</div>
                <div className="pub-main">
                  <div className="pub-tags">{a && <span className={`pub-area a-${a.id}`}>{a.label}</span>}{p.plant && <span className="pub-plant"><i>{p.plant}</i></span>}</div>
                  <h3>{p.title}</h3>
                  <div className="pub-au"><Authors s={p.authors} /></div>
                  <div className="pub-jr"><i>{p.journal}</i>{p.cites > 0 && <span className="pub-c">· {p.cites} citations</span>}</div>
                </div>
                <span className="pub-read"><span>Read</span><Arrow d="up-right" /></span>
              </article>
            );
          })}
          {!list.length && <div className="pb-none"><p>No papers match those filters.</p><button className="btn" onClick={reset}>Show all papers<Arrow /></button></div>}
        </div>
      </div>
    </div>
  );
}
