import type { Metadata } from "next";
import { CONTACT_TOPICS, PERSON } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: `Write to ${PERSON.full} at ${PERSON.uni}.` };

export default function Contact() {
  const ids = [
    { k: "ORCID", v: PERSON.orcidId, h: PERSON.orcid },
    { k: "Scopus Author ID", v: PERSON.scopusId, h: PERSON.scopus },
    { k: "Google Scholar", v: "chinedu fredrick anowi", h: PERSON.scholar },
    { k: "UNIZIK staff profile", v: "profile.unizik.edu.ng/nau3131", h: PERSON.unizik },
    { k: "LinkedIn", v: "Chinedu Fredrick Anowi", h: PERSON.linkedin },
  ];
  return (
    <>
      <section className="ph">
        <p className="label rv">Contact</p>
        <h1 className="rv">Write to <em>Prof. Anowi.</em></h1>
        <p className="lead rv" data-delay="100">The quickest way to reach him is email. Pick a topic below and your email app opens with the subject already filled in.</p>
        <p style={{ marginTop: 34 }} className="rv" data-delay="160"><a className="mail-big" href={`mailto:${PERSON.email}`}>{PERSON.email}</a></p>
      </section>
      <section className="sec wrap" style={{ paddingTop: 20 }}>
        <div className="topics">
          {CONTACT_TOPICS.map((t, i) => (
            <a key={t.t} className={`topic ${t.tone} rv`} data-delay={String((i % 3) * 70)} href={`mailto:${PERSON.email}?subject=${encodeURIComponent(t.s)}`}>
              <h3>{t.t}</h3><span>Write about this <i>→</i></span>
            </a>
          ))}
        </div>
      </section>
      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Find him</p><h2 className="h2 rv">{PERSON.dept}, <em>{PERSON.faculty}.</em></h2></div>
        <div className="ids">
          {ids.map((x) => <a key={x.k} className="rv" href={x.h} target="_blank" rel="noreferrer"><small>{x.k} ↗</small><b>{x.v}</b></a>)}
          <div className="rv"><small>Address</small><b>{PERSON.uni}, {PERSON.place}</b></div>
        </div>
      </section>
    </>
  );
}
