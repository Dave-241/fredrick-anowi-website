import type { Metadata } from "next";
import { CONTACT_TOPICS, PERSON } from "@/lib/content";
import { Arrow } from "@/components/Bits";

export const metadata: Metadata = { title: "Contact", description: `Write to ${PERSON.full} at ${PERSON.uni}.`, alternates: { canonical: "/contact" } };

const MAPQ = "Faculty of Pharmaceutical Sciences, Nnamdi Azikiwe University, Agulu, Anambra";

export default function Contact() {
  const ids = [
    { k: "ORCID", ab: "iD", v: PERSON.orcidId, h: PERSON.orcid },
    { k: "Scopus Author ID", ab: "Sc", v: PERSON.scopusId, h: PERSON.scopus },
    { k: "Google Scholar", ab: "GS", v: "Chinedu Fredrick Anowi", h: PERSON.scholar },
    { k: "UNIZIK staff profile", ab: "NAU", v: "profile.unizik.edu.ng/nau3131", h: PERSON.unizik },
    { k: "LinkedIn", ab: "in", v: "Chinedu Fredrick Anowi", h: PERSON.linkedin },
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
              <h3>{t.t}</h3><span>Write about this <Arrow /></span>
            </a>
          ))}
        </div>
      </section>
      <section className="sec wrap find">
        <div className="sec-h"><p className="label rv">Find him</p><h2 className="h2 rv">At the Faculty of Pharmaceutical Sciences, <em>Agulu.</em></h2></div>
        <div className="find-grid">
          <div className="find-map rv">
            <iframe title="Map: Faculty of Pharmaceutical Sciences, Nnamdi Azikiwe University, Agulu" src={`https://www.google.com/maps?q=${encodeURIComponent(MAPQ)}&z=15&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="find-dir" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPQ)}`} target="_blank" rel="noreferrer">Get directions <Arrow d="up-right" /></a>
          </div>
          <div className="find-card rv" data-delay="100">
            <span className="find-stamp" aria-hidden><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" /><circle cx="50" cy="50" r="36" strokeDasharray="2 4" /><text x="50" y="47" textAnchor="middle">AGULU</text><text x="50" y="62" textAnchor="middle" className="s">{PERSON.coords[0]}</text></svg></span>
            <span className="label">Postal address</span>
            <address>
              <b>{PERSON.full}</b>
              {PERSON.dept}<br />{PERSON.faculty}<br />{PERSON.uni}<br />{PERSON.place}
            </address>
            <div className="find-coords"><span>{PERSON.coords[0]}</span><span>{PERSON.coords[1]}</span></div>
            <a className="find-mail" href={`mailto:${PERSON.email}`}><small>Email</small>{PERSON.email}<Arrow /></a>
          </div>
        </div>

        <p className="label rv" style={{ margin: "70px 0 18px" }}>His research profiles</p>
        <div className="prof">
          {ids.map((x, i) => (
            <a key={x.k} className={`prof-c t${i % 5} rv`} data-delay={String(i * 60)} href={x.h} target="_blank" rel="noreferrer">
              <span className="prof-ab">{x.ab}</span>
              <small>{x.k}</small>
              <b>{x.v}</b>
              <Arrow d="up-right" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
