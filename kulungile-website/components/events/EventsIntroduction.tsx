import EventsSplit from "./EventsSplit";
import { introPhoto } from "./eventsData";

export default function EventsIntroduction() {
  return (
    <EventsSplit photo={introPhoto} flip>
      <h2 className="font-[family-name:var(--font-source-serif-4,serif)] text-3xl font-medium">Connecting Nutrition Knowledge with Community Health</h2>
      <p>Community health awareness plays an important role in helping individuals understand health concerns and make informed lifestyle choices.</p>
      <p>As a dietitian, Melissa participates in health awareness initiatives that create opportunities to share nutrition knowledge, engage with community members and highlight the role of healthy eating in everyday well-being.</p>
      <p>From hypertension and diabetes awareness to breastfeeding and general nutrition education, these activities reflect the importance of making nutrition information accessible to different communities.</p>
    </EventsSplit>
  );
}