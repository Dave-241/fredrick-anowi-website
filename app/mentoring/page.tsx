import type { Metadata } from "next";
import { EXAMINING, PERSON, THESES } from "@/lib/content";
import { ThesisList } from "@/components/HomeParts";
import Botanical from "@/components/Botanical";

export const metadata: Metadata = { title: "Students", description: `Master's and doctoral students supervised by ${PERSON.full}.` };

export default function Mentoring() {
  const done = THESES.filter((t) => t.status === "Completed"), going = THESES.filter((t) => t.status !== "Completed");
  return (
    <>
      <section className="ph">
        <div className="ph-plant" aria-hidden><Botanical kind="picralima" seed={6} wash="#f3b8c8" /></div>
        <p className="label rv">Students</p>
        <h1 className="rv">Growing the <em>next pharmacognosists.</em></h1>
        <p className="lead rv" data-delay="120">A postgraduate supervisor since 2019 and a Ph.D. supervisor since 2024. Each student takes one plant from the field to the bench.</p>
      </section>
      <section className="split short">
        <div className="split-l">
          <p className="label rv">Doctoral, ongoing</p>
          <h2 className="h2 rv">{going.length} Ph.D. theses <em>in progress.</em></h2>
          <p className="lead rv">Standardising a plant, testing what it does, then isolating the compounds responsible.</p>
        </div>
        <div className="split-r"><div className="rv"><ThesisList items={going} /></div></div>
      </section>
      <section className="split short" style={{ background: "var(--lemon2)" }}>
        <div className="split-l">
          <p className="label rv">Master&apos;s, completed</p>
          <h2 className="h2 rv">{done.length} M.Pharm projects, <em>all published.</em></h2>
          <p className="lead rv">All three became papers with their supervisor in 2023 and 2024.</p>
        </div>
        <div className="split-r" style={{ background: "var(--lemon)" }}><div className="rv"><ThesisList items={done} /></div></div>
      </section>
      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Examining & reviewing</p></div>
        <div className="career">{EXAMINING.map((e) => <div key={e} className="crow rv" style={{ gridTemplateColumns: "1fr" }}><h3>{e}</h3></div>)}</div>
      </section>
    </>
  );
}
