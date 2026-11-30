/* ------------------------------------------------------------------
   ALL SITE TEXT LIVES HERE. Edit this file (and data/publications.json)
   to change anything on the website. No other file needs touching.
   ------------------------------------------------------------------ */
import pubs from "@/data/publications.json";

export type Pub = {
  n: number; year: number; title: string; authors: string; journal: string;
  kind: string; cites: number; doi: string; area: string; plant: string; first: boolean;
};
export const PUBS = pubs as Pub[];

export const PERSON = {
  name: "Fredrick Chinedu Anowi",
  full: "Prof. Sir Fredrick Chinedu Anowi",
  short: "Prof. F. C. Anowi",
  initials: "FCA",
  title: "Professor of Pharmacognosy & Traditional Medicine",
  dept: "Department of Pharmacognosy & Traditional Medicine",
  faculty: "Faculty of Pharmaceutical Sciences, Agulu",
  uni: "Nnamdi Azikiwe University",
  uniShort: "UNIZIK",
  place: "Agulu Campus, Anambra State, Nigeria",
  coords: ["6.12° N", "7.08° E"],
  email: "cf.anowi@unizik.edu.ng",
  orcid: "https://orcid.org/0000-0001-9185-4615",
  orcidId: "0000-0001-9185-4615",
  scholar: "https://scholar.google.com/citations?user=lraO2ecAAAAJ",
  scopus: "https://www.scopus.com/authid/detail.uri?authorId=55193609000",
  scopusId: "55193609000",
  linkedin: "https://www.linkedin.com/in/chinedu-fredrick-anowi-94026b1b4",
  unizik: "https://profile.unizik.edu.ng/nau3131",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Papers" },
  { href: "/mentoring", label: "Students" },
  { href: "/contact", label: "Contact" },
];

/* Google Scholar, read 30 Nov 2026. Update these when they change. */
export const METRICS = {
  citations: 346,
  citationsSince: 133,
  hIndex: 11,
  i10: 13,
  papers: PUBS.length,
  firstLicensed: 1983,
  scholarDate: "Nov 2026",
};

export const HERO = {
  kicker: "Pharmacognosy · Traditional Medicine",
  lead: "Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University. Pharmacist since 1983. He takes the plants Nigerian healers trust into the laboratory and asks whether they really work.",
  notes: ["Nauclea latifolia", "n-hexane → methanol", "Wistar rats", "phytochemical screen", "Rubiaceae", "TLC plate", "cold maceration", "Baphia pubescens", "B.Pharm '83"],
};

/* The big paragraph that fills in as you scroll. [leaf], [flask], [paper], [mortar] are little drawings. */
export const STATEMENT =
  "For more than forty years he has asked one question of the plants our grandmothers swear by [leaf] — does it really work? He dries the leaf, grinds it in the mortar [mortar], draws out the extract [flask] and tests it against microbes, malaria and fever, then writes down exactly what he finds [paper] so that traditional medicine can stand on evidence.";

/* The trail on the home page: his road from a pharmacy internship to a professorship. */
export const JOURNEY = [
  { year: "1983", title: "B.Pharm, University of Nigeria, Nsukka", text: "Qualifies as a pharmacist and starts his internship at General Hospital, Onitsha." },
  { year: "1987", title: "Nineteen years in industry", text: "Superintendent Pharmacist, Cromwell Pharmaceutical & Chemical Co. Ltd., until 2006." },
  { year: "2002", title: "M.Sc. Toxicology, University of Port Harcourt", text: "Learns how to measure how safe a remedy is, not just how strong." },
  { year: "2006", title: "Madonna University, Elele", text: "Joins the academy as a lecturer and heads Pharmaceutics & Pharmaceutical Microbiology." },
  { year: "2008", title: "Nnamdi Azikiwe University", text: "Comes home to the Faculty of Pharmaceutical Sciences, Agulu." },
  { year: "2019", title: "Ph.D. Pharmacognosy", text: "Thesis on the pharmacognosy and antimalarial activity of Baphia pubescens." },
  { year: "Now", title: "Professor", text: "Professor of Pharmacognosy & Traditional Medicine, supervising the next generation of PhDs." },
];

export const PHOTOS = {
  mortar: "https://images.unsplash.com/photo-1492552085122-36706c238263?w=1400&q=75&auto=format&fit=crop",
  flasks: "https://images.unsplash.com/photo-1609138429624-82b48e5f4cb0?w=1400&q=75&auto=format&fit=crop",
  glassware: "https://images.unsplash.com/photo-1614283226124-5a2f0f23752b?w=1400&q=75&auto=format&fit=crop",
};

export const STORY =
  "Somewhere between the forest and the pharmacy shelf, a leaf becomes a medicine. He has spent his life on that road.";

/* Plants he keeps returning to. `wash` is the colour behind the drawing; `kind` picks the drawing. */
export type Specimen = {
  id: string; latin: string; common: string; family: string; kind: "nauclea" | "baphia" | "garcinia" | "buchholzia" | "moringa" | "picralima";
  wash: string; code: string; tested: string[]; text: string;
  photo?: string; credit?: string; creditUrl?: string;
};
const WM = (path: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/960px-${path.split("/").pop()}`;
export const SPECIMENS: Specimen[] = [
  { id: "baphia", photo: WM("1/1e/Baphia_pubescens-NMNH-13241545.jpg"), credit: "Herbarium sheet, Smithsonian NMNH (CC0)", creditUrl: "https://commons.wikimedia.org/wiki/File:Baphia_pubescens-NMNH-13241545.jpg", latin: "Baphia pubescens", common: "", family: "Leguminosae", kind: "baphia", wash: "#ffe27a", code: "PHD · 2019",
    tested: ["Antipyretic", "Analgesic", "Anti-inflammatory", "Antimalarial", "Toxicology"],
    text: "The plant of his doctorate. Over a decade he has tested its leaves for fever, pain, swelling and malaria, and measured how safe they are." },
  { id: "nauclea", photo: WM("c/c2/Sarcocephalus_latifolius_MS_0970.jpg"), credit: "Photo: Marco Schmidt (CC BY-SA 3.0)", creditUrl: "https://commons.wikimedia.org/wiki/File:Sarcocephalus_latifolius_MS_0970.jpg", latin: "Nauclea latifolia", common: "African peach", family: "Rubiaceae", kind: "nauclea", wash: "#a9e6b0", code: "NAU · 2012",
    tested: ["Antimicrobial", "Antimalarial"],
    text: "Leaves and stem bark, extracted with one solvent after another, tested against bacteria, fungi and the malaria parasite." },
  { id: "garcinia", photo: WM("1/1b/Garcinia_Kola_Fruits_m%C3%BBrs.jpg"), credit: "Photo: Hiobson (CC BY-SA 4.0)", creditUrl: "https://commons.wikimedia.org/wiki/File:Garcinia_Kola_Fruits_m%C3%BBrs.jpg", latin: "Garcinia kola", common: "Bitter kola", family: "Clusiaceae", kind: "garcinia", wash: "#f6c59b", code: "GK · 2013",
    tested: ["Antimicrobial", "Gastric acid", "Cough"],
    text: "The bitter kola every Nigerian knows. He studied its seed extracts on microbes, on stomach acid and on the throat." },
  { id: "buchholzia", latin: "Buchholzia coriacea", common: "Wonderful kola", family: "Capparaceae", kind: "buchholzia", wash: "#9fdcf0", code: "BC · 2012",
    tested: ["Antidiarrhoeal", "Antispasmodic", "Antipyretic", "Antimicrobial"],
    text: "Its antispasmodic and antidiarrhoeal paper is one of his most cited, with about thirty citations." },
  { id: "moringa", photo: "https://inaturalist-open-data.s3.amazonaws.com/photos/389165077/large.jpeg", credit: "Photo: Robert Guralnick, iNaturalist (CC BY)", creditUrl: "https://www.inaturalist.org/observations/219845072", latin: "Moringa oleifera", common: "Drumstick tree", family: "Moringaceae", kind: "moringa", wash: "#d6ec8f", code: "MO · 2013",
    tested: ["Antibacterial"],
    text: "Fractions of the leaf extract against bacteria. It is his most cited paper." },
  { id: "picralima", photo: WM("9/96/Picralima_Nitida_-_03.jpg"), credit: "Photo: Hiobson (CC BY-SA 4.0)", creditUrl: "https://commons.wikimedia.org/wiki/File:Picralima_Nitida_-_03.jpg", latin: "Picralima nitida", common: "Akuamma", family: "Apocynaceae", kind: "picralima", wash: "#f3b8c8", code: "PN · 2023",
    tested: ["Hepatoprotective", "Antimalarial"],
    text: "Recent work: protecting the liver, and testing its leaves against drug-resistant malaria in animal models." },
];

/* What the plants were tested for, used by the flying-papers section and paper filters. */
export const AREAS = [
  { id: "microbes", label: "Antimicrobial", text: "Extracts tested against bacteria and fungi." },
  { id: "malaria", label: "Antimalarial", text: "Suppressive and curative tests against the malaria parasite." },
  { id: "fever", label: "Fever, pain & swelling", text: "Antipyretic, analgesic and anti-inflammatory studies." },
  { id: "gut", label: "Stomach & gut", text: "Diarrhoea, spasm, ulcer and gastric acid." },
  { id: "metabolic", label: "Liver, blood & sugar", text: "Diabetes, liver protection, blood and reviews of drug therapy." },
  { id: "field", label: "Field & formulation", text: "Ethnobotanical surveys, food science, tablets and quality control." },
];
export const FLY_WORDS = ["Antimicrobial", "Antimalarial", "Antipyretic", "Analgesic", "Antidiarrhoeal", "Hepatoprotective", "Antidiabetic"];

export const METHOD = [
  { step: "Collect", text: "Find the plant healers use, collect it and have it identified by a botanist." },
  { step: "Extract", text: "Dry, grind and pull out its chemistry with solvents of rising strength." },
  { step: "Screen", text: "Run phytochemical tests and chromatography to see what is inside." },
  { step: "Test", text: "Check the extract against microbes, parasites, fever or pain in the lab." },
  { step: "Check safety", text: "Measure toxicity, so that a remedy that works is also safe to use." },
];

export const BIO = [
  "Prof. Sir Fredrick Chinedu Anowi is Professor of Pharmacognosy and Traditional Medicine in the Faculty of Pharmaceutical Sciences, Nnamdi Azikiwe University, Agulu campus.",
  "He qualified as a pharmacist at the University of Nigeria, Nsukka in 1983 and spent nineteen years in industry as a Superintendent Pharmacist before entering the university. He holds an M.Sc. in Toxicology from the University of Port Harcourt, and an M.Pharm and Ph.D. in Pharmacognosy from Nnamdi Azikiwe University.",
  "His research takes the medicinal plants used by Nigerian traditional healers into the laboratory: their chemistry, whether they work against microbes, malaria, fever and pain, and whether they are safe. He has written more than seventy papers and supervises master's and doctoral students.",
  "He headed the Department of Pharmacognosy and Traditional Medicine from 2018 to 2021 and earlier headed Pharmaceutics and Pharmaceutical Microbiology at Madonna University. Outside the laboratory he has served as President of Ogidi Union Nigeria and is a Knight of St. Mulumba.",
];

export const EDUCATION = [
  { year: "2019", deg: "Ph.D. Pharmacognosy & Traditional Medicine", sub: "Phytopharmacology", where: "Nnamdi Azikiwe University, Awka" },
  { year: "2013", deg: "M.Pharm Phytopharmacology", sub: "", where: "Nnamdi Azikiwe University, Awka" },
  { year: "2002", deg: "M.Sc. Pharmacology", sub: "Toxicology", where: "University of Port Harcourt" },
  { year: "1983", deg: "B.Pharm Pharmacy", sub: "", where: "University of Nigeria, Nsukka" },
];

export const CAREER = [
  { when: "Now", role: "Professor of Pharmacognosy & Traditional Medicine", where: "Nnamdi Azikiwe University" },
  { when: "2021 – 22", role: "Sabbatical", where: "University of Port Harcourt" },
  { when: "2018 – 21", role: "Head of Department, Pharmacognosy & Traditional Medicine", where: "Nnamdi Azikiwe University" },
  { when: "2008 – 20", role: "Lecturer II → Lecturer I → Senior Lecturer", where: "Nnamdi Azikiwe University" },
  { when: "2006 – 08", role: "Lecturer, then Senior Lecturer & Head of Pharmaceutics and Pharmaceutical Microbiology", where: "Madonna University, Elele" },
  { when: "1987 – 2006", role: "Superintendent Pharmacist", where: "Cromwell Pharm. & Chem. Co. Ltd." },
  { when: "1984 – 85", role: "NYSC Pharmacist", where: "Isikwuator General Hospital" },
  { when: "1983 – 84", role: "Pharmacy intern", where: "General Hospital, Onitsha" },
];

export const SERVICE = [
  { role: "Faculty representative to Senate", where: "Nnamdi Azikiwe University", when: "2010 – 12", tone: "lemon" },
  { role: "Chairman, accreditation planning committee", where: "Faculty of Pharmaceutical Sciences", when: "2009 – 10, 2012", tone: "sage" },
  { role: "Chairman, induction planning committee", where: "Faculty of Pharmaceutical Sciences", when: "2012 – 14", tone: "sky" },
  { role: "Departmental PG Coordinator", where: "Pharmacognosy & Traditional Medicine", when: "2019", tone: "blush" },
  { role: "Staff adviser", where: "Pharmaceutical Association of Nigerian Students", when: "2010 – 14", tone: "lemon" },
  { role: "Chief Examiner, Complementary & Alternative Medicine", where: "Nnamdi Azikiwe University", when: "2019 – 20", tone: "sage" },
  { role: "Chairman, logistics, NAPA conference", where: "Nigerian Association of Pharmacists in Academia", when: "2010", tone: "sky" },
];

export const COMMUNITY = [
  { role: "President", where: "Ogidi Union Nigeria", when: "2003 – 09" },
  { role: "Knight", where: "Knights of St. Mulumba (KSM)", when: "Since 1999" },
  { role: "Chairman", where: "Catholic Men Organisation", when: "2018" },
  { role: "Patron", where: "Catholic Youth of Nigeria, Onitsha Archdiocese", when: "2012" },
  { role: "Secretary", where: "CKC Onitsha Old Boys Association", when: "1998 – 2004" },
];

export const MEMBERSHIPS = [
  "Pharmaceutical Society of Nigeria (since 1983)",
  "Nigerian Society of Pharmacognosy",
  "Nigerian Association of Pharmacists in Academia",
  "UNN Alumni Association",
];

export const CONFERENCES = [
  { year: "2023", name: "17th Scientific Conference, Nigerian Society of Pharmacognosy", place: "Obafemi Awolowo University, Ile-Ife" },
  { year: "2022", name: "Global Trends in Pharmacognosy (NSP)", place: "IITA, Ibadan" },
  { year: "2020", name: "18th National Scientific Conference, NAPA", place: "Anambra State" },
  { year: "2018", name: "14th Scientific Conference, NSP", place: "University of Port Harcourt" },
  { year: "2015", name: "BIT's 13th International Drug Discovery Congress", place: "Paper on Nauclea latifolia" },
  { year: "2014", name: "International Conference on Pharmacognosy, Phytochemistry & Natural Products", place: "TETFund sponsored" },
];

export const THESES = [
  { status: "Ongoing", level: "Ph.D.", student: "Lawrence Uchenna Nwankwo", plant: "Euphorbia tirucalli", title: "Pharmacognostic standardisation, anti-BPH investigation and isolation of anti-BPH compounds of Euphorbia tirucalli stem extract", year: "2025" },
  { status: "Ongoing", level: "Ph.D.", student: "Favour Ndu", plant: "Dacryodes edulis", title: "Pharmacognostic standardisation, anti-neurodegenerative investigation and isolation of bioactive compounds of Dacryodes edulis for Parkinson's disease", year: "2025" },
  { status: "Ongoing", level: "Ph.D.", student: "Patience Onize Etuwoma", plant: "Irvingia wombolu", title: "Pharmacognostic standardisation, antioxidant investigations and isolation of bioactive constituents of the stem bark of Irvingia wombolu", year: "2025" },
  { status: "Completed", level: "M.Pharm", student: "Kosisochukwu Okoye", plant: "Bryophyllum pinnatum", title: "Pharmacognostic profile and sedative / hypnotic properties of Bryophyllum pinnatum stem", year: "2024" },
  { status: "Completed", level: "M.Pharm", student: "Mary O. Akinlade", plant: "Picralima nitida", title: "Pharmacognostic profiling and hepatoprotective activity of the methanol extract and fractions of Picralima nitida leaves", year: "2024" },
  { status: "Completed", level: "M.Pharm", student: "Chikaodili Okoben", plant: "Irvingia gabonensis", title: "Effects of methanolic leaf extract and fractions of Irvingia gabonensis on haematological parameters in splenomegaly-induced rats", year: "2024" },
];

export const EXAMINING = [
  "Chief Examiner, Complementary and Alternative Medicine (2019 – 20)",
  "Internal / external examiner for postgraduate defences (2016 – 21)",
  "Postgraduate supervisor, School of Postgraduate Studies (since 2019); PhD supervisor (since 2024)",
  "Reviewer of laboratory manuals and practicals (2017)",
];

export const CONTACT_TOPICS = [
  { t: "Postgraduate study", s: "Prospective M.Pharm or Ph.D. student", tone: "lemon" },
  { t: "Research collaboration", s: "Research collaboration", tone: "sage" },
  { t: "A medicinal plant question", s: "Question about a medicinal plant", tone: "sky" },
  { t: "Talks & conferences", s: "Invitation to speak", tone: "blush" },
  { t: "Reviewing & examining", s: "Review or external examination", tone: "lemon" },
  { t: "Something else", s: "Hello from your website", tone: "sage" },
];

/* ---------- helpers ---------- */
export const areaOf = (p: Pub) => AREAS.find((a) => a.id === p.area);
export function citation(p: Pub) {
  return `${p.authors.replace(/\s+/g, " ").trim()} (${p.year}). ${p.title}. ${p.journal}.${p.doi ? ` https://doi.org/${p.doi}` : ""}`;
}
export const pubLink = (p: Pub) => (p.doi ? `https://doi.org/${p.doi}` : `https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`);
export const topCited = (k = 6) => [...PUBS].sort((a, b) => b.cites - a.cites).slice(0, k);
export const papersFor = (latin: string) => PUBS.filter((p) => p.plant === latin);
