import type { ReactNode } from "react";
import EventPhoto from "./EventPhoto";
import type { Photo } from "./eventsData";

export default function EventsSplit({ photo, flip, priority, tint = "", children }: { photo: Photo; flip?: boolean; priority?: boolean; tint?: string; children: ReactNode }) {
  return (
    <section className={tint}>
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 sm:px-8 md:grid-cols-2 md:gap-20 md:py-24">
        <div className="space-y-4 leading-relaxed">{children}</div>
        <div className={flip ? "md:order-first" : ""}>
          <EventPhoto photo={photo} priority={priority} />
        </div>
      </div>
    </section>
  );
}