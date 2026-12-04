import Link from "next/link";
import { METRICS, PERSON, PHOTOS, SITE, STATEMENT, STORY, topCited } from "@/lib/content";
import { Arrow, FillText } from "@/components/Bits";
import { Coords, Hero, SpecimenGrid, StudentCards, Trail } from "@/components/HomeParts";
import FlyingPapers from "@/components/FlyingPapers";

export default function Home() {
  const years = new Date().getFullYear() - METRICS.firstLicensed;
  const cited = topCited(6);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE}/`, name: PERSON.full, mainEntity: { "@id": `${SITE}/#person` } }) }} />
      <Hero />

      {/* the big sentence that fills in (after Money in Check) */}
      <section className="statement grid-bg">
        <div className="statement-meta">
          <b>Pharmacognosy</b><span>The study of medicines that come from nature</span>
        </div>
        <FillText text={STATEMENT} className="big-fill" />
      </section>

      {/* the road from pharmacy intern to professor (after Ironhill) */}
      <section className="road">
        <div className="road-head">
          <Coords />
          <FillText as="h2" text={STORY} className="caps-fill" />
          <p className="road-sub rv">From a hospital pharmacy in Onitsha to a professorship in Agulu.</p>
        </div>
        <Trail />
      </section>

      {/* numbers (readily pastel band); the road's line runs on into it */}
      <section className="band lemon stats">
        <span className="link-line rv" aria-hidden />
        <div className="wrap">
          <p className="stats-label rv">By the numbers, from Google Scholar ({METRICS.scholarDate})</p>
          <div className="stat-grid">
            <div className="stat rv"><b data-count={METRICS.citations}>0</b><span>citations of his work</span></div>
            <div className="stat rv" data-delay="80"><b data-count={METRICS.hIndex}>0</b><span>h-index</span></div>
            <div className="stat rv" data-delay="160"><b data-count={METRICS.papers}>0</b><span>papers and conference papers</span></div>
            <div className="stat rv" data-delay="240"><b data-count={years}>0</b><span>years as a pharmacist</span></div>
          </div>
        </div>
      </section>

      {/* the plants, as a wall of herbarium sheets */}
      <section className="specs-sec">
        <div className="wrap">
          <div className="sec-top">
            <div>
              <p className="label rv">The specimens</p>
              <h2 className="h2 rv">Six plants he keeps<br /><em>coming back to.</em></h2>
            </div>
            <p className="lead rv">Each one has been dried, ground, extracted and studied in his laboratory, often for years. Tap a plant to read the papers on it.</p>
          </div>
          <SpecimenGrid />
        </div>
      </section>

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
            <Link href="/publications" className="btn rv"><span>All {METRICS.papers} papers</span><Arrow /></Link>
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

      {/* students */}
      <section className="students">
        <div className="wrap st-head">
          <div className="st-copy">
            <p className="label rv">His students</p>
            <h2 className="h2 rv">One student,<br /><em>one plant.</em></h2>
            <p className="lead rv">Every thesis he supervises takes a single medicinal plant from the field to the bench: identify it, standardise it, find out what it does and, at doctoral level, isolate the compounds behind it.</p>
            <Link href="/mentoring" className="btn rv"><span>Meet his students</span><Arrow /></Link>
          </div>
          <figure className="st-photo rv" data-delay="120">
            <img src={PHOTOS.flasks} alt="Plant cuttings growing in laboratory flasks" loading="lazy" />
          </figure>
        </div>
        <div className="wrap"><StudentCards /></div>
      </section>
    </>
  );
}
