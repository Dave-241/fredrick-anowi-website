import type { Metadata } from "next";
import { METRICS, PERSON } from "@/lib/content";
import PubBrowser from "@/components/PubBrowser";

export const metadata: Metadata = { title: "Papers", description: `All ${METRICS.papers} papers by ${PERSON.full}, searchable by plant, topic and year.`, alternates: { canonical: "/publications" } };

export default function Publications() {
  return (
    <>
      <section className="ph">
        <p className="label rv">Papers</p>
        <h1 className="rv">{METRICS.papers} papers, <em>{METRICS.citations} citations.</em></h1>
        <p className="lead rv" data-delay="120">Search by plant, topic, journal or co-author. Tap any paper for the full reference, a citation you can copy and a link to read it.</p>
      </section>
      <PubBrowser />
    </>
  );
}
