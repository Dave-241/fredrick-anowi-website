import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/special-gothic/wdth.css";
import "./globals.css";
import Motion from "@/components/Motion";
import { TopBar, Footer } from "@/components/Chrome";
import PaperSheet from "@/components/PaperSheet";
import { PERSON } from "@/lib/content";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://fredrick-anowi-website.vercel.app";
const DESC = "Prof. Sir Fredrick Chinedu Anowi, Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University. He researches Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${PERSON.full} · ${PERSON.title}`, template: `%s · ${PERSON.short}` },
  description: DESC,
  openGraph: {
    type: "profile", siteName: PERSON.full, title: `${PERSON.full} · Pharmacognosy & Traditional Medicine`, description: DESC,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${PERSON.full}, ${PERSON.title}` }],
  },
  twitter: { card: "summary_large_image", title: `${PERSON.full} · Pharmacognosy & Traditional Medicine`, description: DESC, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f3ecdc", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: PERSON.full, givenName: "Fredrick", familyName: "Anowi",
    jobTitle: PERSON.title, affiliation: { "@type": "CollegeOrUniversity", name: PERSON.uni },
    email: `mailto:${PERSON.email}`, sameAs: [PERSON.orcid, PERSON.scholar, PERSON.scopus, PERSON.linkedin, PERSON.unizik],
    image: `${SITE}/img/portrait.jpg`,
  };
  return (
    <html lang="en">
      <body>
        <TopBar />
        <main>{children}</main>
        <Footer />
        <PaperSheet />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
