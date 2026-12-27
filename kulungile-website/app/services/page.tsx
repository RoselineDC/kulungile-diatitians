import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import { ROUTES } from "@/components/contact/contactConfig";
import ClosingCta from "@/components/shared/ClosingCta";
import ImageFrame from "@/components/shared/ImageFrame";
import NumberedSteps from "@/components/shared/NumberedSteps";
import { MOBILE_SECTION_IMAGE, SERVICES, SERVICES_HERO } from "@/components/services/servicesContent";

export const metadata: Metadata = {
  title: "Our Services | Kulungile Dietitians",
  description:
    "Explore Kulungile Dietitians' personalised nutrition services, from weight management and digestive health to maternal and child nutrition, with mobile and online consultations across Pretoria and Johannesburg.",
};

const eyebrow = "text-sm font-medium uppercase tracking-[0.18em] text-leaf";
const h2 = "font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl";
const linkClass =
  "rounded-sm font-medium text-forest underline decoration-leaf underline-offset-4 outline-none hover:text-leaf focus-visible:ring-2 focus-visible:ring-leaf";

const CONSULTATION_STEPS = [
  { title: "Request an Appointment", description: "Choose an in-person or online consultation and submit your appointment request." },
  { title: "Share Your Preferred Location", description: "For in-person consultations, provide your suburb and preferred meeting location." },
  { title: "Receive Confirmation", description: "The practice reviews your request and confirms the appointment and location arrangements." },
  { title: "Attend Your Consultation", description: "Meet the dietitian at the agreed location or attend your online consultation." },
];

const JOURNEY_STEPS = [
  { title: "Nutrition Assessment", description: "Discussing your health background, eating habits, lifestyle and personal goals." },
  { title: "Personalised Nutrition Guidance", description: "Receiving recommendations suited to your nutritional needs and circumstances." },
  { title: "Practical Meal Planning", description: "Exploring realistic food choices and meal ideas that work with your routine." },
  { title: "Ongoing Support", description: "Reviewing progress, addressing challenges and adjusting recommendations where appropriate." },
];

const MOBILE_POINTS = [
  "Clients must request an appointment before receiving a consultation.",
  "The dietitian travels to meet clients at a mutually agreed and convenient location.",
  "Possible meeting locations include your home, workplace or another suitable location.",
  "Provide your preferred location and suburb when requesting an in-person appointment.",
  "The practice reviews and confirms each requested location individually.",
  "Booking requests are accepted across Pretoria and Johannesburg, Gauteng.",
  "There are no additional travel fees within the confirmed service arrangements in these two cities.",
];

export default function ServicesPage() {
  return (
    <main>
      {/* 1. Hero */}
      <section aria-labelledby="services-heading" className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10">
          <Reveal>
            <p className={eyebrow}>Our Services</p>
            <h1 id="services-heading" className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
              Nutrition Care That Meets You Where You Are.
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-forest/80 sm:text-lg">
              <p>
                At Kulungile &ndash; It Is Well Dietitians, we believe that good
                nutrition should be practical, personalised and suited to your
                individual needs. We provide nutrition guidance and care that
                considers your health, lifestyle, food preferences and personal
                goals.
              </p>
              <p>
                Whether you are managing a health condition, improving your
                digestive health, navigating motherhood or working towards
                better overall wellbeing, we are here to support you with an
                individualised approach to nutrition.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ImageFrame src={SERVICES_HERO.src} alt={SERVICES_HERO.alt} priority aspect="aspect-[4/5]" />
          </Reveal>
        </div>
      </section>

      {/* 2. Service navigation */}
      <section aria-labelledby="explore-heading" className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="explore-heading" className={h2}>Explore Our Nutrition Services</h2>
            <p className="mt-4 text-base leading-relaxed text-forest/75 sm:text-lg">
              Discover the different areas of nutrition care and find the support that best suits your needs.
            </p>
          </Reveal>
          <nav aria-label="Nutrition services" className="mt-10">
            {/* Scrollable pills on small screens, ruled grid from md */}
            <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:overflow-visible md:p-0">
              <ul className="flex w-max gap-2 md:grid md:w-auto md:grid-cols-2 md:gap-x-10 md:gap-y-0 lg:grid-cols-4">
                {SERVICES.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex items-center gap-3 whitespace-nowrap rounded-full border border-forest/20 px-4 py-2.5 text-sm text-forest outline-none motion-safe:transition-colors hover:bg-mist focus-visible:ring-2 focus-visible:ring-leaf md:whitespace-normal md:rounded-none md:border-0 md:border-t md:border-forest/15 md:px-0 md:py-4 md:text-base md:hover:bg-transparent md:hover:text-leaf"
                    >
                      <span aria-hidden="true" className="hidden font-serif text-leaf md:inline">{String(i + 1).padStart(2, "0")}</span>
                      {s.navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </section>

      {/* 3. Detailed services */}
      {SERVICES.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`scroll-mt-24 overflow-x-clip py-16 sm:py-24 ${i % 2 === 0 ? "bg-mist" : "bg-paper"}`}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
              <Reveal className={flip ? "lg:order-2" : ""}>
                <ImageFrame src={s.image.src} alt={s.image.alt} offset={flip ? "left" : "right"} aspect="aspect-[4/3] sm:aspect-[5/6]" />
              </Reveal>
              <Reveal delay={100} className={flip ? "lg:order-1" : ""}>
                <p className={eyebrow}>{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${s.id}-title`} className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-4 font-serif text-xl italic leading-snug text-leaf sm:text-2xl">{s.intro}</p>
                <p className="mt-5 text-base leading-relaxed text-forest/80 sm:text-lg">{s.description}</p>

                <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Areas of support</h3>
                <ul className={`mt-3 gap-x-8 ${s.areas.length > 6 ? "sm:columns-2" : ""}`}>
                  {s.areas.map((a) => (
                    <li key={a} className="relative mb-2.5 break-inside-avoid pl-5 text-[15px] leading-relaxed text-forest/85 sm:text-base">
                      <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf" />
                      {a}
                    </li>
                  ))}
                </ul>

                {s.note ? (
                  <p className="mt-5 border-l-2 border-leaf pl-4 text-sm leading-relaxed text-forest/75 sm:text-base">{s.note}</p>
                ) : null}
                {s.link ? (
                  <p className="mt-5">
                    <Link href={s.link.href} className={linkClass}>{s.link.label}</Link>
                  </p>
                ) : null}
              </Reveal>
            </div>
          </section>
        );
      })}

      {/* 4. Mobile and online consultations */}
      <section id="consultations" aria-labelledby="consultations-heading" className="scroll-mt-24 overflow-x-clip bg-mist py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className={eyebrow}>Mobile &amp; Online Consultations</p>
              <h2 id="consultations-heading" className={`mt-3 ${h2}`}>
                Nutrition Care, Wherever You Feel Comfortable.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/80 sm:text-lg">
                We understand that convenience matters when accessing nutrition
                care. That&rsquo;s why Kulungile offers mobile consultations,
                bringing personalised nutrition support closer to you.
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/80 sm:text-lg">
                After your appointment request and preferred location have been
                reviewed and confirmed, the dietitian travels to meet you at the
                agreed location.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ImageFrame src={MOBILE_SECTION_IMAGE.src} alt={MOBILE_SECTION_IMAGE.alt} aspect="aspect-[4/3]" />
            </Reveal>
          </div>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h3 className="font-serif text-2xl font-semibold text-forest">Mobile in-person consultations</h3>
              <ul className="mt-4 space-y-3">
                {MOBILE_POINTS.map((p) => (
                  <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-forest/85 sm:text-base">
                    <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-forest/70">Not every suburb or address is automatically covered. Each location is confirmed by the practice.</p>
            </Reveal>
            <Reveal delay={100}>
              <h3 className="font-serif text-2xl font-semibold text-forest">Online consultations</h3>
              <p className="mt-4 text-base leading-relaxed text-forest/85">
                Online consultations are also available for clients who prefer
                remote nutrition guidance. You can select your preferred
                consultation format when requesting an appointment.
              </p>
              <p className="mt-4 text-base leading-relaxed text-forest/85">
                All consultations are by appointment, and a booking request does
                not automatically guarantee an appointment.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 border-t border-forest/15 pt-12">
            <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">How a consultation is arranged</h3>
            <div className="mt-8">
              <NumberedSteps steps={CONSULTATION_STEPS} />
            </div>
          </div>

          {/* Supporting information */}
          <dl className="mt-16 grid gap-x-10 gap-y-8 border-t border-forest/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-serif text-lg font-semibold text-forest">Medical Aid</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-forest/75">
                Medical aid is accepted. However, benefits and coverage depend on your medical aid scheme and plan. Please confirm your available benefits with your medical aid provider.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold text-forest">Travel Fees</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-forest/75">
                There are no additional travel fees within the confirmed mobile consultation arrangements in Pretoria and Johannesburg. Location confirmation is still required.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold text-forest">Payment Methods</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-forest/75">EFT and card payments are accepted.</dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold text-forest">Consultation Fees</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-forest/75">
                Consultation fees are provided on the{" "}
                <Link href="/services/fees" className={linkClass}>Fees page</Link>.
              </dd>
            </div>
          </dl>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link
              href={ROUTES.booking}
              className="inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white outline-none motion-safe:transition-colors hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
            >
              Book an Appointment
            </Link>
            <Link
              href="/areas"
              className="inline-flex items-center justify-center rounded-full border border-forest px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors hover:bg-paper focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
            >
              Explore Areas We Serve
            </Link>
          </div>
        </div>
      </section>

      {/* 5. What to expect */}
      <section aria-labelledby="journey-heading" className="bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="journey-heading" className={h2}>Your Nutrition Journey, Step by Step.</h2>
            <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
              Your nutrition journey begins with understanding your individual
              needs. Depending on the reason for your consultation, the process
              may include:
            </p>
          </Reveal>
          <div className="mt-12 sm:mt-16">
            <NumberedSteps steps={JOURNEY_STEPS} />
          </div>
        </div>
      </section>

      <ClosingCta
        id="services-cta-heading"
        heading="Your Health Journey Starts With a Conversation."
        text="Let us help you find an approach to nutrition that works for your needs, lifestyle and goals."
        primary={{ label: "Book an Appointment", href: ROUTES.booking }}
        secondary={{ label: "Contact Us", href: ROUTES.contact }}
      />
    </main>
  );
}