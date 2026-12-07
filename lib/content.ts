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

/** His own domain (Dec 2026). Canonical links, sitemap, robots and structured data all use it. */
export const SITE = "https://www.anowifredrick.com";

/** This site's own page for a paper. */
export const pubSlug = (p: Pub) => `${p.n}-${p.title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").slice(0, 9).join("-")}`;
export const pubPath = (p: Pub) => `/publications/${pubSlug(p)}`;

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
  lead: "Professor of Pharmacognosy and Traditional Medicine at Nnamdi Azikiwe University. Pharmacist since 1983. He researches Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients.",
  notes: ["Nauclea latifolia", "n-hexane → methanol", "Wistar rats", "phytochemical screen", "Rubiaceae", "TLC plate", "cold maceration", "Baphia pubescens", "B.Pharm '83"],
};

/* The big paragraph that fills in as you scroll. [leaf], [flask], [paper], [mortar] are little drawings. */
export const STATEMENT =
  "For more than forty years he has asked one question of the plants our grandmothers swear by [leaf] — does it really work? He dries the leaf, grinds it in the mortar [mortar], draws out the extract [flask] and studies it for infectious, communicable and non-communicable diseases, then writes down exactly what he finds [paper] so that traditional medicine can stand on evidence, for the well-being of patients.";

/* The trail on the home page: his road from a pharmacy internship to a professorship. */
export const JOURNEY = [
  { year: "1983", title: "B.Pharm, University of Nigeria, Nsukka", text: "Qualifies as a pharmacist and starts his internship at General Hospital, Onitsha." },
  { year: "1987", title: "Nineteen years in industry", text: "With SPDC (Shell) in Port Harcourt, Warri and Lagos until 1999, then Superintendent Pharmacist at Cromwell Pharmaceuticals & Chemical Co. Ltd. until 2006." },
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
    text: "The plant of his doctorate. Over a decade he has studied its leaves for fever, pain, swelling and malaria, and measured how safe they are." },
  { id: "nauclea", photo: WM("c/c2/Sarcocephalus_latifolius_MS_0970.jpg"), credit: "Photo: Marco Schmidt (CC BY-SA 3.0)", creditUrl: "https://commons.wikimedia.org/wiki/File:Sarcocephalus_latifolius_MS_0970.jpg", latin: "Nauclea latifolia", common: "African peach", family: "Rubiaceae", kind: "nauclea", wash: "#a9e6b0", code: "NAU · 2012",
    tested: ["Antimicrobial", "Antimalarial"],
    text: "Leaves and stem bark, extracted with one solvent after another, and studied against bacteria, fungi and the malaria parasite." },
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
    text: "Recent work: protecting the liver, and studying its leaves against drug-resistant malaria in animal models." },
];

/* What the plants were studied for, used by the flying-papers section and paper filters. */
export const AREAS = [
  { id: "microbes", label: "Antimicrobial", text: "Extracts studied against bacteria and fungi." },
  { id: "malaria", label: "Antimalarial", text: "Suppressive and curative studies against the malaria parasite." },
  { id: "fever", label: "Fever, pain & swelling", text: "Antipyretic, analgesic and anti-inflammatory studies." },
  { id: "gut", label: "Stomach & gut", text: "Diarrhoea, spasm, ulcer and gastric acid." },
  { id: "metabolic", label: "Liver, blood & sugar", text: "Diabetes, liver protection, blood and reviews of drug therapy." },
  { id: "field", label: "Field & formulation", text: "Ethnobotanical surveys, food science, tablets and quality control." },
];
export const FLY_WORDS = ["Antimicrobial", "Antimalarial", "Antipyretic", "Analgesic", "Antidiarrhoeal", "Hepatoprotective", "Antidiabetic"];

export const METHOD = [
  { step: "Collect", text: "Find the plant healers use, collect it and have it identified by a botanist." },
  { step: "Extract", text: "Dry, grind and pull out its chemistry with solvents of rising strength." },
  { step: "Screen", text: "Run phytochemical screening and chromatography to see what is inside." },
  { step: "Evaluate", text: "Check the extract against microbes, parasites, fever or pain in the lab." },
  { step: "Check safety", text: "Measure toxicity, so that a remedy that works is also safe to use." },
];

export const INTERESTS = ["Pharmacognosy", "Phytochemistry", "Phytopharmacology", "Ethnopharmacology", "Natural product drug discovery"];

export const FOCUS = [
  { t: "Natural product extraction", d: "Drawing the active chemistry out of leaves, bark, roots and seeds." },
  { t: "Biological activity screening", d: "Finding out what an extract does against microbes, fever, pain and disease." },
  { t: "Pharmacological safety", d: "Acute toxicity profiling, so a remedy that works is also safe." },
  { t: "Therapeutic lead identification", d: "Pointing to the plant compounds worth developing into medicines." },
];

export const BIO = [
  "Prof. Sir Fredrick Chinedu Anowi is Professor of Pharmacognosy and Traditional Medicine in the Faculty of Pharmaceutical Sciences, Nnamdi Azikiwe University, Agulu campus.",
  "He qualified as a pharmacist at the University of Nigeria, Nsukka in 1983 and spent nineteen years in industry before entering the university: with the Shell Petroleum Development Company (SPDC) in Port Harcourt, Warri and Lagos from 1987 to 1999, then as Superintendent Pharmacist at Cromwell Pharmaceuticals and Chemical Company Ltd from 2000 to 2006. He holds an M.Sc. in Toxicology from the University of Port Harcourt, and an M.Pharm and Ph.D. in Pharmacognosy from Nnamdi Azikiwe University.",
  "His research is on Nigerian medicinal plants used in healing infectious, communicable and non-communicable diseases, and in the well-being of patients. It bridges traditional knowledge of these plants and modern pharmacology: phytochemical screening, the isolation of bioactive compounds, and assessment of what they can do as medicines.",
  "His papers look at how plant extracts act against microbes, diarrhoea, spasm, inflammation, pain and fever, in West African plants such as Buchholzia coriacea, Nauclea latifolia, Pterocarpus santalinoides and Kigelia africana. The aim is to validate and standardise traditional herbal medicines for future drug discovery and development. He has written more than seventy papers and supervises master's and doctoral students.",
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
  { when: "2000 – 06", role: "Superintendent Pharmacist", where: "Cromwell Pharmaceuticals & Chemical Co. Ltd." },
  { when: "1987 – 99", role: "Shell Petroleum Development Company (SPDC)", where: "Port Harcourt, Warri and Lagos" },
  { when: "1984 – 85", role: "NYSC Pharmacist", where: "Isikwuator General Hospital" },
  { when: "1983 – 84", role: "Pharmacy intern", where: "General Hospital, Onitsha" },
];


/* The About page history: degrees and jobs in one line, oldest first. */
export const HISTORY = [
  { y: "1983", kind: "Degree", t: "B.Pharm, University of Nigeria, Nsukka", d: "Qualifies as a pharmacist." },
  { y: "1983", kind: "Work", t: "Pharmacy intern, General Hospital, Onitsha", d: "His first year on the job, 1983 – 84." },
  { y: "1984", kind: "Work", t: "NYSC pharmacist, Isikwuator General Hospital", d: "National service, 1984 – 85." },
  { y: "1987", kind: "Work", t: "Shell Petroleum Development Company (SPDC)", d: "Port Harcourt, Warri and Lagos, 1987 – 99. The start of nineteen years in industry." },
  { y: "2000", kind: "Work", t: "Superintendent Pharmacist, Cromwell Pharmaceuticals & Chemical Co. Ltd.", d: "2000 – 06." },
  { y: "2002", kind: "Degree", t: "M.Sc. Pharmacology (Toxicology), University of Port Harcourt", d: "Learns how to measure how safe a remedy is, not just how strong." },
  { y: "2006", kind: "Work", t: "Madonna University, Elele", d: "Lecturer, then Senior Lecturer and Head of Pharmaceutics and Pharmaceutical Microbiology, 2006 – 08." },
  { y: "2008", kind: "Work", t: "Nnamdi Azikiwe University", d: "Joins the Faculty of Pharmaceutical Sciences, Agulu. Lecturer II, Lecturer I, then Senior Lecturer." },
  { y: "2013", kind: "Degree", t: "M.Pharm Phytopharmacology, Nnamdi Azikiwe University", d: "How medicines from plants act on the body." },
  { y: "2018", kind: "Work", t: "Head of Department", d: "Leads Pharmacognosy & Traditional Medicine, 2018 – 21." },
  { y: "2019", kind: "Degree", t: "Ph.D. Pharmacognosy & Traditional Medicine", d: "Thesis on the pharmacognosy and antimalarial activity of Baphia pubescens." },
  { y: "2021", kind: "Work", t: "Sabbatical, University of Port Harcourt", d: "2021 – 22." },
  { y: "Now", kind: "Work", t: "Professor of Pharmacognosy & Traditional Medicine", d: "Nnamdi Azikiwe University. Ph.D. supervisor since 2024." },
];

export const SERVICE = [
  { group: "Senate", role: "Faculty representative to Senate", where: "Nnamdi Azikiwe University", when: "2010 – 12", tone: "lemon" },
  { group: "Committees", role: "Chairman, accreditation planning committee", where: "Faculty of Pharmaceutical Sciences", when: "2009 – 10, 2012", tone: "sage" },
  { group: "Committees", role: "Chairman, induction planning committee", where: "Faculty of Pharmaceutical Sciences", when: "2012 – 14", tone: "sky" },
  { group: "Students", role: "Departmental PG Coordinator", where: "Pharmacognosy & Traditional Medicine", when: "2019", tone: "blush" },
  { group: "Students", role: "Staff adviser", where: "Pharmaceutical Association of Nigerian Students", when: "2010 – 14", tone: "lemon" },
  { group: "Examining", role: "Chief Examiner, Complementary & Alternative Medicine", where: "Nnamdi Azikiwe University", when: "2019 – 20", tone: "sage" },
  { group: "Committees", role: "Chairman, logistics, NAPA conference", where: "Nigerian Association of Pharmacists in Academia", when: "2010", tone: "sky" },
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

export type Thesis = {
  slug: string; status: "Ongoing" | "Completed"; level: string; student: string; plant: string; family: string; common: string;
  title: string; year: string; steps: { t: string; d: string }[]; pub?: number;
};
export const THESES: Thesis[] = [
  { slug: "euphorbia-tirucalli", status: "Ongoing", level: "Ph.D.", student: "Lawrence Uchenna Nwankwo", plant: "Euphorbia tirucalli", family: "Euphorbiaceae", common: "Pencil cactus", title: "Pharmacognostic standardisation, anti-BPH investigation and isolation of anti-BPH compounds of Euphorbia tirucalli stem extract", year: "2025",
    steps: [{ t: "Standardise", d: "Set the identity and quality standards for the stem and its extract." }, { t: "Evaluate", d: "Check the extract against benign prostatic hyperplasia (BPH), an enlarged prostate." }, { t: "Isolate", d: "Find and isolate the compounds responsible for the effect." }] },
  { slug: "dacryodes-edulis", status: "Ongoing", level: "Ph.D.", student: "Favour Ndu", plant: "Dacryodes edulis", family: "Burseraceae", common: "African pear (ube)", title: "Pharmacognostic standardisation, anti-neurodegenerative investigation and isolation of bioactive compounds of Dacryodes edulis for Parkinson's disease", year: "2025",
    steps: [{ t: "Standardise", d: "Set the identity and quality standards for the plant material." }, { t: "Evaluate", d: "Look for protection against nerve-cell damage, with Parkinson's disease in view." }, { t: "Isolate", d: "Isolate the bioactive compounds behind the activity." }] },
  { slug: "irvingia-wombolu", status: "Ongoing", level: "Ph.D.", student: "Patience Onize Etuwoma", plant: "Irvingia wombolu", family: "Irvingiaceae", common: "Bush mango", title: "Pharmacognostic standardisation, antioxidant investigations and isolation of bioactive constituents of the stem bark of Irvingia wombolu", year: "2025",
    steps: [{ t: "Standardise", d: "Set the identity and quality standards for the stem bark." }, { t: "Evaluate", d: "Measure its antioxidant activity." }, { t: "Isolate", d: "Isolate the bioactive constituents of the bark." }] },
  { slug: "bryophyllum-pinnatum", status: "Completed", level: "M.Pharm", student: "Kosisochukwu Okoye", plant: "Bryophyllum pinnatum", family: "Crassulaceae", common: "Resurrection plant (oda opue)", title: "Pharmacognostic profile and sedative / hypnotic properties of Bryophyllum pinnatum stem", year: "2024", pub: 9,
    steps: [{ t: "Profile", d: "A full pharmacognostic profile of the stem." }, { t: "Evaluate", d: "Sedative and sleep-inducing (hypnotic) effects of the extract and its fractions." }, { t: "Publish", d: "Published with Prof. Anowi in 2023." }] },
  { slug: "picralima-nitida", status: "Completed", level: "M.Pharm", student: "Mary O. Akinlade", plant: "Picralima nitida", family: "Apocynaceae", common: "Akuamma", title: "Pharmacognostic profiling and hepatoprotective activity of the methanol extract and fractions of Picralima nitida leaves", year: "2024", pub: 8,
    steps: [{ t: "Profile", d: "A full pharmacognostic profile of the leaves." }, { t: "Evaluate", d: "Whether the extract and its fractions protect the liver." }, { t: "Publish", d: "Published with Prof. Anowi in 2023." }] },
  { slug: "irvingia-gabonensis", status: "Completed", level: "M.Pharm", student: "Chikaodili Okoben", plant: "Irvingia gabonensis", family: "Irvingiaceae", common: "African mango (ogbono)", title: "Effects of methanolic leaf extract and fractions of Irvingia gabonensis on haematological parameters in splenomegaly-induced rats", year: "2024", pub: 1,
    steps: [{ t: "Extract", d: "A methanol extract of the leaves, split into fractions." }, { t: "Evaluate", d: "Effects on the blood in rats with an enlarged spleen." }, { t: "Publish", d: "Published with Prof. Anowi in 2024." }] },
];

export const EXAMINING = [
  { when: "2019 – 20", t: "Chief Examiner", d: "Complementary and Alternative Medicine, Nnamdi Azikiwe University.", icon: "paper" },
  { when: "2016 – 21", t: "Internal and external examiner", d: "Postgraduate thesis defences.", icon: "flask" },
  { when: "Since 2019", t: "Postgraduate supervisor", d: "School of Postgraduate Studies. Ph.D. supervisor since 2024.", icon: "leaf" },
  { when: "2017", t: "Reviewer", d: "Laboratory manuals and practicals.", icon: "mortar" },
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
export const thesisWash = (i: number) => ["#a9e6b0", "#9fdcf0", "#f3b8c8", "#ffe27a", "#f6c59b", "#d6ec8f"][i % 6];
export const pubByN = (n?: number) => PUBS.find((p) => p.n === n);
export const areaOf = (p: Pub) => AREAS.find((a) => a.id === p.area);
export function citation(p: Pub) {
  return `${p.authors.replace(/\s+/g, " ").trim()} (${p.year}). ${p.title}. ${p.journal}.${p.doi ? ` https://doi.org/${p.doi}` : ""}`;
}
export const pubLink = (p: Pub) => (p.doi ? `https://doi.org/${p.doi}` : `https://scholar.google.com/scholar?q=${encodeURIComponent(p.title)}`);
export const topCited = (k = 6) => [...PUBS].sort((a, b) => b.cites - a.cites).slice(0, k);
export const papersFor = (latin: string) => PUBS.filter((p) => p.plant === latin);
