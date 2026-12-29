import type { Metadata } from "next";
import Link from "next/link";
import { FaCreditCard, FaUniversity } from "react-icons/fa";
import Reveal from "@/components/about/Reveal";
import { ROUTES } from "@/components/contact/contactConfig";
import ClosingCta from "@/components/shared/ClosingCta";
import ImageFrame from "@/components/shared/ImageFrame";
import NumberedSteps from "@/components/shared/NumberedSteps";

export const metadata: Metadata = {
  title: "Fees, Medical Aid & Group Programmes | Kulungile Dietitians",
  description:
    "Explore nutrition consultation fees, medical aid information and tailored nutrition programmes for businesses, organisations and sports teams at Kulungile Dietitians.",
};

/* Photography: use approved Kulungile photos where possible, otherwise licensed imagery.
   For static imports: import img from "@/public/fees/hero.jpg" and use `src: img`. */
const IMAGES = {
  hero: { src: "/fees/hero.jpg", alt: "A dietitian speaking with a client about their nutrition consultation" },
  individual: { src: "/fees/individual.jpg", alt: "A dietitian consulting with a client in a welcoming setting" },
  medicalAid: { src: "/fees/medical-aid.jpg", alt: "A tidy desk with healthcare paperwork and a notebook" },
  corporate: { src: "/fees/corporate.jpg", alt: "Colleagues taking part in a workplace nutrition session" },
  group: { src: "/fees/group.jpg", alt: "A sports team enjoying a healthy meal together" },
};

// Published consultation fees. Prices are "from" (starting) prices.
type Fee = {
  name: string;
  from: string;
  unit?: string;
  details: string[]; // duration, format, suitability
  includes: string[];
};

const FEES: Fee[] = [
  {
    name: "First Consultation",
    from: "R750",
    unit: "per session",
    details: ["60 minutes", "In person", "All conditions"],
    includes: [
      "Nutritional assessment (body composition, dietary history and habits, and clinical signs)",
      "Nutrition counselling and management",
      "Personalised meal plan and diet sheet",
      "Recipes",
      "Goal and habit tracker",
    ],
  },
  {
    name: "Follow-Up Consultation",
    from: "R400",
    details: ["60 minutes", "In person", "All conditions"],
    includes: [
      "Body composition tracking",
      "Meal plan adjustments if needed",
      "Habit and goal tracking",
      "Coaching and support",
    ],
  },
];

const eyebrow = "text-sm font-medium uppercase tracking-[0.18em] text-leaf";
const h2 = "font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl";
const sub = "mt-4 font-serif text-xl italic leading-snug text-leaf sm:text-2xl";
const body = "text-base leading-relaxed text-forest/80 sm:text-lg";
const linkClass =
  "rounded-sm font-medium text-forest underline decoration-leaf underline-offset-4 outline-none hover:text-leaf focus-visible:ring-2 focus-visible:ring-leaf";
const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2";

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((i) => (
        <li key={i} className="relative pl-5 text-[15px] leading-relaxed text-forest/85 sm:text-base">
          <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf" />
          {i}
        </li>
      ))}
    </ul>
  );
}

const MEDICAL_AID_POINTS = [
  "Whether dietitian consultations are covered",
  "Whether you have available benefits",
  "Any applicable benefit limits",
  "Whether pre-authorisation is required",
  "Whether payment is made directly or through reimbursement",
];

const CORPORATE_AREAS = [
  "Workplace nutrition education",
  "Employee wellness programmes",
  "Corporate nutrition talks",
  "Group nutrition workshops",
  "Nutrition awareness initiatives",
  "Tailored nutrition programmes for organisations",
];

const GROUP_AREAS = [
  "Group nutrition education",
  "Sports nutrition guidance",
  "Team nutrition workshops",
  "Nutrition guidance for athletes",
  "Group consultation arrangements",
  "Nutrition awareness and healthy eating sessions",
];

const PATH_A = [
  { title: "Choose Your Consultation", description: "Decide whether you prefer a mobile in-person consultation or an online consultation." },
  { title: "Submit Your Booking Request", description: "Provide your contact information and preferred consultation arrangements. For in-person consultations, provide your preferred location and suburb." },
  { title: "Receive Your Fees and Confirmation", description: "The practice reviews your request, communicates the applicable consultation fee and confirms the appointment and location arrangements." },
  { title: "Attend Your Consultation", description: "Meet the dietitian at the agreed location or attend your online consultation." },
];

const PATH_B = [
  { title: "Tell Us About Your Requirements", description: "Share whether you represent a business, organisation, sports team or other group." },
  { title: "Discuss Your Objectives", description: "Provide information about your group size, objectives and the type of nutrition support you are interested in." },
  { title: "Receive a Proposed Arrangement", description: "The practice can discuss suitable programme arrangements and applicable pricing based on your requirements." },
  { title: "Confirm Your Programme", description: "Once the details have been agreed upon, the arrangements can be confirmed." },
];

export default function FeesPage() {
  return (
    <main>
      {/* 1. Hero */}
      <section aria-labelledby="fees-heading" className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10">
          <Reveal>
            <p className={eyebrow}>Fees &amp; Programmes</p>
            <h1 id="fees-heading" className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
              Nutrition Care That Works for You, Your Team and Your Organisation.
            </h1>
            <div className={`mt-6 max-w-xl space-y-4 ${body}`}>
              <p>
                Whether you are considering an individual nutrition consultation,
                exploring your medical aid options or looking for nutrition
                support for a group or organisation, Kulungile &ndash; It Is
                Well Dietitians is here to help.
              </p>
              <p>
                We aim to make the process clear and straightforward, with
                consultation fees and programme arrangements discussed according
                to your individual or organisational needs.
              </p>
            </div>
            <nav aria-label="Choose your pathway" className="mt-8">
              <ul className="flex flex-wrap gap-3">
                {[
                  { label: "Individual consultations", href: "#individual-fees" },
                  { label: "Medical aid", href: "#medical-aid" },
                  { label: "Businesses & groups", href: "#corporate-programmes" },
                ].map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      className="inline-flex rounded-full border border-forest/25 bg-paper px-5 py-2.5 text-sm font-medium text-forest outline-none motion-safe:transition-colors hover:border-forest hover:bg-white focus-visible:ring-2 focus-visible:ring-leaf"
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
          <Reveal delay={100}>
            <ImageFrame src={IMAGES.hero.src} alt={IMAGES.hero.alt} priority />
          </Reveal>
        </div>
      </section>

      {/* 2. Individual fees */}
      <section id="individual-fees" aria-labelledby="individual-fees-title" className="scroll-mt-24 overflow-x-clip bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <ImageFrame src={IMAGES.individual.src} alt={IMAGES.individual.alt} offset="left" aspect="aspect-[4/3] sm:aspect-[5/6]" />
          </Reveal>
          <Reveal delay={100}>
            <h2 id="individual-fees-title" className={h2}>Understanding Your Consultation Fees</h2>
            <p className={sub}>Personalised Nutrition Consultations</p>
            <div className={`mt-5 space-y-4 ${body}`}>
              <p>
                Every individual&rsquo;s nutritional needs are different. For
                this reason, consultation arrangements are discussed with you
                during the booking process.
              </p>
              <p>
                Our consultation fees are listed below and are starting prices. The practice will confirm the applicable fee with you before confirming your appointment.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Consultation fees</h3>
              <ul className="mt-4 divide-y divide-forest/15 border-y border-forest/15">
                {FEES.map((fee) => (
                  <li key={fee.name} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="font-serif text-xl font-semibold text-forest sm:text-2xl">{fee.name}</h4>
                      <p className="text-forest">
                        <span className="text-sm text-forest/60">From </span>
                        <span className="font-serif text-3xl font-semibold">{fee.from}</span>
                        {fee.unit ? <span className="text-sm text-forest/60"> {fee.unit}</span> : null}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-forest/65">{fee.details.join(" · ")}</p>
                    <p className="mt-4 text-sm font-medium text-forest">Includes:</p>
                    <List items={fee.includes} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-forest/70">
                The fees above are for in-person consultations. Fees for online consultations are communicated during the booking process.
              </p>
            </div>

            <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Individual consultations are available through</h3>
            <List items={["Mobile in-person consultations", "Online consultations"]} />
            <p className="mt-5 text-[15px] leading-relaxed text-forest/75 sm:text-base">
              For mobile consultations, the dietitian travels to meet clients at
              a mutually agreed location after the appointment and location
              have been reviewed and confirmed. Online consultations are also
              available for clients who prefer remote nutrition guidance.
            </p>
            <p className="mt-3 text-sm text-forest/70">
              A booking request does not automatically confirm an appointment.
              Learn more about{" "}
              <Link href="/services#consultations" className={linkClass}>how consultations work</Link> or{" "}
              <Link href="/areas" className={linkClass}>where we serve</Link>.
            </p>
            <p className="mt-7">
              <Link href={ROUTES.booking} className={`${btnPrimary} focus-visible:ring-offset-paper`}>Book an Appointment</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. Medical aid */}
      <section id="medical-aid" aria-labelledby="medical-aid-title" className="scroll-mt-24 overflow-x-clip bg-mist py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal className="lg:order-1">
            <h2 id="medical-aid-title" className={h2}>Medical Aid Accepted</h2>
            <p className={sub}>Making Nutrition Care More Accessible.</p>
            <div className={`mt-5 space-y-4 ${body}`}>
              <p>
                Kulungile &ndash; It Is Well Dietitians accepts medical aid.
                Depending on your medical aid scheme and plan, you may be able
                to use your available benefits towards your nutrition
                consultations.
              </p>
              <p>
                We encourage clients to contact their medical aid provider
                before their appointment to understand their available benefits
                and any applicable requirements, such as:
              </p>
            </div>
            <List items={MEDICAL_AID_POINTS} />
            <p role="note" className="mt-6 border-l-2 border-leaf bg-paper/60 py-3 pl-4 pr-3 text-sm leading-relaxed text-forest/80 sm:text-base">
              Medical aid benefits and coverage vary depending on your scheme and plan. Acceptance of medical aid does not guarantee that every consultation will be covered.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:order-2">
            <ImageFrame src={IMAGES.medicalAid.src} alt={IMAGES.medicalAid.alt} aspect="aspect-[4/3] sm:aspect-[5/6]" />
          </Reveal>
        </div>
      </section>

      {/* 4. Payment methods */}
      <section id="payment-methods" aria-labelledby="payment-title" className="scroll-mt-24 bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 id="payment-title" className={h2}>Convenient Payment Options</h2>
            <p className={`mx-auto mt-4 max-w-xl ${body}`}>Kulungile accepts the following payment methods:</p>
            <ul className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:gap-6">
              {[
                { label: "EFT", detail: "Electronic Funds Transfer", Icon: FaUniversity },
                { label: "Card payments", detail: "Pay by card", Icon: FaCreditCard },
              ].map(({ label, detail, Icon }) => (
                <li key={label} className="flex items-center gap-4 rounded-2xl border border-forest/15 px-6 py-5 text-left sm:min-w-[16rem]">
                  <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-serif text-lg font-semibold text-forest">{label}</span>
                    <span className="block text-sm text-forest/70">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 5. Corporate programmes */}
      <section id="corporate-programmes" aria-labelledby="corporate-title" className="scroll-mt-24 overflow-x-clip bg-mist py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <ImageFrame src={IMAGES.corporate.src} alt={IMAGES.corporate.alt} offset="left" aspect="aspect-[4/3] sm:aspect-[5/6]" />
          </Reveal>
          <Reveal delay={100}>
            <h2 id="corporate-title" className={h2}>Nutrition Solutions for Businesses &amp; Organisations</h2>
            <p className={sub}>Creating Healthier Workplaces Through Nutrition.</p>
            <p className={`mt-5 ${body}`}>
              Healthy employees contribute to healthier workplaces. Kulungile
              offers nutrition-related programmes and educational initiatives
              for organisations looking to encourage healthier eating habits
              and improve nutrition awareness among their teams and communities.
            </p>
            <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Areas of support</h3>
            <List items={CORPORATE_AREAS} />
            <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Programme arrangements</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-forest/80 sm:text-base">
              Corporate arrangements can be discussed according to the
              organisation&rsquo;s requirements, number of participants and type
              of programme needed. The practice can discuss suitable
              arrangements and provide relevant pricing after understanding
              your requirements.
            </p>
            <p className="mt-7">
              <Link href={`${ROUTES.contact}?enquiry=corporate`} className={`${btnPrimary} focus-visible:ring-offset-mist`}>
                Enquire About Corporate Programmes
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. Group & sports */}
      <section id="group-programmes" aria-labelledby="group-title" className="scroll-mt-24 overflow-x-clip bg-paper py-16 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal className="lg:order-1">
            <h2 id="group-title" className={h2}>Better Nutrition, Stronger Teams.</h2>
            <p className={sub}>Nutrition Support for Groups, Athletes and Sports Teams.</p>
            <p className={`mt-5 ${body}`}>
              Whether you are part of a sports team, training group or
              organisation looking to improve your collective nutrition habits,
              Kulungile can discuss group nutrition arrangements suited to your
              needs.
            </p>
            <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Areas of support</h3>
            <List items={GROUP_AREAS} />
            <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">Group arrangements</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-forest/80 sm:text-base">
              Group and sports team arrangements are discussed according to the
              group&rsquo;s size, objectives and type of nutrition support
              required. Please get in touch so the practice can understand your
              needs and discuss suitable arrangements.
            </p>
            <p className="mt-7">
              <Link href={`${ROUTES.contact}?enquiry=sports`} className={`${btnPrimary} focus-visible:ring-offset-paper`}>
                Discuss a Group Programme
              </Link>
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:order-2">
            <ImageFrame src={IMAGES.group.src} alt={IMAGES.group.alt} aspect="aspect-[4/3] sm:aspect-[5/6]" />
          </Reveal>
        </div>
      </section>

      {/* 7. Getting started */}
      <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24 bg-mist py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="how-title" className={h2}>Getting Started Is Simple.</h2>
            <p className={`mt-5 ${body}`}>
              Whether you are booking an individual consultation or enquiring
              about a group programme, we will guide you through the next steps.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-16">
            <Reveal className="border-t-2 border-forest pt-6">
              <p className={eyebrow}>Path A</p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">Individual Consultations</h3>
              <div className="mt-8"><NumberedSteps steps={PATH_A} layout="stack" /></div>
              <p className="mt-8">
                <Link href={ROUTES.booking} className={`${btnPrimary} focus-visible:ring-offset-mist`}>Book an Appointment</Link>
              </p>
            </Reveal>
            <Reveal delay={100} className="border-t-2 border-leaf pt-6">
              <p className={eyebrow}>Path B</p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">Businesses and Groups</h3>
              <div className="mt-8"><NumberedSteps steps={PATH_B} layout="stack" /></div>
              <p className="mt-8">
                <Link
                  href={ROUTES.contact}
                  className="inline-flex items-center justify-center rounded-full border border-forest px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors hover:bg-paper focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
                >
                  Make an Enquiry
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCta
        id="fees-cta-heading"
        heading="Let’s Find the Right Nutrition Arrangement for You."
        text="Whether you are seeking individual nutrition support or exploring a programme for your organisation or team, we would love to hear from you."
        primary={{ label: "Book an Appointment", href: ROUTES.booking }}
        secondary={{ label: "Contact Us", href: ROUTES.contact }}
      />
    </main>
  );
}