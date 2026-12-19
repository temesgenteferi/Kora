import { site } from "./site";

/**
 * Privacy notice and site terms.
 * SAMPLE (studio/decisions.md, 2026-12-19): written to fit how this site works today (a booking form sent through
 * Formspree, hosting on Cloudflare, no analytics or advertising cookies, fonts served from this site). KORA's own
 * counsel must review both before launch: retention periods, governing law and the regulator details especially.
 */

const host = new URL(site.url).hostname;
export const privacyEmail = `privacy@${host}`;

export type Block = string | { list: string[] };
export type LegalSection = { id: string; title: string; body: Block[]; link?: { href: string; label: string } };
export type LegalDoc = {
  path: string;
  label: string;
  lead: string;
  tone: string;
  intro: string;
  updated: string;
  summary: string[];
  sections: LegalSection[];
};

export const privacy: LegalDoc = {
  path: "/privacy",
  label: "Privacy notice",
  lead: "How we handle",
  tone: "your information.",
  intro:
    "What KORA collects when you use this site or contact us, why, who sees it, and how to ask us to change or remove it.",
  updated: "19 December 2026",
  summary: [
    "We collect only what you send us, and what our host logs to keep the site running.",
    "We use it to answer your request and check for conflicts. We never sell it.",
    "You can ask to see, correct or delete it at any time.",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${site.fullName} ("KORA", "we") is a legal and advisory practice with offices in Addis Ababa and Johannesburg. We decide how the information in this notice is used, and we are responsible for it.`,
        "This notice covers this website and the messages you send us through it. When you become a client, your engagement letter explains how we handle the information in your matter.",
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: [
        "When you book a consultation, we receive what you type into the form:",
        { list: ["Your name, email address and, if you add them, your phone number and company", "The office and practice area you choose", "Your message"] },
        "When you write to us or call, we keep the message or a note of the call.",
        "When you visit the site, our host records basic technical details (your IP address, browser and the pages requested) to deliver the pages and protect the site from abuse.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: [
        { list: ["To reply to your request and arrange a consultation", "To check that we have no conflict of interest before we advise you", "To keep records the law or our professional rules require", "To keep this site secure and working"] },
        "We do not use your details for marketing unless you ask us to, and we do not make automated decisions about you.",
      ],
    },
    {
      id: "legal-basis",
      title: "Why we are allowed to",
      body: [
        "We process your information because you asked us to respond, because we must check for conflicts and keep certain records, and because we have a legitimate interest in running a secure site.",
        "We follow Ethiopia's personal data protection law and South Africa's Protection of Personal Information Act (POPIA), depending on which office handles your request.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: [
        "Your information stays within KORA, shared between our two offices only when your matter needs both. We also rely on a few service providers, who may only use it to provide their service to us:",
        { list: ["Formspree, which delivers the booking form to our inbox", "Cloudflare, which hosts this site", "Our email and document providers"] },
        "We share information with authorities only when the law requires it. We never sell it.",
      ],
    },
    {
      id: "across-borders",
      title: "Across borders",
      body: [
        "Because we work between Ethiopia and South Africa, and some of our providers are based elsewhere, your information may be transferred outside the country you are in. When it is, we use providers and agreements that protect it to the standard the law of your country requires.",
      ],
    },
    {
      id: "how-long",
      title: "How long we keep it",
      body: [
        "If your enquiry does not become a matter, we delete it within 12 months. Client files are kept for as long as our professional rules and the law require, then securely destroyed. Our host keeps technical logs for a short period only.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "You can ask us to:",
        { list: ["Tell you what information we hold about you, and give you a copy", "Correct anything that is wrong", "Delete it, unless we must keep it by law", "Stop using it for a particular purpose"] },
        `Write to ${privacyEmail}. We reply within 30 days. If you are not satisfied with our answer, you can complain to the data protection authority in your country: in South Africa, the Information Regulator.`,
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      body: [
        "This site uses no analytics, advertising or tracking cookies, and its typefaces are served from the site itself. If that changes, we will update this notice and ask for your consent first.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this notice",
      body: ["When we change this notice, we update the date at the top of the page. A significant change will also be shown on the site."],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/terms",
  label: "Terms of use",
  lead: "Using this site,",
  tone: "in plain terms.",
  intro: "The terms that apply when you read this site or contact KORA through it. Engaging us for a matter is a separate agreement.",
  updated: "19 December 2026",
  summary: [
    "What you read here is general information, not advice for your matter.",
    "Contacting us does not make you a client until we agree it in writing.",
    "Please don't send confidential details through the form.",
  ],
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: [
        `This site is run by ${site.fullName}. By using it, you accept these terms. If you don't agree with them, please don't use the site.`,
      ],
    },
    {
      id: "not-advice",
      title: "General information, not advice",
      body: [
        "The content on this site explains how the law and our work generally apply. It is not legal advice for your situation, and you should not act on it without advice on your own facts.",
      ],
    },
    {
      id: "no-relationship",
      title: "When you become a client",
      body: [
        "Sending us a message, booking a consultation or calling us does not create a lawyer-client relationship. That relationship begins only when we have checked for conflicts and we both sign an engagement letter setting out the work, the team and the fees.",
      ],
    },
    {
      id: "confidential",
      title: "What to send us",
      body: [
        "Until we have agreed to act for you, we may not be able to keep what you send confidential from another party in the same matter. Please describe your question in general terms and keep confidential details for the consultation.",
      ],
    },
    {
      id: "accuracy",
      title: "Accuracy and changes",
      body: [
        "We keep the site accurate and up to date, but the law changes and we cannot promise that every page reflects the latest position. We may change or remove content at any time.",
      ],
    },
    {
      id: "ownership",
      title: "Our content and name",
      body: [
        "The text, design, photographs and the KORA name and symbol on this site belong to KORA or are used with permission. You may share or quote short parts for your own reference with a link back, but not copy, sell or present them as your own.",
      ],
    },
    {
      id: "links",
      title: "Links to other sites",
      body: ["Where we link to another site, we do so for convenience. We are not responsible for its content or how it handles your information."],
    },
    {
      id: "liability",
      title: "Our liability",
      body: [
        "As far as the law allows, KORA is not liable for any loss that comes from relying on the general information on this site. Nothing in these terms limits a liability that cannot be limited by law.",
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the law of the Federal Democratic Republic of Ethiopia. If you are in South Africa, you also keep the protection South African consumer law gives you.",
      ],
    },
    {
      id: "privacy",
      title: "Your information",
      body: ["How we handle the information you send us is set out in our privacy notice."],
      link: { href: "/privacy", label: "Read the privacy notice" },
    },
  ],
};
