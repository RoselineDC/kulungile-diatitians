import Image from "next/image";

import Reveal from "./Reveal";
import {
  BRAND_GRADIENT,
  COMMUNITY_INITIATIVES,
  COMMUNITY_PHOTOS,
  IMAGES,
} from "./aboutContent";
import community from "@/public/about/reach.jpeg"

export default function AboutCommunity() {
  return (
    <section
      aria-labelledby="about-community-heading"
      className="overflow-x-clip bg-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
              Community Impact
            </p>
            <h2
              id="about-community-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
            >
              Beyond the Consultation Room
            </h2>
            <p className="mt-5 text-base leading-relaxed text-forest/80 sm:text-lg">
              Nutrition extends beyond individual consultations. Through
              community engagement and nutrition education, Melissa has
              contributed to initiatives that encourage healthier food choices,
              promote awareness and support the nutritional wellbeing of
              individuals and families.
            </p>

            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {COMMUNITY_INITIATIVES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-t border-forest/15 pt-3 text-[15px] leading-snug text-forest sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-leaf"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className={`absolute -bottom-4 -left-4 h-full w-full rounded-3xl ${BRAND_GRADIENT} sm:-bottom-5 sm:-left-5`}
            />
            <figure className="relative">
              <div className="relative w-full overflow-hidden rounded-3xl bg-mist">                <Image
                src={community}
                alt="Community outreach"
                width={community.width}
                height={community.height}
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 448px, 90vw"
                className="w-full h-auto"
              />
              </div>
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-paper/95 px-4 py-1.5 text-sm font-medium text-forest">
                The Community Nutrition awareness seminar
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {COMMUNITY_PHOTOS.length > 0 ? (
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY_PHOTOS.map((photo) => (
              <li
                key={photo.alt}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist"
              >
                <Image
                  src={community}
                  alt="community altreact"
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 90vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}