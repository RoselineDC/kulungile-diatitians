import type { Metadata } from "next";
import EventsHero from "../../components/events/EventsHero";
import EventsIntroduction from "../../components/events/EventsIntroduction";
import EventsActivities from "../../components/events/EventsActivities";
import EventsGallery from "../../components/events/EventsGallery";
import EventsImportance from "../../components/events/EventsImportance";
import EventsCta from "../../components/events/EventsCta";

export const metadata: Metadata = {
  title: "Community Outreach & Events | Kulungile – It Is Well Dietitians",
  description:
    "Explore Melissa Ndlovu's participation in community health awareness activities, including diabetes, breastfeeding, hypertension and nutrition education initiatives.",
};

export default function EventsPage() {
  return (
    <main className="bg-[#fbfbfb] text-[#14421A]">
      <EventsHero />
      <EventsIntroduction />
      <EventsActivities />
      <EventsGallery />
      <EventsImportance />
      <EventsCta />
    </main>
  );
}