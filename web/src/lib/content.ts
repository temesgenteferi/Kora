import { site } from "./site";

/**
 * Site content in one place, so nothing is written twice (brand rule 3).
 *
 * SAMPLE CONTENT (studio/decisions.md, 2026-12-18): names, addresses, phone numbers, hours and the
 * reply time below are realistic samples chosen by the user for design review. They are not KORA's
 * real details. Replace every value marked SAMPLE before launch. Phones are shown as text, never as
 * call links, so nobody dials a sample number. Emails follow the site's own domain.
 */

const host = new URL(site.url).hostname;

/**
 * The six practice areas. `points` feed Home and the overview cards; the rest feeds each practice page.
 * `lead` names a partner in `team` (SAMPLE). Services and questions describe kinds of work, never results.
 */
export const practices = [
  {
    slug: "corporate-commercial",
    for: ["Businesses", "Investors"],
    related: ["investment-market-entry", "employment"],
    name: "Corporate & commercial",
    points: ["Company formation, governance and restructuring", "Commercial contracts that hold up when tested", "Joint ventures and shareholder agreements"],
    summary: "Company structure, contracts and governance that hold up when tested.",
    intro:
      "We set up and look after the legal structure of your business: how it is owned, how decisions are made and what your contracts commit you to. The aim is simple: fewer surprises later.",
    services: [
      { t: "Company formation and registration", d: "Choosing the right vehicle, registering it and setting up its governance from day one." },
      { t: "Shareholder and joint venture agreements", d: "Who decides what, how value is shared and how partners can leave." },
      { t: "Commercial contracts", d: "Supply, distribution, agency and service agreements, written for how they will be used." },
      { t: "Governance and board advice", d: "Board procedures, directors' duties and company secretarial support." },
      { t: "Restructuring", d: "Mergers, transfers of business and group reorganisations." },
    ],
    questions: [
      "Which company form suits a foreign-owned business in Ethiopia?",
      "What should our shareholder agreement say about deadlock?",
      "Can we rely on this distributor contract if things go wrong?",
    ],
    lead: "Dawit Alemu",
    closing: { lead: "Structure it once,", tone: "and properly." },
  },
  {
    slug: "investment-market-entry",
    for: ["Investors", "Businesses"],
    related: ["corporate-commercial", "banking-finance"],
    name: "Investment & market entry",
    points: ["Licensing and investment permits", "Choosing the right structure to enter", "Due diligence before you commit"],
    summary: "Licences, structure and the questions to settle before you commit.",
    intro:
      "Entering a market is a sequence of decisions: which sector rules apply, which structure to use, how money moves in and out. We set out that sequence early, so your plans match what the law allows.",
    services: [
      { t: "Investment permits and licensing", d: "Sector eligibility, investment permits and business licences." },
      { t: "Entry structure", d: "Subsidiary, branch, joint venture or acquisition, weighed against your plans." },
      { t: "Due diligence", d: "A legal review of a target, partner or asset before you commit." },
      { t: "Foreign exchange and repatriation", d: "How capital comes in, and how profits and dividends go out." },
      { t: "Incentives and approvals", d: "The incentives on offer and the approvals that come with them." },
    ],
    questions: [
      "Is our sector open to foreign investors, and on what terms?",
      "Should we enter through a branch or a subsidiary?",
      "How do we repatriate profits from Ethiopia?",
    ],
    lead: "Naledi Mokoena",
    closing: { lead: "Settle the questions", tone: "before you commit." },
  },
  {
    slug: "banking-finance",
    for: ["Investors", "Institutions"],
    related: ["investment-market-entry", "regulatory-compliance"],
    name: "Banking & finance",
    points: ["Lending and security", "Foreign exchange and repatriation questions", "Financing for projects and growth"],
    summary: "Lending, security and foreign exchange, structured for the deal.",
    intro:
      "We act for borrowers and lenders on the documents behind a financing, and on the foreign exchange rules that shape how money moves across borders.",
    services: [
      { t: "Lending and loan documents", d: "Term loans, working capital facilities and the terms that come with them." },
      { t: "Security and guarantees", d: "Mortgages, pledges and guarantees that can be enforced." },
      { t: "Project and trade finance", d: "Financing structures for projects, imports and exports." },
      { t: "Foreign exchange compliance", d: "Central bank directives and approvals for cross-border payments." },
      { t: "Refinancing and restructuring", d: "Changing the terms when circumstances change." },
    ],
    questions: [
      "What security can a lender take over assets in Ethiopia?",
      "Which approvals does a foreign-currency loan need?",
      "Can we refinance without breaching our existing covenants?",
    ],
    lead: "Naledi Mokoena",
    closing: { lead: "Finance that works", tone: "on paper and in practice." },
  },
  {
    slug: "employment",
    for: ["Businesses", "Institutions"],
    related: ["corporate-commercial", "disputes"],
    name: "Employment",
    points: ["Contracts, policies and workplace rules", "Expatriate staff and work permits", "Restructuring and disputes with staff"],
    summary: "Contracts, policies and people decisions, handled early.",
    intro:
      "Most employment disputes start with a document that did not say enough. We help you get contracts, policies and staff decisions right before they become a problem.",
    services: [
      { t: "Employment contracts", d: "Contracts for local and senior staff that reflect the law and how you work." },
      { t: "Workplace policies", d: "Work rules, codes of conduct and disciplinary procedures." },
      { t: "Expatriate staff", d: "Work permits, residence and secondment arrangements." },
      { t: "Restructuring and redundancy", d: "Reorganising teams lawfully and fairly." },
      { t: "Workplace disputes", d: "Grievances, dismissals and labour proceedings." },
    ],
    questions: [
      "What must an Ethiopian employment contract include?",
      "How long does a work permit for a foreign manager take?",
      "How do we restructure a team without a dispute?",
    ],
    lead: "Dawit Alemu",
    closing: { lead: "Get the people side right", tone: "from the start." },
  },
  {
    slug: "regulatory-compliance",
    for: ["Institutions", "Businesses"],
    related: ["banking-finance", "investment-market-entry"],
    name: "Regulatory & compliance",
    points: ["Sector rules explained for your business", "Compliance reviews and fixes", "Dealing with regulators"],
    summary: "Sector rules explained, and compliance that fits how you work.",
    intro:
      "Regulation changes what a business may do, and how. We explain the rules that apply to you, check where you stand and help you deal with regulators.",
    services: [
      { t: "Regulatory mapping", d: "Which laws, regulators and licences apply to your business." },
      { t: "Compliance reviews", d: "A clear view of where you meet the rules and where you do not." },
      { t: "Policies and controls", d: "Practical policies for data protection, anti-corruption and sector rules." },
      { t: "Dealing with regulators", d: "Applications, inspections and correspondence with authorities." },
      { t: "Keeping up with change", d: "What new laws and directives mean for your business." },
    ],
    questions: [
      "Which regulator oversees our business?",
      "What does the new directive change for us?",
      "Are our licences still valid after the restructure?",
    ],
    lead: "Naledi Mokoena",
    closing: { lead: "Know the rules", tone: "before they are tested." },
  },
  {
    slug: "disputes",
    for: ["Businesses", "Investors", "Institutions"],
    related: ["corporate-commercial", "employment"],
    name: "Disputes",
    points: ["Early advice to avoid a dispute", "Negotiation and settlement", "Litigation and arbitration"],
    summary: "Early advice, negotiation and, where needed, court or arbitration.",
    intro:
      "The best dispute is the one that never starts. When one does, we tell you plainly where you stand, try to resolve it early and prepare thoroughly if it has to go further.",
    services: [
      { t: "Early case assessment", d: "An honest view of your position, the risks and your options." },
      { t: "Negotiation and settlement", d: "Resolving matters on terms you can live with." },
      { t: "Litigation", d: "Commercial cases before the courts." },
      { t: "Arbitration", d: "Domestic and international arbitration." },
      { t: "Enforcement", d: "Turning a judgment or award into recovery." },
    ],
    questions: [
      "Is this claim worth pursuing?",
      "Can we enforce a foreign arbitral award in Ethiopia?",
      "How should we respond to a demand letter?",
    ],
    lead: "Yonas Bekele",
    closing: { lead: "Know where you stand", tone: "before you respond." },
  },
] as const;

export type Practice = (typeof practices)[number];
export const audiences = ["Businesses", "Investors", "Institutions"] as const;

/**
 * Practice overview, "Where practices meet": common decisions and the areas each one touches.
 * Describes kinds of work, never results (brand rule 2).
 */
export const decisions = [
  {
    title: "Entering Ethiopia",
    line: "A market entry is four kinds of law at once.",
    steps: [
      { slug: "investment-market-entry", d: "Confirm the sector is open to you, and on what terms." },
      { slug: "corporate-commercial", d: "Choose and register the vehicle, and set its governance." },
      { slug: "banking-finance", d: "Register the capital so profits can leave the country later." },
      { slug: "employment", d: "Hire locally, and secure permits for the managers you bring." },
    ],
  },
  {
    title: "Raising finance",
    line: "The term sheet is the start, not the deal.",
    steps: [
      { slug: "banking-finance", d: "Negotiate the facility and the security behind it." },
      { slug: "corporate-commercial", d: "Board and shareholder approvals the lender will ask for." },
      { slug: "regulatory-compliance", d: "Central bank approvals for foreign-currency borrowing." },
    ],
  },
  {
    title: "Restructuring the business",
    line: "A new structure changes contracts, people and licences.",
    steps: [
      { slug: "corporate-commercial", d: "Move assets, contracts and shareholdings to the new structure." },
      { slug: "employment", d: "Transfer or reorganise staff lawfully and fairly." },
      { slug: "regulatory-compliance", d: "Check every licence still holds after the change." },
    ],
  },
  {
    title: "A partner or deal goes wrong",
    line: "What you do in the first week shapes the outcome.",
    steps: [
      { slug: "disputes", d: "An honest view of where you stand, and the options." },
      { slug: "corporate-commercial", d: "What the contract and the shareholder agreement actually say." },
      { slug: "banking-finance", d: "Whether security or guarantees can be called on." },
    ],
  },
] as const;
export const practiceHref = (p: Practice) => `/practice/${p.slug}`;

export const offices = [
  {
    id: "addis-ababa",
    city: "Addis Ababa",
    role: "Head office",
    line: "Close to the decisions that shape Ethiopian business.",
    photo: "/img/p7-addis.webp",
    // SAMPLE: the Offices hero tile. Stand-in crop until the prompt in studio/photo-prompts.md is run
    heroPhoto: { src: "/img/offices-addis.webp", alt: "Two lawyers walking with coffee along a stone colonnade in Addis Ababa", focus: "55% 50%" },
    // SAMPLE: replace with KORA's real details
    address: "Bole Road, Bole Sub-City, Addis Ababa",
    phone: "+251 11 667 0000",
    email: `addis@${host}`,
    hours: "Monday to Friday, 8:30–17:30 EAT",
    // Time zone and opening hours drive the live clocks and the hours bar on /offices
    tz: "Africa/Addis_Ababa",
    zone: "EAT",
    utc: 3,
    open: 8.5,
    close: 17.5,
    // SAMPLE: what the office covers, for design review
    covers:
      "The head office. Partners here lead company, contract and governance work and employment for businesses operating in Ethiopia, close to the regulators and registries those businesses deal with.",
    visit:
      "Meetings are by appointment, so the partner on your file is in the room. Tell us when you book if you would rather meet online.",
  },
  {
    id: "johannesburg",
    city: "Johannesburg",
    role: "South Africa office",
    line: "For clients working across the Ethiopia and South Africa corridor.",
    photo: "/img/p8-johannesburg.webp",
    // SAMPLE: the Offices hero tile. Stand-in crop until the prompt in studio/photo-prompts.md is run
    heroPhoto: { src: "/img/offices-johannesburg.webp", alt: "Lawyers reviewing a document on a tablet in a Johannesburg office", focus: "50% 50%" },
    // SAMPLE: replace with KORA's real details
    address: "Rivonia Road, Sandton, Johannesburg",
    phone: "+27 11 783 0000",
    email: `johannesburg@${host}`,
    hours: "Monday to Friday, 8:30–17:00 SAST",
    tz: "Africa/Johannesburg",
    zone: "SAST",
    utc: 2,
    open: 8.5,
    close: 17,
    // SAMPLE: what the office covers, for design review
    covers:
      "The South Africa office. Partners here lead market entry, finance, regulatory work and disputes for South African and international clients doing business in Ethiopia, in their own time zone.",
    visit:
      "Meetings are by appointment, in Sandton or online. The Addis Ababa office joins the same meeting when the Ethiopian side needs it.",
  },
] as const;
export type Office = (typeof offices)[number];
export const officeHref = (o: { id: string }) => `/offices/${o.id}`;

/** SAMPLE: routing guidance for /offices, to confirm with KORA */
export const officesPage = {
  lede: "Two offices one hour apart, working as one firm. Start with either; the partner who leads your matter may sit in the other.",
  route: [
    { when: "Your business operates in Ethiopia", office: "addis-ababa", d: "The head office leads company, contract and employment work for businesses already operating in Ethiopia." },
    { when: "You are a South African company looking at Ethiopia", office: "johannesburg", d: "Start in your own time zone. A partner in Addis Ababa joins the same file for the Ethiopian side." },
    { when: "You are an international investor or lender", office: "either", d: "Write to either office. The partner who leads the practice you need takes the file, wherever they sit." },
    { when: "A partner or a deal has gone wrong", office: "johannesburg", d: "Disputes are led from Johannesburg, with the Addis Ababa office alongside for anything heard in Ethiopia." },
  ],
};

export const navLinks = [
  { href: "/practice", label: "Practice" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/offices", label: "Offices" },
  { href: "/contact", label: "Contact" },
] as const;

export const menuTiles = [
  { n: "01", href: "/practice", title: "Practice", line: "Six areas, one team." },
  { n: "02", href: "/#approach", title: "How we work", line: "From first call to follow-through." },
  { n: "03", href: "/team", title: "Team", line: "The people who read the detail." },
  { n: "04", href: "/offices", title: "Offices", line: "Addis Ababa and Johannesburg." },
] as const;

/** SAMPLE: reply time and hours to confirm with KORA */
export const booking = {
  response: "A lawyer replies within one working day",
  hours: "Monday to Friday, 8:30–17:30 EAT",
};

/**
 * SAMPLE: partner names, offices, emails, bios and focus for design review. Bios describe the kind of work, never results. Portraits are generated stand-ins (tagged on the
 * page); real names and photos replace both before launch (brand rule 2).
 */
export const team = [
  {
    slug: "dawit-alemu",
    name: "Dawit Alemu",
    first: "Dawit",
    office: "Addis Ababa",
    email: `dawit@${host}`,
    bio: [
      "Dawit leads KORA and its corporate and commercial practice. His work is the structure underneath a business: how it is owned, how decisions are made and what its contracts really commit it to.",
      "He is usually brought in early, when a group is forming a company, taking on a partner or reorganising, and stays on the file through signing and the governance that follows.",
    ],
    role: "Managing partner",
    practice: "Corporate & commercial",
    line: "Twenty years of company, contract and governance work for Ethiopian groups and their partners.",
    photo: "/img/p3-team.webp",
    focus: "50% 35%",
  },
  {
    slug: "naledi-mokoena",
    name: "Naledi Mokoena",
    first: "Naledi",
    office: "Johannesburg",
    email: `naledi@${host}`,
    bio: [
      "Naledi works from Johannesburg with South African and international investors moving into Ethiopia: which licence applies, how to structure the entry, and how money moves in and out under foreign exchange rules.",
      "She also leads the firm's banking and regulatory work, so the questions a regulator or a lender will ask are settled before the investment is made, on both sides of the corridor.",
    ],
    role: "Partner",
    practice: "Investment & market entry",
    line: "Guides South African and international investors into Ethiopia through licensing, structure and foreign exchange.",
    photo: "/img/p4-team.webp",
    focus: "50% 30%",
  },
  {
    slug: "yonas-bekele",
    name: "Yonas Bekele",
    first: "Yonas",
    office: "Johannesburg",
    email: `yonas@${host}`,
    bio: [
      "Yonas leads KORA's disputes work from Johannesburg, across Ethiopian and South African matters and the contracts that run between them.",
      "His first step is to settle what can be settled early. When a matter has to go to arbitration or court, the file is prepared for it from the first letter.",
    ],
    role: "Partner",
    practice: "Disputes",
    line: "Settles what he can early, and takes the rest to arbitration or court prepared.",
    photo: "/img/p5-team.webp",
    focus: "50% 35%",
  },
] as const;

/** About page. Pillars and purpose come from the brand brief (§4, §6); the "In practice" lines and contrasts describe how KORA works, not results. */
export const about = {
  pillars: [
    {
      name: "Expertise",
      line: "Strong legal and commercial understanding.",
      practice: "Advice that accounts for the numbers, the market and the regulator, not only the statute.",
    },
    {
      name: "Clarity",
      line: "Making complex legal matters easier to navigate.",
      practice: "Every opinion ends with what it means for you and what to do next, in plain language.",
    },
    {
      name: "Integrity",
      line: "Building trust through responsibility and professionalism.",
      practice: "We say when something can't be done, and we say it early.",
    },
    {
      name: "Forward thinking",
      line: "Anticipating challenges and supporting long-term growth.",
      practice: "We look past the signing to the licence renewal, the next round and the exit.",
    },
  ],
  /** Real geography: great-circle distance between the two cities, and EAT (UTC+3) against SAST (UTC+2) */
  figures: [
    { value: "2 offices", text: "Addis Ababa, the head office, and Johannesburg, the South Africa office." },
    { value: "4,085 km", text: "between them, worked as one file rather than two." },
    { value: "1 hour", text: "apart, East Africa time and South Africa time, so the working day is shared." },
    { value: "1 partner", text: "leads each matter from the first call, wherever the work sits." },
  ],
  /**
   * Why now: public reforms that changed what is possible in Ethiopia. Real, dated public facts; check each against the
   * gazette before launch. Each links to the practice it touches.
   */
  reforms: [
    { year: "2020", title: "More sectors open to foreign investors", line: "The Investment Proclamation (1180/2020) replaced the old list of closed sectors with a shorter one.", slug: "investment-market-entry" },
    { year: "2021", title: "A capital market regulator", line: "The Capital Market Proclamation (1248/2021) created the Ethiopian Capital Market Authority.", slug: "regulatory-compliance" },
    { year: "2024", title: "A market-based exchange rate", line: "The birr moved to a market-based rate, changing how deals are priced and profits repatriated.", slug: "banking-finance" },
    { year: "2024", title: "Banking opens to foreign banks", line: "A new banking law allows foreign banks to own and operate in Ethiopia for the first time.", slug: "banking-finance" },
    { year: "2025", title: "A securities exchange begins trading", line: "The Ethiopian Securities Exchange opened, giving companies a new way to raise capital.", slug: "corporate-commercial" },
  ],
  contrasts: [
    { instead: "A memo listing every possible risk", kora: "The risks that matter, in order, with what to do about each" },
    { instead: "Legal language you have to translate", kora: "Plain language your board can act on" },
    { instead: "A different lawyer on every call", kora: "One partner who knows the file from the first conversation" },
    { instead: "Advice once the decision is made", kora: "Counsel while the decision is still being shaped" },
  ],
};

export const teamHref = (p: { slug: string }) => `/team/${p.slug}`;

/** Team page. SAMPLE: how a file is staffed and the careers note describe KORA's way of working; confirm with KORA. */
export const teamPage = {
  /** SAMPLE: three moments in a matter for the Team hero. Photos are stand-ins borrowed from other pages until the shoot (studio/photo-prompts.md). */
  moments: [
    {
      key: "before",
      photo: { src: "/img/team-before.webp", alt: "A partner greeting a client at the reception of a bright office", focus: "50% 45%" },
      kicker: "Before you book",
      title: "You know whose desk it lands on.",
      text: "Your note goes to the partner who leads that practice, and they reply within one working day.",
    },
    {
      key: "room",
      photo: { src: "/img/team-room.webp", alt: "A partner listening across a dark wood boardroom table", focus: "45% 40%" },
      kicker: "In the room",
      title: "The partner who advises is the one who listens.",
      text: "No hand-off after the first meeting. The person who hears the problem writes the answer.",
    },
    {
      key: "after",
      photo: { src: "/img/team-after.webp", alt: "A lawyer with a briefcase walking along a sunlit stone colonnade", focus: "55% 50%" },
      kicker: "After signing",
      title: "Still on the file when the next question comes.",
      text: "A board change, a new licence, a dispute. You call the same person, not a switchboard.",
    },
  ],
  staffing: [
    { t: "One partner leads", d: "The partner you meet at the first call runs the file and reviews every piece of advice before it reaches you." },
    { t: "A small team does the work", d: "Lawyers from the same practice research and draft under that partner, so the people on your file know it." },
    { t: "The other office joins the file", d: "When a matter crosses between Ethiopia and South Africa, a lawyer from the other office joins the same file." },
  ],
  careers: {
    text: "We look for lawyers who explain the law plainly, read the commercial detail and take responsibility for a file. Send a short note and your CV, and tell us which office you would work from.",
    email: `careers@${host}`,
  },
} as const;
