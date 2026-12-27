import EventsSplit from "./EventsSplit";
import { heroPhoto } from "./eventsData";

export default function EventsHero() {
  return (
    <EventsSplit photo={heroPhoto} priority tint="bg-[#f7f3ea]">
      <p className="text-sm font-semibold tracking-[0.2em] text-[#3F7A2F]">COMMUNITY ENGAGEMENT &amp; OUTREACH</p>
      <h1 className="font-[family-name:var(--font-source-serif-4,serif)] text-4xl font-medium leading-tight sm:text-5xl">Making a Difference, One Community at a Time.</h1>
      <p>At Kulungile – It Is Well Dietitians, we believe that nutrition education should reach beyond the consultation room. Through Melissa Ndlovu’s participation in community health awareness initiatives, she contributes to important conversations about nutrition, disease prevention, maternal health and healthier lifestyles.</p>
      <p>These experiences reflect the importance of making nutrition knowledge accessible and empowering individuals and communities to make informed health choices.</p>
    </EventsSplit>
  );
}
