"use client";
import Link from "next/link";
import { useState } from "react";

/** "Every plant in his papers", with a search box. */
export default function PlantList({ plants }: { plants: [string, number][] }) {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();
  const list = s ? plants.filter(([p]) => p.toLowerCase().includes(s)) : plants;
  return (
    <div className="pl">
      <label className="pb-search pl-search">
        <svg viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20,20 L16,16" /></svg>
        <input placeholder={`Search ${plants.length} plants, e.g. Garcinia`} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search plants" />
        {q && <button className="pl-x" onClick={() => setQ("")} aria-label="Clear search"><svg viewBox="0 0 24 24" aria-hidden><path d="M6 6 18 18M18 6 6 18" /></svg></button>}
      </label>
      <div className="plants-list">
        {list.map(([p, n]) => <Link key={p} href={`/publications?plant=${encodeURIComponent(p)}`}>{p}<span>{n}</span></Link>)}
        {!list.length && <p className="muted">No plant called “{q.trim()}” in his papers yet.</p>}
      </div>
    </div>
  );
}
