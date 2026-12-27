import EventsSplit from "./EventsSplit";
import { importancePhoto } from "./eventsData";

export default function EventsImportance() {
  return (
    <EventsSplit photo={importancePhoto}>
      <h2 className="font-[family-name:var(--font-source-serif-4,serif)] text-3xl font-medium">Building Healthier Communities Through Nutrition Education</h2>
      <p>Nutrition education is an important part of promoting healthier communities. Access to reliable information can help individuals and families better understand the relationship between food, lifestyle and health.</p>
      <p>Community awareness initiatives create opportunities to discuss health concerns, encourage informed choices and make nutrition knowledge more accessible.</p>
      <p>Whether the conversation is about hypertension, diabetes, breastfeeding or everyday nutrition, these experiences reinforce the importance of continued health education and community engagement.</p>
    </EventsSplit>
  );
}