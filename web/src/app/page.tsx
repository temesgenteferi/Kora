import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Footer } from "@/components/site/Footer";
import { StructuredData } from "@/components/site/StructuredData";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Audience } from "@/components/home/Audience";
import { Practice } from "@/components/home/Practice";
import { Approach } from "@/components/home/Approach";
import { Team } from "@/components/home/Team";
import { Insight } from "@/components/home/Insight";
import { Offices } from "@/components/home/Offices";
import { Faq } from "@/components/home/Faq";
import { Closing } from "@/components/home/Closing";

/** Home, in the order of studio/section-plan.md */
export default function Home() {
  return (
    <>
      <StructuredData />
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Hero />
        <Statement />
        <Audience />
        <Practice />
        <Approach />
        <Team />
        <Insight />
        <Offices />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
