import type { Metadata } from "next";
import { BIO, CAREER, COMMUNITY, CONFERENCES, EDUCATION, MEMBERSHIPS, PERSON, SERVICE } from "@/lib/content";
import Botanical from "@/components/Botanical";

export const metadata: Metadata = { title: "About", description: `About ${PERSON.full}: pharmacist since 1983, Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University.` };

export default function About() {
  return (
    <>
      <section className="ph">
        <div className="ab-hero">
          <div>
            <p className="label rv">About</p>
            <h1 className="rv">A pharmacist who <em>went back to the plants.</em></h1>
            <p className="lead rv" data-delay="120">{PERSON.full} · {PERSON.title}, {PERSON.uni}.</p>
          </div>
          <div className="arch rv" data-delay="160">
            <img src="/img/portrait.jpg" alt={PERSON.full} width={1000} height={1000} />
            <span className="arch-tag">Agulu, Anambra State</span>
          </div>
        </div>
      </section>

      <section className="bio">
        <div><p className="label rv">His story</p></div>
        <div className="bio-p">{BIO.map((p, i) => <p key={i} className="rv">{p}</p>)}</div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Education</p><h2 className="h2 rv">Four degrees, <em>one direction.</em></h2></div>
        <div className="degrees">
          {EDUCATION.map((e, i) => (
            <div key={e.deg} className="deg rv" data-delay={String(i * 80)}>
              <b>{e.year}</b>
              <div><h3>{e.deg}</h3><p>{e.sub ? `${e.sub} · ` : ""}{e.where}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Career</p><h2 className="h2 rv">From the hospital pharmacy <em>to the professor&apos;s chair.</em></h2></div>
        <div className="career">
          {CAREER.map((c) => (
            <div key={c.role + c.when} className="crow rv"><b>{c.when}</b><h3>{c.role}</h3><p>{c.where}</p></div>
          ))}
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">University service</p><h2 className="h2 rv">Committees, students <em>and Senate.</em></h2></div>
        <div className="svc">
          {SERVICE.map((s, i) => (
            <div key={s.role} className={`svc-card ${s.tone} rv`} data-delay={String((i % 3) * 70)}>
              <h3>{s.role}</h3><p>{s.where}</p><span>{s.when}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="sec-h"><p className="label rv">Beyond the university</p><h2 className="h2 rv">Ogidi, the Church <em>and the community.</em></h2></div>
          <div className="comm">
            {COMMUNITY.map((c) => <div key={c.where} className="rv"><b>{c.when}</b><h3>{c.role}</h3><p>{c.where}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Memberships</p></div>
        <div className="chips rv">{MEMBERSHIPS.map((m) => <span key={m}>{m}</span>)}</div>
        <div className="sec-h" style={{ marginTop: 70 }}><p className="label rv">Conferences</p><h2 className="h2 rv">Where he has <em>presented and learned.</em></h2></div>
        <div className="conf">{CONFERENCES.map((c) => <div key={c.name} className="rv"><b>{c.year}</b><div><h3 style={{ fontWeight: 420, fontSize: "1.15rem" }}>{c.name}</h3><p>{c.place}</p></div></div>)}</div>
      </section>
      <div className="ph-plant" style={{ position: "relative", margin: "0 auto 40px", width: "min(380px,70vw)" }} aria-hidden><Botanical kind="garcinia" seed={5} wash="#f6c59b" /></div>
    </>
  );
}
