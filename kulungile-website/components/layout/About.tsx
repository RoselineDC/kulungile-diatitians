"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Static import so Next.js knows the real image size (no layout shift).
import aboutImg from "../../public/about/mellissa.png";

/** Reveals content once, when it first enters the viewport. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

type AboutKulungileProps = {
  /** Photo shown on the left. Pass a static import or a public path. */
  image?: StaticImageData | string;
  imageAlt?: string;
  /** Destination of the "Learn More" button. */
  learnMoreHref?: string;
};

export default function About({
  image = aboutImg,
  imageAlt = "Melissa Ndlovu, founder of Kulungile Dietitians",
  learnMoreHref = "/about",
}: AboutKulungileProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section
      aria-labelledby="about-kulungile-heading"
      className="overflow-x-clip bg-paper py-16 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={[
          "mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 xl:gap-24",
          "motion-safe:transition-opacity motion-safe:duration-700",
          inView ? "opacity-100" : "motion-safe:opacity-0",
        ].join(" ")}
      >
        {/* Image (left) */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Offset brand-green block behind the photo */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] sm:-bottom-5 sm:-left-5"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-mist">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 448px, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Text (right) */}
        <div className="lg:pl-4">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            About Kulungile
          </p>
          <h2
            id="about-kulungile-heading"
            className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl"
          >
            Nutrition. Wellness. Hope.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-forest/80 sm:text-lg">
            <p>
              Kulungile &ndash; It Is Well Dietitians was founded by Melissa
              Ndlovu, a qualified dietitian dedicated to making personalised,
              patient-centred nutrition care accessible and meaningful.
            </p>
            <p>
              With a BSc in Dietetics and professional experience across
              hospital and community healthcare settings, Melissa brings
              knowledge and practical experience in maternal and infant
              nutrition, chronic disease management, nutritional assessment and
              community health promotion.
            </p>
            <p>
              Her approach is centred on understanding each person&rsquo;s
              needs, providing practical nutrition guidance and supporting
              healthier choices through every stage of life.
            </p>
            <p>
              At Kulungile, we believe that better health begins with informed
              choices, compassionate care and guidance that works with your
              lifestyle.
            </p>
          </div>

          <p className="mt-6 border-l-2 border-leaf pl-4 font-serif text-lg italic leading-snug text-forest sm:text-xl">
            Discover the practice, the person and the purpose behind Kulungile.
          </p>

          <Link
            href={learnMoreHref}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}