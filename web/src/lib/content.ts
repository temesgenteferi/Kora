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

export const practices = [
  {
    name: "Corporate & commercial",
    points: ["Company formation, governance and restructuring", "Commercial contracts that hold up when tested", "Joint ventures and shareholder agreements"],
  },
  {
    name: "Investment & market entry",
    points: ["Licensing and investment permits", "Choosing the right structure to enter", "Due diligence before you commit"],
  },
  {
    name: "Banking & finance",
    points: ["Lending and security", "Foreign exchange and repatriation questions", "Financing for projects and growth"],
  },
  {
    name: "Employment",
    points: ["Contracts, policies and workplace rules", "Expatriate staff and work permits", "Restructuring and disputes with staff"],
  },
  {
    name: "Regulatory & compliance",
    points: ["Sector rules explained for your business", "Compliance reviews and fixes", "Dealing with regulators"],
  },
  {
    name: "Disputes",
    points: ["Early advice to avoid a dispute", "Negotiation and settlement", "Litigation and arbitration"],
  },
] as const;

export const offices = [
  {
    id: "addis-ababa",
    city: "Addis Ababa",
    role: "Head office",
    line: "Close to the decisions that shape Ethiopian business.",
    photo: "/img/p7-addis.webp",
    // SAMPLE: replace with KORA's real details
    address: "Bole Road, Bole Sub-City, Addis Ababa",
    phone: "+251 11 667 0000",
    email: `addis@${host}`,
    hours: "Monday to Friday, 8:30–17:30 EAT",
  },
  {
    id: "johannesburg",
    city: "Johannesburg",
    role: "South Africa office",
    line: "For clients working across the Ethiopia and South Africa corridor.",
    photo: "/img/p8-johannesburg.webp",
    // SAMPLE: replace with KORA's real details
    address: "Rivonia Road, Sandton, Johannesburg",
    phone: "+27 11 783 0000",
    email: `johannesburg@${host}`,
    hours: "Monday to Friday, 8:30–17:00 SAST",
  },
] as const;

export const navLinks = [
  { href: "/#practice", label: "Practice" },
  { href: "/#approach", label: "Approach" },
  { href: "/#offices", label: "Offices" },
  { href: "/contact", label: "Contact" },
] as const;

export const menuTiles = [
  { n: "01", href: "/#practice", title: "Practice", line: "Six areas, one team." },
  { n: "02", href: "/#approach", title: "How we work", line: "From first call to follow-through." },
  { n: "03", href: "/#team", title: "Team", line: "The people who read the detail." },
  { n: "04", href: "/#offices", title: "Offices", line: "Addis Ababa and Johannesburg." },
] as const;

/** SAMPLE: reply time and hours to confirm with KORA */
export const booking = {
  response: "A lawyer replies within one working day",
  hours: "Monday to Friday, 8:30–17:30 EAT",
};

/**
 * SAMPLE: partner names and focus for design review. Portraits are generated stand-ins (tagged on the
 * page); real names and photos replace both before launch (brand rule 2).
 */
export const team = [
  {
    name: "Dawit Alemu",
    role: "Managing partner",
    practice: "Corporate & commercial",
    line: "Twenty years of company, contract and governance work for Ethiopian groups and their partners.",
    photo: "/img/p3-team.webp",
    focus: "50% 35%",
  },
  {
    name: "Meron Tesfaye",
    role: "Partner",
    practice: "Investment & market entry",
    line: "Guides investors through licensing, structure and foreign exchange before they commit.",
    photo: "/img/p4-team.webp",
    focus: "50% 30%",
  },
  {
    name: "Yonas Bekele",
    role: "Partner",
    practice: "Disputes",
    line: "Settles what he can early, and takes the rest to arbitration or court prepared.",
    photo: "/img/p5-team.webp",
    focus: "50% 35%",
  },
] as const;
