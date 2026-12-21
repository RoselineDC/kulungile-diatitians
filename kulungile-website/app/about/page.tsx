import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutJourney from "@/components/about/AboutJourney";
import AboutExperience from "@/components/about/AboutExperience";
import AboutFocus from "@/components/about/AboutFocus";
import AboutCredentials from "@/components/about/AboutCredentials";
import AboutCommunity from "@/components/about/AboutCommunity";
import AboutPhilosophy from "@/components/about/AboutPhilosophy";
import AboutCta from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About Kulungile | Meet Our Founder Melissa Ndlovu",
  description:
    "Discover the story behind Kulungile – It Is Well Dietitians and meet founder Melissa Ndlovu, a dietitian committed to personalised nutrition and community wellbeing.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutJourney />
      <AboutExperience />
      <AboutFocus />
      <AboutCredentials />
      <AboutCommunity />
      <AboutPhilosophy />
      <AboutCta />
    </main>
  );
}