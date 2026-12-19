import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacy, terms } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply when you read KORA's website or contact us through it: general information, not advice, and when you become a client.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: "Terms of use | KORA", description: "Using this site, in plain terms.", images: ["/og.png"] },
};

export default function TermsPage() {
  return <LegalPage doc={terms} other={privacy} />;
}
