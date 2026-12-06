import type { Metadata } from "next";
import { BIO, COMMUNITY, INTERESTS, CONFERENCES, EDUCATION, HISTORY, MEMBERSHIPS, PERSON, SERVICE } from "@/lib/content";
import Botanical from "@/components/Botanical";

export const metadata: Metadata = { title: "About", description: `About ${PERSON.full}: pharmacist since 1983, Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University.`, alternates: { canonical: "/about" } };

const YEAR = 2026;

/* One drawing per society: a mortar and pestle for the pharmacists, a leaf for pharmacognosy,
   a mortarboard for pharmacists in academia, a university front for the UNN alumni. */
function SOCIETY_ICON(name: string) {
  if (/pharmacognosy/i.test(name)) return (<>
    <circle cx="30" cy="30" r="27" className="ring" />
    <path d="M17,43 C17,25 29,15 45,15 C45,33 35,43 17,43 Z" className="fill" />
    <path d="M17,43 C26,34 34,26 42,18 M24,36 L23,29 M29,31 L28,23 M34,26 L33,20 M25,35 L32,35 M30,30 L37,29" />
  </>);
  if (/academia/i.test(name)) return (<>
    <circle cx="30" cy="30" r="27" className="ring" />
    <path d="M10,26 L30,17 L50,26 L30,35 Z" className="fill" />
    <path d="M19,30 L19,39 C19,43 41,43 41,39 L41,30 M50,26 L50,37 M48,40 L52,40" />
  </>);
  if (/alumni|UNN/i.test(name)) return (<>
    <circle cx="30" cy="30" r="27" className="ring" />
    <path d="M14,24 L30,14 L46,24 Z" className="fill" />
    <path d="M14,24 L46,24 M18,27 L18,40 M25,27 L25,40 M35,27 L35,40 M42,27 L42,40 M13,44 L47,44 M15,41 L45,41" />
  </>);
  return (<>
    <circle cx="30" cy="30" r="27" className="ring" />
    <path d="M13,29 L47,29 C47,39 40,45 30,45 C20,45 13,39 13,29 Z" className="fill" />
    <path d="M34,30 L45,12 C46,10 49,11 48,13 L38,31 M18,35 L42,35" />
    <path d="M26,20 L26,24 M24,22 L28,22" />
  </>);
}

export default function About() {
  const senate = SERVICE.find((s) => s.group === "Senate")!;
  const rest = SERVICE.filter((s) => s.group !== "Senate");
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

      <section className="ab-story wrap">
        <div className="ab-years">
          <div className="rv"><b data-count={YEAR - 1983}>0</b><span>years a pharmacist</span></div>
          <div className="rv" data-delay="80"><b data-count={19}>0</b><span>years in industry</span></div>
          <div className="rv" data-delay="160"><b data-count={YEAR - 2006}>0</b><span>years teaching</span></div>
          <div className="rv" data-delay="240"><b data-count={4}>0</b><span>degrees, 1983 to 2019</span></div>
        </div>
        <div className="ab-text">
          <p className="label rv">His story</p>
          <p className="ab-first rv">{BIO[0]}</p>
          {BIO.slice(1).map((p, i) => <p key={i} className="rv">{p}</p>)}
          <p className="label rv" style={{ marginTop: 32 }}>Research interests</p>
          <div className="chips rv">{INTERESTS.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="hist" data-steps>
        <div className="wrap hist-in">
          <div className="hist-side">
            <p className="label rv">History</p>
            <h2 className="h2 rv">Forty-three years, <em>one road.</em></h2>
            <div className="hist-big" aria-hidden><span className="hist-kind" data-kind-out>Degree</span><span className="hist-year" data-cur-out>1983</span></div>
            <div className="hist-bar" aria-hidden><i /></div>
          </div>
          <ol className="hist-list">
            <span className="hist-line" aria-hidden><i /></span>
            {HISTORY.map((h, i) => (
              <li key={i} className={`hist-i ${h.kind === "Degree" ? "is-deg" : "is-job"}`} data-step={h.y} data-kind={h.kind}>
                <span className="hist-dot" aria-hidden />
                <span className="hist-y">{h.y}<small>{h.kind === "Degree" ? "Degree" : "Work"}</small></span>
                <h3>{h.t}</h3>
                {h.d && <p>{h.d}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Education</p><h2 className="h2 rv">Four degrees, <em>one direction.</em></h2></div>
        <div className="certs">
          {[...EDUCATION].reverse().map((e, i) => (
            <div key={e.deg} className="cert rv" data-delay={String(i * 90)}>
              <span className="cert-y">{e.year}</span>
              <h3>{e.deg}</h3>
              {e.sub && <p className="cert-s">{e.sub}</p>}
              <p className="cert-w">{e.where}</p>
              <span className="cert-seal" aria-hidden>{["I", "II", "III", "IV"][i]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sec band lemon">
        <div className="wrap">
          <div className="sec-h"><p className="label rv">University service</p><h2 className="h2 rv">Committees, students <em>and Senate.</em></h2></div>
          <div className="bento">
            <div className="bento-senate rv">
              <span className="bento-g">Senate</span>
              <h3>{senate.role}</h3>
              <p>{senate.where}</p>
              <b>{senate.when}</b>
            </div>
            {rest.map((s, i) => (
              <div key={s.role} className={`bento-c ${s.tone} rv`} data-delay={String((i % 3) * 70)}>
                <span className="bento-g">{s.group}</span>
                <h3>{s.role}</h3>
                <p>{s.where}</p>
                <b>{s.when}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark ab-comm">
        <div className="ab-comm-plant" aria-hidden><Botanical kind="garcinia" seed={5} wash="#f6c59b" /></div>
        <div className="wrap">
          <div className="sec-h"><p className="label rv">Beyond the university</p><h2 className="h2 rv">Ogidi, the Church <em>and the community.</em></h2></div>
          <div className="cm">
            {COMMUNITY.map((c, i) => (
              <div key={c.where} className="cm-row rv" data-delay={String(i * 60)}>
                <span className="cm-role">{c.role}</span>
                <h3>{c.where}</h3>
                <span className="cm-when">{c.when}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec-h"><p className="label rv">Memberships</p><h2 className="h2 rv">The societies <em>he belongs to.</em></h2></div>
        <div className="mem">
          {MEMBERSHIPS.map((m, i) => {
            const [name, note] = m.split(" (");
            return (
              <div key={m} className="mem-c rv" data-delay={String(i * 70)}>
                <svg viewBox="0 0 60 60" aria-hidden>{SOCIETY_ICON(name)}</svg>
                <h3>{name}</h3>
                {note && <p>{note.replace(")", "")}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="sec band sage conf-sec">
        <div className="wrap">
          <div className="sec-top"><div className="sec-h" style={{ margin: 0 }}><p className="label rv">Conferences</p><h2 className="h2 rv">Where he has <em>presented and learned.</em></h2></div></div>
        </div>
        <div className="conf-track" data-steps>
          {[...CONFERENCES].reverse().map((c, i) => (
            <div key={c.name} className="conf-c rv" data-delay={String(i * 70)} data-step={c.year}>
              <span className="conf-y">{c.year}</span>
              <span className="conf-dot" aria-hidden />
              <div className="conf-card"><h3>{c.name}</h3><p>{c.place}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
