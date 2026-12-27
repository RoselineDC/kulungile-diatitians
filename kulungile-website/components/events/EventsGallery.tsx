"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { events, generalPhotos, type Photo } from "./eventsData";

const photos: Photo[] = [...generalPhotos, ...events.flatMap((e) => e.photos)];

export default function EventsGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Photo | null>(null);

  return (
    <section aria-labelledby="gallery-title" className="bg-[#f7f3ea]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 md:py-24">
        <h2 id="gallery-title" className="font-[family-name:var(--font-source-serif-4,serif)] text-3xl font-medium">Moments That Bring Our Work to Life</h2>
        <p className="mt-4 max-w-2xl leading-relaxed">Every community engagement experience creates an opportunity to connect, share knowledge and contribute to important conversations about health and nutrition. Explore moments captured during Melissa’s participation in community awareness initiatives.</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {photos.map((photo, i) => (
            <li key={i} className={i % 4 === 0 || i % 4 === 3 ? "lg:col-span-4" : "lg:col-span-2"}>
              {photo.src ? (
                <button type="button" aria-label={`Enlarge: ${photo.alt}`} onClick={() => { setActive(photo); dialog.current?.showModal(); }} className="relative block h-72 w-full bg-[#e6ede1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3F7A2F]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw" className="object-contain" />
                </button>
              ) : (
                <div className="flex h-72 items-center justify-center bg-[#e6ede1] p-6 text-center text-sm">Photo to come: {photo.alt}</div>
              )}
              {photo.src && photo.caption && <p className="mt-2 text-sm">{photo.caption}</p>}
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} aria-label="Enlarged photograph" onClose={() => setActive(null)} className="m-auto w-[min(92vw,1000px)] bg-white p-4 backdrop:bg-black/80">
        <form method="dialog" className="mb-3 text-right">
          <button className="min-h-11 px-4 font-semibold text-[#14421A]">Close</button>
        </form>
        {active && (
          <div className="relative h-[70vh]">
            <Image src={active.src} alt={active.alt} fill sizes="92vw" className="object-contain" />
          </div>
        )}
      </dialog>
    </section>
  );
}