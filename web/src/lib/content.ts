/**
 * Site content in one place, so nothing is written twice (brand rule 3).
 * Everything marked PLACEHOLDER is waiting for real content from KORA (brand rule 2).
 */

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
    photo: "/img/temp/p7-addis.webp",
    // PLACEHOLDER: real details from KORA
    address: "Address to come",
    phone: "Number to come",
    email: "Email to come",
    hours: "Hours to come",
  },
  {
    id: "johannesburg",
    city: "Johannesburg",
    role: "South Africa office",
    line: "For clients working across the Ethiopia and South Africa corridor.",
    photo: "/img/temp/p8-johannesburg.webp",
    address: "Address to come",
    phone: "Number to come",
    email: "Email to come",
    hours: "Hours to come",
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

/** PLACEHOLDER: response time and hours to be confirmed by KORA */
export const booking = {
  response: "Reply within one working day (to be confirmed)",
  hours: "Monday to Friday · hours to come",
};
