"use client";
import { useEffect, useMemo, useState } from "react";
import { AREAS, PUBS } from "@/lib/content";
import { Authors } from "./PaperSheet";

export default function PubBrowser() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("all");
  const [plant, setPlant] = useState("");
  const [first, setFirst] = useState(false);
  const [sort, setSort] = useState<"new" | "cited">("new");
  const [open, setOpen] = useState(false);

  // /publications?plant=Nauclea%20latifolia or ?area=malaria
  useEffect(() => {
    const u = new URLSearchParams(location.search);
    if (u.get("plant")) setPlant(u.get("plant")!);
    if (u.get("area")) setArea(u.get("area")!);
  }, []);

  const active = (area !== "all" ? 1 : 0) + (first ? 1 : 0) + (plant ? 1 : 0) + (sort === "cited" ? 1 : 0);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return PUBS.filter((p) =>
      (area === "all" || p.area === area) && (!first || p.first) && (!plant || p.plant === plant) &&
      (!s || `${p.title} ${p.journal} ${p.authors} ${p.year} ${p.plant}`.toLowerCase().includes(s))
    ).sort((a, b) => (sort === "cited" ? b.cites - a.cites || b.year - a.year : b.year - a.year || a.n - b.n));
  }, [q, area, first, plant, sort]);

  let lastYear = 0;
  return (
    <div className="pubs">
      <div className={`filters${open ? " open" : ""}`}>
        <div className="f-row">
          <input placeholder="Search a plant, a title, a journal or a co-author" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search papers" />
          <button className={`f-toggle${active ? " has" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="pub-chips">
            <span>{open ? "Close" : "Filters"}</span>{active > 0 && !open && <b>{active}</b>}<i aria-hidden>{open ? "×" : "+"}</i>
          </button>
        </div>
        <div className="f-chips" id="pub-chips">
          <button className={`chip${area === "all" ? " on" : ""}`} onClick={() => setArea("all")}>All</button>
          {AREAS.map((a) => <button key={a.id} className={`chip${area === a.id ? " on" : ""}`} onClick={() => setArea(a.id)}>{a.label}</button>)}
          <span className="f-sep" />
          <button className={`chip${first ? " on" : ""}`} onClick={() => setFirst(!first)}>First author</button>
          <button className={`chip${sort === "cited" ? " on" : ""}`} onClick={() => setSort(sort === "cited" ? "new" : "cited")}>Most cited first</button>
          {plant && <button className="chip on" onClick={() => setPlant("")}><i>{plant}</i> ×</button>}
        </div>
        <span className="label f-count">{list.length} of {PUBS.length} papers</span>
      </div>

      <div className="pub-list">
        {list.map((p) => {
          const showYear = sort === "new" && p.year !== lastYear; lastYear = p.year;
          return (
            <article key={p.n} className="pub" data-pub={p.n} tabIndex={0} role="button" aria-label={`Open: ${p.title}`}>
              <div className="pub-yr">{showYear || sort === "cited" ? p.year : ""}</div>
              <div className="pub-main">
                <h3>{p.title}</h3>
                <div className="pub-au"><Authors s={p.authors} /></div>
                <div className="pub-jr"><i>{p.journal}</i>{p.cites > 0 && <span className="pub-c">· {p.cites} citations</span>}</div>
              </div>
              <span className="pub-read"><span>Read</span><i>↗</i></span>
            </article>
          );
        })}
        {!list.length && <p className="muted pad">No papers match that search.</p>}
      </div>
    </div>
  );
}
