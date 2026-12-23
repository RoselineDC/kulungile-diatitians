import Image from "next/image";
import Reveal from "@/components/about/Reveal";
import { AREAS_IMAGES, PROCESS_STEPS } from "./areasContent";

const GRADIENT = "bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b]";

/** Four-step timeline: horizontal on desktop, vertical on mobile. */
export default function MobileProcess() {
  return (
    <ol className="mt-12 grid grid-cols-1 gap-y-12 sm:mt-16 lg:grid-cols-4 lg:gap-y-0">
      {PROCESS_STEPS.map((step, index) => {
        const img = AREAS_IMAGES[step.image];
        const number = String(index + 1).padStart(2, "0");
        const isFirst = index === 0;
        const isLast = index === PROCESS_STEPS.length - 1;

        return (
          <li key={step.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:px-5">
            {/* Mobile vertical line */}
            <span
              aria-hidden="true"
              className={[
                "absolute left-5 w-px bg-forest/20 lg:hidden",
                isFirst ? "top-5" : "top-[-3rem]",
                isLast ? "h-[4.25rem]" : "bottom-[-3rem]",
              ].join(" ")}
            />
            {/* Desktop horizontal line through photo centres */}
            <span
              aria-hidden="true"
              className={[
                "absolute top-[88px] hidden h-px bg-forest/20 lg:block",
                isFirst ? "left-1/2 right-0" : isLast ? "left-0 right-1/2" : "left-0 right-0",
              ].join(" ")}
            />

            {/* Mobile number marker */}
            <span
              aria-hidden="true"
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${GRADIENT} font-serif text-sm text-white lg:hidden`}
            >
              {number}
            </span>

            {/* Desktop photo marker */}
            <div className="relative z-10 hidden h-[176px] w-[176px] shrink-0 lg:block">
              <div className={`h-full w-full rounded-full ${GRADIENT} p-1`}>
                <div className="h-full w-full rounded-full bg-mist p-1.5">
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image src={img.src} alt={img.alt} fill sizes="176px" className="object-cover" />
                  </div>
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-full ${GRADIENT} font-serif text-base text-white ring-4 ring-paper`}
              >
                {number}
              </span>
            </div>

            <Reveal className="min-w-0 flex-1 pt-1 lg:pt-8 lg:text-center" delay={index * 80}>
              <h3 className="font-serif text-xl font-semibold leading-snug text-forest lg:text-2xl">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-forest/75 sm:text-base">
                {step.description}
              </p>
              {/* Mobile photo, kept modest so the page doesn't get too long */}
              <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-mist sm:max-w-md lg:hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 448px, 85vw" className="object-cover" />
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}