import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PERSON, PUBS, SITE, areaOf, citation, pubLink, pubPath, pubSlug, type Pub } from "@/lib/content";
import { Authors } from "@/components/PaperSheet";

export const dynamicParams = false;
export function generateStaticParams() { return PUBS.map((p) => ({ slug: pubSlug(p) })); }

const bySlug = (slug: string) => PUBS.find((p) => pubSlug(p) === slug);
const authorList = (p: Pub) => p.authors.replace(/,?\s*et al\.?/gi, "").split(/\s*(?:,|;|\band\b|&)\s*/).map((a) => a.trim()).filter((a) => a.length > 1);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  const kind = p.kind === "conference" ? "Conference paper" : "Journal article";
  const desc = `${kind} by ${p.authors}${p.journal ? `, ${p.journal}` : ""}, ${p.year}${p.plant ? `, on ${p.plant}` : ""}. Research by ${PERSON.full}, ${PERSON.title}, ${PERSON.uni}.`;
  const other: Record<string, string | string[]> = { citation_title: p.title, citation_author: authorList(p), citation_publication_date: String(p.year) };
  if (p.journal) other[p.kind === "conference" ? "citation_conference_title" : "citation_journal_title"] = p.journal;
  if (p.doi) other.citation_doi = p.doi;
  return {
    title: p.title.length > 70 ? `${p.title.slice(0, 67).replace(/\s+\S*$/, "")}…` : p.title,
    description: desc.slice(0, 300),
    alternates: { canonical: pubPath(p) },
    openGraph: { type: "article", siteName: PERSON.full, title: p.title, description: desc.slice(0, 300), url: pubPath(p), locale: "en_NG" },
    other,
  };
}

export default async function Paper({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const area = areaOf(p);
  const related = PUBS.filter((q) => q.n !== p.n && ((p.plant && q.plant === p.plant) || q.area === p.area)).slice(0, 5);
  const url = `${SITE}${pubPath(p)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ScholarlyArticle", headline: p.title, name: p.title, datePublished: String(p.year), url, mainEntityOfPage: url,
        author: authorList(p).map((a) => (/anowi/i.test(a) ? { "@id": `${SITE}/#person` } : { "@type": "Person", name: a })),
        ...(p.journal ? { isPartOf: { "@type": p.kind === "conference" ? "CreativeWork" : "Periodical", name: p.journal } } : {}),
        ...(p.doi ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi }, sameAs: `https://doi.org/${p.doi}` } : {}),
        ...(p.plant ? { about: p.plant } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Papers", item: `${SITE}/publications` },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="ph">
        <p className="label"><Link href="/publications">Papers</Link> · {p.year}</p>
        <h1 style={{ fontSize: "clamp(30px, 4.4vw, 56px)", lineHeight: 1.08 }}>{p.title}</h1>
        <div className="sheet-tags" style={{ marginTop: 18 }}>
          {area && <span className="tag lemon">{area.label}</span>}
          {p.plant && <span className="tag sage"><i>{p.plant}</i></span>}
          {p.first && <span className="tag">First author</span>}
          {p.cites > 0 && <span className="tag sky">{p.cites} citations</span>}
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 80, maxWidth: 900 }}>
        <p className="sheet-au"><Authors s={p.authors} /></p>
        <dl className="sheet-dl">
          <div><dt>{p.kind === "conference" ? "Conference" : "Journal"}</dt><dd><i>{p.journal || "—"}</i></dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          {p.doi && <div><dt>DOI</dt><dd><a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">{p.doi}</a></dd></div>}
        </dl>
        <div className="sheet-cite">
          <div className="label">Cite this paper</div>
          <p>{citation(p)}</p>
        </div>
        <div className="sheet-actions">
          <a className="btn big" href={pubLink(p)} target="_blank" rel="noreferrer"><span>{p.doi ? "Open the full paper" : "Find it on Google Scholar"}</span></a>
        </div>
        {related.length > 0 && (
          <>
            <h2 className="h2" style={{ marginTop: 56, fontSize: "clamp(26px, 3vw, 38px)" }}>More papers by <em>Prof. Anowi</em></h2>
            <ul style={{ display: "grid", gap: 12, paddingLeft: "1.1em", marginTop: 16 }}>
              {related.map((q) => <li key={q.n}><Link href={pubPath(q)} style={{ textDecoration: "underline" }}>{q.title}</Link> <span style={{ opacity: 0.6 }}>({q.year})</span></li>)}
            </ul>
          </>
        )}
        <p style={{ marginTop: 32 }}><Link href="/publications" style={{ textDecoration: "underline" }}>← All {PUBS.length} papers</Link></p>
      </section>
    </>
  );
}
