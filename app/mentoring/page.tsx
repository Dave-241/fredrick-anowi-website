import type { Metadata } from "next";
import Link from "next/link";
import { EXAMINING, PERSON, THESES, pubByN, thesisWash } from "@/lib/content";
import Botanical from "@/components/Botanical";
import { Arrow, Doodle } from "@/components/Bits";

export const metadata: Metadata = { title: "Students", description: `Master's and doctoral students supervised by ${PERSON.full}.`, alternates: { canonical: "/mentoring" } };

const KINDS = ["moringa", "garcinia", "buchholzia", "nauclea", "picralima", "baphia"] as const;

export default function Mentoring() {
  const done = THESES.filter((t) => t.status === "Completed"), going = THESES.filter((t) => t.status !== "Completed");
  const idx = (slug: string) => THESES.findIndex((t) => t.slug === slug);
  return (
    <>
      <section className="ph">
        <div className="ph-plant" aria-hidden><Botanical kind="picralima" seed={6} wash="#f3b8c8" /></div>
        <p className="label rv">Students</p>
        <h1 className="rv">Growing the <em>next pharmacognosists.</em></h1>
        <p className="lead rv" data-delay="120">A postgraduate supervisor since 2019 and a Ph.D. supervisor since 2024. Each student takes one plant from the field to the bench.</p>
        <div className="st-stats rv" data-delay="180">
          <div><b data-count={going.length}>0</b><span>Ph.D. theses in progress</span></div>
          <div><b data-count={done.length}>0</b><span>M.Pharm projects completed</span></div>
          <div><b data-count={done.filter((t) => t.pub).length}>0</b><span>papers written with his students</span></div>
          <div><b>2019</b><span>supervising since</span></div>
        </div>
      </section>

      <section className="st-phd">
        <div className="wrap">
          <div className="sec-h">
            <p className="label rv">Doctoral, in progress</p>
            <h2 className="h2 rv">Three doctorates, <em>three plants.</em></h2>
            <p className="lead rv">Every Ph.D. follows the same road: standardise the plant, find out what it does, then isolate the compounds that do it.</p>
          </div>
          <div className="st-phd-grid">
            {going.map((t, k) => {
              const i = idx(t.slug);
              return (
                <Link key={t.slug} href={`/mentoring/${t.slug}`} className="phd rv bt-wrap" data-delay={String(k * 100)} style={{ ["--w" as any]: thesisWash(i) }}>
                  <div className="phd-art"><Botanical kind={KINDS[i % 6]} seed={i + 11} wash={thesisWash(i)} label={`Drawing of ${t.plant}`} /></div>
                  <div className="phd-body">
                    <span className="phd-lv">Ph.D. · {t.year}</span>
                    <h3><i>{t.plant}</i></h3>
                    <p className="phd-c">{t.common} · {t.family}</p>
                    <ol className="phd-road">
                      {t.steps.map((s, n) => <li key={s.t}><b>0{n + 1}</b><span>{s.t}</span><em>{s.d}</em></li>)}
                    </ol>
                    <div className="phd-foot"><span>{t.student}</span><Arrow /></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h">
          <p className="label rv">Master&apos;s, completed</p>
          <h2 className="h2 rv">From thesis <em>to published paper.</em></h2>
          <p className="lead rv">All three M.Pharm projects became papers with their supervisor in 2023 and 2024.</p>
        </div>
        <div className="mp">
          {done.map((t, k) => {
            const p = pubByN(t.pub), i = idx(t.slug);
            return (
              <div key={t.slug} className="mp-row rv" data-delay={String(k * 90)} style={{ ["--w" as any]: thesisWash(i) }}>
                <Link href={`/mentoring/${t.slug}`} className="mp-th">
                  <span className="label">M.Pharm thesis · {t.student}</span>
                  <h3><i>{t.plant}</i></h3>
                  <p>{t.title}</p>
                </Link>
                <span className="mp-arrow" aria-hidden><svg viewBox="0 0 80 24"><path d="M2,12 C20,2 40,22 76,12 M66,4 L76,12 L66,20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                {p ? (
                  <article className="mp-pub" data-pub={p.n} tabIndex={0} role="button" aria-label={`Open: ${p.title}`}>
                    <span className="label">Paper · {p.year}</span>
                    <h4>{p.title}</h4>
                    <p><i>{p.journal}</i></p>
                    <span className="mp-read">Read the paper <Arrow d="up-right" /></span>
                  </article>
                ) : <div />}
              </div>
            );
          })}
        </div>
      </section>

      <section className="sec band sky">
        <div className="wrap">
          <div className="sec-h"><p className="label rv">Examining &amp; reviewing</p><h2 className="h2 rv">The other side <em>of the defence table.</em></h2></div>
          <div className="ex">
            {EXAMINING.map((e, i) => (
              <div key={e.t} className="ex-card rv" data-delay={String(i * 80)}>
                <Doodle k={e.icon} />
                <span className="ex-when">{e.when}</span>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap tp-cta-in">
        <h2 className="h2 rv" style={{ maxWidth: "14ch" }}>Thinking of an M.Pharm <em>or a Ph.D.?</em></h2>
        <a className="btn big rv" href={`mailto:${PERSON.email}?subject=${encodeURIComponent("Prospective M.Pharm or Ph.D. student")}`}>Write to Prof. Anowi<Arrow /></a>
      </section>
    </>
  );
}
