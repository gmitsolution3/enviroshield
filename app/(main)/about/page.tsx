import CommitmentSection from "@/components/about/CommitmentSection";
import LeadershipSection from "@/components/about/LeadershipSection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import OurStorySection from "@/components/about/OurStorySection";
import StatsSection from "@/components/about/StatsSection";
import ValuesSection from "@/components/about/ValuesSection";
import WhyEnviroShieldSection from "@/components/about/WhyEnviroShieldSection";
import ContactSection from "@/components/home/ContactSection";
import PageHero from "@/components/PageHero";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "About Enviro Shield | Australian Waterproofing & Flooring Experts in Bangladesh",
  description:
    "Learn about Enviro Shield Pvt. Ltd. Founded in Australia in 2009 and operating in Bangladesh since 2017, we deliver advanced 7-layer waterproofing, epoxy/PU flooring, in-house chemical manufacturing, and protective coating solutions with 3M+ SFT completed.",
  keywords: [
    "about Enviro Shield",
    "Enviro Shield Bangladesh",
    "waterproofing company Bangladesh",
    "Engr Tony Stephen",
    "Engr Mohammad Mahbubur Rahman",
    "Australian waterproofing brand",
    "7 layer waterproofing",
    "epoxy flooring Bangladesh",
    "PU flooring",
    "in-house construction chemical manufacturing",
    "protective construction solutions",
  ],
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT ENVIRO SHIELD"
        title="Protecting structures. Extending life."
        text="Founded in Australia in 2009 and operating in Bangladesh since 2017, Enviro Shield Pvt. Ltd. delivers advanced waterproofing systems, epoxy/PU flooring, and in-house construction chemical manufacturing."
        image="/images/page banners/about-banner.png"
        imageAlt="Enviroshield completed industrial waterproof rooftop coating"
      />
      <OurStorySection />
      <MissionVisionSection />
      <LeadershipSection />
      <StatsSection />
      <WhyEnviroShieldSection />
      <CommitmentSection />
      <ValuesSection />
      <ContactSection />
    </>
  );
}
