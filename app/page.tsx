import Link from "next/link";
import { METRICS, PERSON, STATEMENT, STORY, THESES, topCited } from "@/lib/content";
import { FillText } from "@/components/Bits";
import { Hero, Specimens, ThesisList, Trail } from "@/components/HomeParts";
import FlyingPapers from "@/components/FlyingPapers";
import Botanical from "@/components/Botanical";

export default function Home() {
  const years = new Date().getFullYear() - METRICS.firstLicensed;
  const cited = topCited(6);
  return (
    <>
      <Hero />

      {/* the big sentence that fills in (after Money in Check) */}
      <section className="statement grid-bg">
        <div className="statement-meta">
          <span>Pharmacognosy.</span><span>The study of medicines that come from nature.</span>
        </div>
        <FillText text={STATEMENT} className="big-fill" />
        <span className="note n1">Soxhlet extraction</span>
        <span className="note n2">acute toxicity test</span>
        <span className="note n3">TLC, silica gel</span>
      </section>

      {/* the road from pharmacy intern to professor (after Ironhill) */}
      <section className="road">
        <div className="road-head">
          <div className="coords"><span>{PERSON.coords[0]}</span><i /><span>{PERSON.coords[1]}</span></div>
          <FillText as="h2" text={STORY} className="caps-fill" />
          <p className="road-sub rv">From a hospital pharmacy in Onitsha to a professorship in Agulu.</p>
        </div>
        <Trail />
      </section>

      {/* numbers (readily pastel band) */}
      <section className="band lemon stats">
        <div className="wrap">
          <p className="label rv">By the numbers · Google Scholar, {METRICS.scholarDate}</p>
          <div className="stat-grid">
            <div className="stat rv"><b data-count={METRICS.citations}>0</b><span>citations of his work</span></div>
            <div className="stat rv" data-delay="80"><b data-count={METRICS.hIndex}>0</b><span>h-index</span></div>
            <div className="stat rv" data-delay="160"><b data-count={METRICS.papers}>0</b><span>papers and conference papers</span></div>
            <div className="stat rv" data-delay="240"><b data-count={years}>0</b><span>years a registered pharmacist</span></div>
          </div>
        </div>
      </section>

      {/* the plants */}
      <section className="specs-head wrap">
        <p className="label rv">The specimens</p>
        <h2 className="h2 rv">Six plants he keeps<br /><em>coming back to.</em></h2>
      </section>
      <Specimens />

      {/* papers flying across the screen (after readily) */}
      <FlyingPapers />

      {/* most cited, as cards */}
      <section className="cited band sage">
        <div className="wrap">
          <div className="sec-top">
            <div>
              <p className="label rv">Most cited</p>
              <h2 className="h2 rv">The papers other<br /><em>scientists cite most.</em></h2>
            </div>
            <Link href="/publications" className="btn rv"><span>All {METRICS.papers} papers</span><i>→</i></Link>
          </div>
          <div className="qcards">
            {cited.map((p, i) => (
              <article key={p.n} className="qcard rv" data-delay={String(i * 70)} data-pub={p.n} tabIndex={0} role="button" style={{ ["--r" as any]: `${[-1.5, 1, -0.5, 1.4, -1, 0.6][i]}deg` }}>
                <p className="qcard-t">{p.title}</p>
                <div className="qcard-tags"><span className="tag ink">{p.cites} citations</span><span className="tag lemon">{p.year}</span>{p.plant && <span className="tag sky"><i>{p.plant}</i></span>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* students (readily split band) */}
      <section className="split">
        <div className="split-l">
          <p className="label rv">Students</p>
          <h2 className="h2 rv">Three theses done,<br /><em>three still growing.</em></h2>
          <p className="lead rv">He supervises master's and doctoral students in pharmacognosy. Each one takes a plant from the field to the bench, as he did.</p>
          <Link href="/mentoring" className="btn rv"><span>Meet his students</span><i>→</i></Link>
        </div>
        <div className="split-r">
          <div className="split-plant" aria-hidden><Botanical kind="moringa" seed={9} wash="#bff0c4" /></div>
          <div className="rv"><ThesisList items={THESES} /></div>
        </div>
      </section>
    </>
  );
}
