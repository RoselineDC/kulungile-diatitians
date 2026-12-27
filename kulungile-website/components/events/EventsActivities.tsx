import EventPhoto from "./EventPhoto";
import { events } from "./eventsData";

export default function EventsActivities() {
  return (
    <section aria-labelledby="activities-title" className="border-t border-[#14421A]/15">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 md:py-24">
        <h2 id="activities-title" className="font-[family-name:var(--font-source-serif-4,serif)] text-3xl font-medium sm:text-4xl">Community Health &amp; Awareness Activities</h2>
        {events.map((e, i) => (
          <article key={e.id} id={e.id} className="mt-16 grid scroll-mt-28 items-start gap-10 md:grid-cols-2 md:gap-20">
            <div className={`space-y-6 ${i % 2 ? "md:order-2" : ""}`}>
              {e.photos.map((photo, n) => (
                <EventPhoto key={n} photo={photo} />
              ))}
            </div>
            <div className="space-y-4 leading-relaxed">
              <p className="text-sm font-semibold text-[#3F7A2F]">
                <time dateTime={e.dateTime}>{e.date}</time> · {e.venue}
              </p>
              <h3 className="font-[family-name:var(--font-source-serif-4,serif)] text-2xl font-medium sm:text-3xl">{e.title}</h3>
              <p className="text-lg">{e.summary}</p>
              {e.details.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <ul className="list-disc space-y-1 pl-5 marker:text-[#3F7A2F]">
                {e.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}