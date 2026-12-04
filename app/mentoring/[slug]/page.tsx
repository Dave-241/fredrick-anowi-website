import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PERSON, THESES, pubByN, thesisWash } from "@/lib/content";
import Botanical from "@/components/Botanical";
import { Authors } from "@/components/PaperSheet";
import { Arrow, ArrowSvg } from "@/components/Bits";

const KIND = { "euphorbia-tirucalli": "moringa", "dacryodes-edulis": "garcinia", "irvingia-wombolu": "buchholzia", "bryophyllum-pinnatum": "nauclea", "picralima-nitida": "picralima", "irvingia-gabonensis": "baphia" } as const;

export function generateStaticParams() { return THESES.map((t) => ({ slug: t.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = THESES.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: `${t.plant}: ${t.level} thesis`, description: `${t.title}. ${t.student}, supervised by ${PERSON.full}.`, alternates: { canonical: `/mentoring/${t.slug}` } };
}

export default async function ThesisPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = THESES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const t = THESES[i], done = t.status === "Completed", wash = thesisWash(i), paper = pubByN(t.pub);
  const others = THESES.filter((x) => x.slug !== t.slug);
  return (
    <>
      <section className="tp-hero">
        <div className="tp-copy">
          <Link href="/mentoring" className="tp-back rv"><ArrowSvg d="left" /> All students</Link>
          <div className="tp-meta rv" data-delay="60">
            <span className={`pill ${done ? "done" : "grow"}`}><b />{done ? "Completed · published" : "In progress"}</span>
            <span className="tag">{t.level} · {t.year}</span>
          </div>
          <h1 className="rv" data-delay="100"><i>{t.plant}</i></h1>
          <p className="tp-common rv" data-delay="140">{t.common} · {t.family}</p>
          <p className="lead rv" data-delay="180">{t.title}.</p>
        </div>
        <figure className="tp-sheet rv bt-wrap" data-delay="200" style={{ ["--w" as any]: wash }}>
          <Botanical kind={KIND[t.slug as keyof typeof KIND] ?? "moringa"} seed={i + 11} wash={wash} label={`Drawing of ${t.plant}`} />
          <figcaption>
            <span><small>Student</small><b>{t.student}</b></span>
            <span><small>Supervisor</small><b>{PERSON.short}</b></span>
            <span><small>Degree</small><b>{t.level}, {PERSON.uniShort}</b></span>
          </figcaption>
        </figure>
      </section>

      <section className="sec wrap tp-steps-sec">
        <div className="sec-h"><p className="label rv">{done ? "What the study did" : "What the study sets out to do"}</p><h2 className="h2 rv">Three steps, <em>one plant.</em></h2></div>
        <ol className="tp-steps">
          {t.steps.map((s, k) => (
            <li key={s.t} className="rv" data-delay={String(k * 90)} style={{ ["--w" as any]: wash }}>
              <span className="tp-n">0{k + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {paper && (
        <section className="sec wrap" style={{ paddingTop: 0 }}>
          <div className="sec-h"><p className="label rv">The paper it became</p></div>
          <article className="tp-paper rv" data-pub={paper.n} tabIndex={0} role="button" aria-label={`Open: ${paper.title}`}>
            <span className="tp-paper-y">{paper.year}</span>
            <div>
              <h3>{paper.title}</h3>
              <p className="pub-au"><Authors s={paper.authors} /></p>
              <p className="pub-jr"><i>{paper.journal}</i></p>
            </div>
            <span className="pub-read"><span>Read</span><Arrow d="up-right" /></span>
          </article>
        </section>
      )}

      <section className="sec band sage tp-cta">
        <div className="wrap tp-cta-in">
          <h2 className="h2 rv">Want to study a plant <em>with Prof. Anowi?</em></h2>
          <a className="btn big rv" href={`mailto:${PERSON.email}?subject=${encodeURIComponent("Prospective M.Pharm or Ph.D. student")}`}>Write to him<Arrow /></a>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-top"><p className="label rv">Other theses</p><Link href="/mentoring" className="label rv">All students <ArrowSvg /></Link></div>
        <div className="tp-others">
          {others.map((o) => (
            <Link key={o.slug} href={`/mentoring/${o.slug}`} className="tp-o rv" style={{ ["--w" as any]: thesisWash(THESES.indexOf(o)) }}>
              <span className={`pill ${o.status === "Completed" ? "done" : "grow"}`}><b />{o.status}</span>
              <h3><i>{o.plant}</i></h3>
              <p>{o.level} · {o.student}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
