import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacy, terms } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How KORA collects, uses, shares and protects the information you send through this site, and how to ask us to change or remove it.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy notice | KORA", description: "How we handle your information.", images: ["/og.png"] },
};

export default function PrivacyPage() {
  return <LegalPage doc={privacy} other={terms} />;
}
