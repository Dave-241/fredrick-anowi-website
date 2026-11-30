import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, METHOD, PUBS, SPECIMENS, papersFor } from "@/lib/content";
import Botanical from "@/components/Botanical";
import { Doodle } from "@/components/Bits";

export const metadata: Metadata = { title: "Research", description: "Medicinal plants used in Nigerian traditional medicine, tested in the laboratory against microbes, malaria, fever, pain and more." };

export default function Research() {
  const plants = Object.entries(PUBS.reduce<Record<string, number>>((a, p) => { if (p.plant) a[p.plant] = (a[p.plant] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const icons = ["leaf", "mortar", "flask", "paper", "leaf"];
  return (
    <>
      <section className="ph">
        <div className="ph-plant" aria-hidden><Botanical kind="baphia" seed={3} wash="#ffe27a" /></div>
        <p className="label rv">Research</p>
        <h1 className="rv">Does the remedy <em>really work?</em></h1>
        <p className="lead rv" data-delay="120">Pharmacognosy is the study of medicines that come from plants and other natural sources. His work takes the plants Nigerian healers already use and tests them properly: what is in them, what they do and whether they are safe.</p>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">What he tests for</p><h2 className="h2 rv">Six kinds <em>of question.</em></h2></div>
        <div className="areas">
          {AREAS.map((a, i) => {
            const n = PUBS.filter((p) => p.area === a.id).length;
            return (
              <Link key={a.id} href={`/publications?area=${a.id}`} className="area rv" data-delay={String((i % 3) * 70)}>
                <span className="go" aria-hidden>→</span>
                <b>{n}</b>
                <div><h3>{a.label}</h3><p>{a.text}</p></div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sec band sky">
        <div className="wrap">
          <div className="sec-h"><p className="label rv">How a study runs</p><h2 className="h2 rv">From the bush <em>to the bench.</em></h2></div>
          <div className="method">
            {METHOD.map((m, i) => (
              <div key={m.step} className="mstep rv" data-delay={String(i * 80)}><Doodle k={icons[i]} /><h3>{m.step}</h3><p>{m.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">The herbarium</p><h2 className="h2 rv">Plants he has <em>written about.</em></h2></div>
        <div className="herb">
          {SPECIMENS.map((s, i) => (
            <Link key={s.id} href={`/publications?plant=${encodeURIComponent(s.latin)}`} className="herb-card rv bt-wrap" data-delay={String((i % 4) * 60)}>
              <Botanical kind={s.kind} seed={i + 2} wash={s.wash} label={`Drawing of ${s.latin}`} />
              <div><h3>{s.latin}</h3><p>{s.family} · {papersFor(s.latin).length} papers</p></div>
            </Link>
          ))}
        </div>
        <p className="label rv" style={{ margin: "60px 0 16px" }}>Every plant in his papers</p>
        <div className="plants-list rv">
          {plants.map(([p, n]) => <Link key={p} href={`/publications?plant=${encodeURIComponent(p)}`}>{p}<span>{n}</span></Link>)}
        </div>
      </section>
    </>
  );
}
