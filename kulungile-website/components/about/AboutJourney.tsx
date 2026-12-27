import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Portrait from "@/public/about/graduation.jpeg"
import { BRAND_GRADIENT, IMAGES } from "./aboutContent";

type Props = {
  /** Optional: Melissa's own words, to be added when she provides them. */
  personalNote?: ReactNode;
};

export default function AboutJourney({ personalNote }: Props) {
  return (
    <section
      aria-labelledby="about-journey-heading"
      className="overflow-x-clip bg-paper py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className={`absolute -bottom-4 -right-4 h-full w-full rounded-3xl ${BRAND_GRADIENT} sm:-bottom-5 sm:-right-5`}
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-mist">
            <Image
              src={Portrait}
              alt="Portrait"
              fill
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 448px, 90vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            Her Story
          </p>
          <h2
            id="about-journey-heading"
            className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
          >
            The Journey Behind the Practice
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-forest/80 sm:text-lg">
            <p>
              Melissa&rsquo;s journey into dietetics reflects a commitment to
              nutrition, health and community wellbeing. Through her academic
              training and practical experience across hospital and community
              healthcare environments, she has developed an understanding of
              the different nutritional needs individuals and families face.
            </p>
            <p>
              With a BSc in Dietetics from Sefako Makgatho Health Sciences
              University, Melissa brings professional knowledge and practical
              experience to her work as the founder of Kulungile &ndash; It Is
              Well Dietitians.
            </p>
          </div>

          {personalNote ? (
            <blockquote className="mt-6 border-l-2 border-leaf pl-4 font-serif text-lg italic leading-snug text-forest sm:text-xl">
              {personalNote}
            </blockquote>
          ) : null}

          {/* Education milestone */}
          <div className="mt-8 flex items-start gap-4">
            <span
              aria-hidden="true"
              className={`mt-1 h-3 w-3 shrink-0 rounded-full ${BRAND_GRADIENT} ring-4 ring-forest/10`}
            />
            <p className="text-sm leading-relaxed text-forest/80 sm:text-base">
              <span className="font-serif text-lg font-semibold text-forest">
                2025
              </span>
              <br />
              BSc Dietetics, Sefako Makgatho Health Sciences University
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}