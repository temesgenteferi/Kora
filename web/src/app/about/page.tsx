import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "KORA is a strategic legal partner for businesses, corporations and investors, working as one firm from Addis Ababa and Johannesburg.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | KORA", description: "Clarity in complexity: the firm behind the decisions.", images: ["/og.png"] },
};

/** About: the page body lives in AboutPage so a hero can be previewed in place (see /system/about-hero). */
export default function About() {
  return <AboutPage hero={<AboutHero />} />;
}
