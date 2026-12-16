import Image from "next/image";
import Link from "next/link";
import { HiH3, HiOutlineArrowRight } from "react-icons/hi2";
import type { Slide } from "../../lib/hero-slides";

type Props = {
  slide: Slide;
  index: number;
  total: number;
  active: boolean;
  enterFrom: "left" | "right";
};

export default function HeroSlide({ slide, index, total, active, enterFrom }: Props) {
  const resting = enterFrom === "right" ? "translate-x-8" : "-translate-x-8";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      aria-hidden={!active}
      inert={!active}
      className={`col-start-1 row-start-1 grid transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:duration-200 lg:grid-cols-[44fr_56fr] ${active ? "translate-x-0 opacity-100" : `pointer-events-none opacity-0 ${resting}`
        }`}
    >
      {/* Image: first on small screens, right-hand side on large screens */}
      <div className="relative lg:order-2">
        <div className="relative h-56 overflow-hidden bg-mist sm:h-72 lg:absolute lg:left-0 lg:right-6 lg:top-1/2 lg:h-[440px] lg:-translate-y-1/2 lg:rounded-3xl">
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="flex flex-col px-5 pb-6 pt-8 sm:px-10 lg:order-1 lg:justify-center lg:pb-28 lg:pl-14 lg:pr-10 lg:pt-6 xl:pl-24">
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-leaf">{slide.eyebrow}</p>
        <h2 className="mt-3 font-serif text-3xl leading-[1.12] text-forest sm:text-4xl xl:text-5xl 2xl:text-[3.5rem]">          {slide.title}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/80 lg:text-lg">{slide.copy}</p>
        <Link
          href={slide.href}
          className="group mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf motion-reduce:transition-none"
        >
          {slide.cta}
          <HiOutlineArrowRight
            aria-hidden
            className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </div>
  );
}
