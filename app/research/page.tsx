import type { Metadata } from "next";
import Link from "next/link";
import { AREAS, METHOD, PUBS, SPECIMENS, papersFor, FOCUS, INTERESTS } from "@/lib/content";
import Botanical from "@/components/Botanical";
import PlantList from "@/components/PlantList";
import { ArrowSvg, Doodle } from "@/components/Bits";

export const metadata: Metadata = { title: "Research", description: "Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients.", alternates: { canonical: "/research" } };

export default function Research() {
  const plants = Object.entries(PUBS.reduce<Record<string, number>>((a, p) => { if (p.plant) a[p.plant] = (a[p.plant] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const icons = ["leaf", "mortar", "flask", "paper", "leaf"];
  const top = plants.filter(([, n]) => n >= 2);
  const yc = PUBS.reduce<Record<number, number>>((a, p) => { a[p.year] = (a[p.year] || 0) + 1; return a; }, {});
  const lastY = Math.max(...PUBS.map((p) => p.year));
  const years = Array.from({ length: lastY - 2010 + 1 }, (_, i) => [2010 + i, yc[2010 + i] || 0] as [number, number]);
  const maxY = Math.max(...years.map(([, n]) => n));
  return (
    <>
      <section className="ph">
        <div className="ph-plant" aria-hidden><Botanical kind="baphia" seed={3} wash="#ffe27a" /></div>
        <p className="label rv">Research</p>
        <h1 className="rv">Does the remedy <em>really work?</em></h1>
        <p className="lead rv" data-delay="120">Pharmacognosy is the study of medicines that come from plants and other natural sources. His research is on Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients: what is in them, what they do and whether they are safe.</p>
        <div className="chips rv r-int" data-delay="200" aria-label="Research interests">{INTERESTS.map((x) => <span key={x}>{x}</span>)}</div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Focus areas</p><h2 className="h2 rv">From traditional knowledge <em>to drug discovery.</em></h2></div>
        <ol className="focus">
          {FOCUS.map((f, i) => <li key={f.t} className="rv" data-delay={String(i * 70)}><span>{String(i + 1).padStart(2, "0")}</span><h3>{f.t}</h3><p>{f.d}</p></li>)}
        </ol>
      </section>

      <section className="sec wrap r-areas">
        <div className="sec-h"><p className="label rv">What he studies</p><h2 className="h2 rv">Six kinds <em>of question.</em></h2></div>
        <div className="areas">
          {AREAS.map((a, i) => {
            const n = PUBS.filter((p) => p.area === a.id).length;
            return (
              <Link key={a.id} href={`/publications?area=${a.id}`} className="area rv" data-delay={String((i % 3) * 70)}>
                <span className="go" aria-hidden><ArrowSvg /></span>
                <b>{n}</b>
                <div><h3>{a.label}</h3><p>{a.text}</p></div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sec wrap rmx-sec">
        <div className="sec-h"><p className="label rv">The map of his work</p><h2 className="h2 rv">Which plant, <em>studied for what.</em></h2><p className="lead rv">Every plant he has written about more than once, against the six questions. Tap one to read those papers.</p></div>
        <div className="rmx-scroll rv">
          <table className="rmx">
            <thead><tr><th />{AREAS.map((a) => <th key={a.id} scope="col"><span>{a.label}</span></th>)}<th scope="col"><span>Papers</span></th></tr></thead>
            <tbody>
              {top.map(([plant, n]) => (
                <tr key={plant}>
                  <th scope="row"><Link href={`/publications?plant=${encodeURIComponent(plant)}`}><i>{plant}</i></Link></th>
                  {AREAS.map((a) => {
                    const c = PUBS.filter((p) => p.plant === plant && p.area === a.id).length;
                    return <td key={a.id}>{c > 0 ? <Link href={`/publications?plant=${encodeURIComponent(plant)}&area=${a.id}`} className={`rmx-dot a-${a.id}`} style={{ ["--s" as any]: Math.min(1, 0.45 + c * 0.18) }} aria-label={`${c} ${a.label} papers on ${plant}`}><b>{c}</b></Link> : <span className="rmx-empty" />}</td>;
                  })}
                  <td className="rmx-n">{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rmx-m">
          {top.map(([plant, n]) => (
            <Link key={plant} href={`/publications?plant=${encodeURIComponent(plant)}`} className="rmx-card rv">
              <div className="rmx-card-h"><h3><i>{plant}</i></h3><span><b>{n}</b> papers</span></div>
              <div className="rmx-chips">
                {AREAS.map((a) => {
                  const c = PUBS.filter((p) => p.plant === plant && p.area === a.id).length;
                  return c ? <span key={a.id} className={`rmx-chip a-${a.id}`}><b>{c}</b>{a.label}</span> : null;
                })}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }}>
        <div className="sec-h"><p className="label rv">Papers by year</p><h2 className="h2 rv">His papers, <em>year by year.</em></h2></div>
        <div className="yrs rv" style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}>
          {years.map(([y, n]) => (
            <Link key={y} href={`/publications?year=${y}`} className="yr" style={{ ["--h" as any]: n / maxY }} aria-label={`${n} papers in ${y}`}>
              <b>{n || ""}</b><i /><span>{String(y).slice(2)}</span>
            </Link>
          ))}
        </div>
        <p className="yrs-note muted rv">Each bar is one year, {years[0][0]} to {lastY}. Tap a bar to see that year&apos;s papers.</p>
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
        <div className="rv"><PlantList plants={plants} /></div>
      </section>
    </>
  );
}
