"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Static imports: Next.js reads the real width/height, so there is no layout shift.
// Add one import per photo, then point each step's `image` at it.
import assessmentImg from "../../public/forms/Firstform.jpg";
import bookingImg from "../../public/forms/book.jpg";
import consultationImg from "../../public/forms/consult.jpg";
import planImg from "../../public/forms/plan.jpg";
import actionImg from "../../public/forms/action.jpg";
import followUpImg from "../../public/forms/support.jpg";

type JourneyStep = {
  title: string;
  description: string;
  image: StaticImageData | string;
  alt: string;
};

// Replace image paths with approved Kulungile photography when available.
// Use square crops (e.g. 800 x 800) in a consistent style.
const STEPS: JourneyStep[] = [
  {
    title: "Book Your Appointment",
    description:
      "Choose a consultation time that works for you, whether you prefer to meet in person or connect online. Your journey towards more personalised nutrition care starts with a booking.",
    image: bookingImg,
    alt: "A woman scheduling a consultation appointment on her phone",
  },
  {
    title: "Complete Your Assessment",
    description:
      "Before your consultation, complete a health and lifestyle questionnaire. This gives your dietitian valuable insight into your health background, eating habits and individual needs ahead of your appointment.",
    image: assessmentImg,
    alt: "A person filling in a health and lifestyle questionnaire at a table",
  },
  {
    title: "Your Nutrition Consultation",
    description:
      "Meet with your dietitian to discuss your health, lifestyle, eating habits and nutrition goals. Together, you will review your assessment and explore an approach that considers your circumstances and priorities.",
    image: consultationImg,
    alt: "A dietitian in conversation with a client in a warm consultation room",
  },
  {
    title: "Receive Your Personalised Plan",
    description:
      "Following your consultation, your dietitian will develop a nutrition plan tailored to your health needs, personal goals, food preferences and everyday lifestyle. Your recommendations will be designed around what is practical and appropriate for you.",
    image: planImg,
    alt: "A dietitian reviewing a personalised meal plan with a client",
  },
  {
    title: "Put Your Plan into Action",
    description:
      "Turn your nutrition recommendations into everyday habits with practical guidance, meal strategies and realistic goals. Progress is approached one step at a time, helping you build changes that fit your routine and can be maintained over time.",
    image: actionImg,
    alt: "Someone preparing a balanced meal with fresh vegetables in a home kitchen",
  },
  {
    title: "Ongoing Support & Follow-Up",
    description:
      "Continue your journey with follow-up consultations to review progress, discuss challenges and make appropriate adjustments to your nutrition plan. You receive continued guidance as your needs and goals evolve.",
    image: followUpImg,
    alt: "A dietitian and client smiling during a follow-up consultation",
  },
];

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
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

type PathToBetterHealthProps = {
  /** Destination for the CTA. Pass the real booking route once it exists. */
  bookingHref?: string;
};

export default function PathToBetterHealth({
  bookingHref = "/booking",
}: PathToBetterHealthProps) {
  const { ref, inView } = useInView<HTMLOListElement>();

  return (
    <section
      aria-labelledby="path-to-better-health-heading"
      className="overflow-x-clip bg-mist py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="path-to-better-health-heading"
            className="font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl"
          >
            Your Path to Better Health
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
            Every person&rsquo;s nutrition journey is different. We guide you
            through each step with personalised care, practical guidance and
            ongoing support designed around your health, lifestyle and goals.
          </p>
        </header>

        <ol
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-y-7 sm:mt-14 lg:mt-20 lg:grid-cols-3 lg:gap-y-16"
        >
          {STEPS.map((step, index) => {
            const isFirst = index === 0;
            const isLast = index === STEPS.length - 1;
            const colInRow = index % 3;

            return (
              <li
                key={step.title}
                style={{ transitionDelay: inView ? `${index * 80}ms` : "0ms" }}
                className={[
                  "relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0 lg:px-8",
                  "motion-safe:transition-opacity motion-safe:duration-700",
                  inView ? "opacity-100" : "motion-safe:opacity-0",
                ].join(" ")}
              >
                {/* Mobile: faint vertical line behind the number circles */}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute left-5 w-px bg-forest/15 lg:hidden",
                    isFirst ? "top-5" : "top-[-1.75rem]",
                    isLast ? "h-12" : "bottom-[-1.75rem]",
                  ].join(" ")}
                />

                {/* Desktop: horizontal line through the photo centres */}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute top-[104px] hidden h-px bg-forest/20 lg:block",
                    colInRow === 0 ? "left-1/2 right-0" : "",
                    colInRow === 1 ? "left-0 right-0" : "",
                    colInRow === 2 ? "left-0 right-1/2" : "",
                  ].join(" ")}
                />

                {/* Mobile marker: dark green numbered circle */}
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] font-serif text-sm text-white lg:hidden"
                >
                  {index + 1}
                </span>

                {/* Desktop marker: photo with ring and number badge */}
                <div className="relative z-10 hidden h-[208px] w-[208px] shrink-0 lg:block">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] p-1">
                    <div className="h-full w-full rounded-full bg-mist p-2">
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={step.image}
                          alt={step.alt}
                          fill
                          sizes="208px"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-1 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] font-serif text-lg text-white ring-4 ring-mist"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Text: two columns on mobile, centred stack on desktop */}
                <div className="grid min-w-0 flex-1 grid-cols-1 gap-y-1 break-words min-[400px]:grid-cols-[6.5rem_minmax(0,1fr)] min-[400px]:gap-x-4 sm:grid-cols-[10rem_minmax(0,1fr)] lg:block lg:pt-8 lg:text-center">
                  <h3 className="text-base font-medium leading-snug text-forest lg:font-serif lg:text-2xl lg:font-semibold">
                    <span className="sr-only">Step {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-forest/75 lg:mt-3 lg:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mx-auto mt-14 max-w-2xl border-t border-forest/15 pt-12 text-center sm:mt-20 lg:mt-24 lg:pt-14">
          <h3 className="font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl">
            Your journey to better nutrition starts here.
          </h3>
          <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
            Take the first step towards nutrition care that understands your
            needs, your lifestyle and your goals.
          </p>
          <Link
            href={bookingHref}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}