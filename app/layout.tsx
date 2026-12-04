import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/special-gothic/wdth.css";
import "./globals.css";
import Motion from "@/components/Motion";
import { TopBar, Footer } from "@/components/Chrome";
import PaperSheet from "@/components/PaperSheet";
import { PERSON, SITE } from "@/lib/content";

const DESC = "Prof. Sir Fredrick Chinedu Anowi, Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University. He researches Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${PERSON.full} · ${PERSON.title}`, template: `%s · ${PERSON.short}` },
  description: DESC,
  applicationName: PERSON.full,
  authors: [{ name: PERSON.full, url: SITE }],
  creator: PERSON.full,
  keywords: ["Fredrick Anowi", "Chinedu Fredrick Anowi", "Prof. Anowi", "Anowi CF", "C. F. Anowi", "pharmacognosy Nigeria", "traditional medicine Nigeria", "Nigerian medicinal plants", "Nnamdi Azikiwe University", "UNIZIK pharmacy Agulu"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile", siteName: PERSON.full, url: "/", locale: "en_NG", title: `${PERSON.full} · Pharmacognosy & Traditional Medicine`, description: DESC,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${PERSON.full}, ${PERSON.title}` }],
  },
  twitter: { card: "summary_large_image", title: `${PERSON.full} · Pharmacognosy & Traditional Medicine`, description: DESC, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f3ecdc", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": `${SITE}/#person`,
        name: PERSON.name,
        alternateName: ["Prof. Sir Fredrick Chinedu Anowi", "Fredrick Anowi", "Chinedu Fredrick Anowi", "Prof. Fredrick Anowi", "C. F. Anowi", "F. C. Anowi", "Anowi CF"],
        honorificPrefix: "Prof. Sir", givenName: "Fredrick", additionalName: "Chinedu", familyName: "Anowi",
        jobTitle: PERSON.title, description: DESC, url: `${SITE}/`, mainEntityOfPage: `${SITE}/`,
        email: `mailto:${PERSON.email}`,
        image: { "@type": "ImageObject", url: `${SITE}/img/portrait.jpg`, caption: PERSON.full },
        worksFor: { "@type": "CollegeOrUniversity", name: PERSON.uni, department: { "@type": "Organization", name: `${PERSON.dept}, ${PERSON.faculty}` }, address: { "@type": "PostalAddress", addressLocality: "Agulu", addressRegion: "Anambra State", addressCountry: "NG" } },
        knowsAbout: ["Pharmacognosy", "Traditional medicine", "Nigerian medicinal plants", "Phytochemistry", "Ethnopharmacology", "Natural products"],
        identifier: [{ "@type": "PropertyValue", propertyID: "ORCID", value: PERSON.orcidId }, { "@type": "PropertyValue", propertyID: "Scopus Author ID", value: PERSON.scopusId }],
        sameAs: [PERSON.scholar, PERSON.orcid, PERSON.scopus, PERSON.linkedin, PERSON.unizik],
      },
      { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: PERSON.full, inLanguage: "en", publisher: { "@id": `${SITE}/#person` }, about: { "@id": `${SITE}/#person` } },
    ],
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
