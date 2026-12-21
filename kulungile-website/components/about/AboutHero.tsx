import Image from "next/image";
import Reveal from "./Reveal";
import FOUNDER from "@/public/about/founder.png"
import { BRAND_GRADIENT, IMAGES } from "./aboutContent";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            About Kulungile
          </p>
          <h1
            id="about-hero-heading"
            className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl"
          >
            Meet the Founder Behind Kulungile
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/80 sm:text-lg">
            Meet Melissa Lindelwe Ndlovu, founder of Kulungile &ndash; It Is
            Well Dietitians. With a background in community and public health
            nutrition, she is committed to providing compassionate,
            personalised nutrition care that supports individuals and families
            in making informed choices about their health.
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden="true"
              className={`absolute -bottom-4 -left-4 h-full w-full rounded-t-full rounded-b-3xl ${BRAND_GRADIENT} sm:-bottom-5 sm:-left-5`}
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-paper">
              <Image
                src={FOUNDER}
                alt="Melisa founder of Kulungile"
                fill
                priority
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 90vw"
                className="object-contain object-top"
              />
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-forest/70 lg:text-left">
            <span className="font-serif text-base font-semibold text-forest">
              Melissa Lindelwe Ndlovu
            </span>
            <br />
            Founder &middot; BSc Dietetics
          </p>
        </Reveal>
      </div>
    </section>
  );
}