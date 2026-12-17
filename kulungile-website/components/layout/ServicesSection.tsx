import Image from "next/image";
import vegitables from "../../public/service/for.jpg"
import fruit from "../../public/service/vegetables.jpg"
import logo from "../../public/logo.jpg"
import { Figtree, Source_Serif_4 } from "next/font/google";
import {
  ArrowUpRight,
  Baby,
  HeartPulse,
  Scale,
  Sprout,
  Waves,
  type LucideIcon,
} from "lucide-react";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-serif-4",
  display: "swap",
});

type Service = {
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Weight Management",
    description:
      "Personalised nutrition guidance to help you build sustainable eating habits that fit your routine, preferences and goals.",
    href: "/services/programmes#weight-management",
    Icon: Scale,
  },
  {
    title: "Medical Conditions",
    description:
      "Evidence-based nutrition support for conditions such as diabetes, high blood pressure and heart disease, shaped around your care and daily life.",
    href: "/services/programmes#medical-conditions",
    Icon: HeartPulse,
  },
  {
    title: "Gut Health",
    description:
      "Support for digestive concerns and food-related sensitivities, with practical guidance to help you find an approach that feels comfortable and sustainable.",
    href: "/services/programmes#gut-health",
    Icon: Waves,
  },
  {
    title: "Maternal & Child Nutrition",
    description:
      "Nutrition care for mothers and young children—from maternal health and breastfeeding to infant feeding and family wellbeing.",
    href: "/services/programmes#maternal-child",
    Icon: Baby,
  },
];

/**
 * A self-contained, responsive services section for the Kulungile Dietitians site.
 * Place the supplied image assets in the app's /public/images directory.
 */
export default function ServicesSection() {
  return (
    <section
      aria-label="Kulungile Dietitians services"
      className={`${figtree.variable} ${sourceSerif.variable} overflow-hidden bg-[#fbfbfb] font-[family-name:var(--font-figtree)] text-[#14421A]`}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b]">
  <div className="mx-auto grid min-h-[560px] w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-6 py-16 sm:px-8 sm:py-20 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:gap-16">
    <div>
      <div className="mb-7 flex items-center gap-3">
        <Image
          src={logo}
          alt="Kulungile Dietitians"
          width={56}
          height={56}
          className="h-12 w-12 rounded-full border border-white/60 object-cover sm:h-14 sm:w-14"
          priority
        />
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.2em] text-[#c5dfb9]">
          Services
        </p>
      </div>

      <h1 className="m-0 max-w-[720px] font-[family-name:var(--font-source-serif-4)] text-[clamp(2.65rem,5vw,3.5rem)] font-medium leading-[1.1] text-white">
        Nutrition care, shaped around you.
      </h1>

      <p className="mt-6 max-w-[600px] text-base leading-[1.7] text-[#e8f0e4] sm:text-[19px]">
        Kulungile Dietitians offers evidence-based nutrition support for
        everyday wellbeing, medical conditions, digestive health and family
        nutrition. Explore what we offer below.
      </p>
    </div>

    <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-full border-[8px] border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.28)] md:mx-0 md:justify-self-end">
      <Image
        src={fruit}
        alt="A colorful assortment of fresh fruits and vegetables"
        fill
        sizes="(min-width: 768px) 38vw, 80vw"
        className="object-cover"
        priority
      />
    </div>
  </div>
</div>

      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:px-8 sm:py-[112px]">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F7A2F]">
          What We Offer
        </p>
        <h2 className="mb-10 max-w-[640px] font-[family-name:var(--font-source-serif-4)] text-[2.25rem] font-medium leading-[1.15] sm:mb-14 sm:text-[2.5rem]">
          Four areas of support, one personal approach.
        </h2>

        <div className="grid grid-cols-1 gap-5 min-[621px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {services.map(({ title, description, href, Icon }) => (
            <article
              key={title}
              className="group flex flex-col rounded-[22px] border border-[#dfe8da] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,66,26,0.10)] motion-reduce:transform-none motion-reduce:transition-none sm:p-[30px_26px_26px]"
            >
              <div className="mb-6 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#EEF4EA] text-[#14421A]">
                <Icon aria-hidden="true" size={26} strokeWidth={1.6} />
              </div>
              <h3 className="mb-3.5 font-[family-name:var(--font-source-serif-4)] text-2xl font-medium leading-tight">
                {title}
              </h3>
              <p className="mb-7 text-[15px] leading-[1.65] text-[#2f5a35]">
                {description}
              </p>
              <a
                href={href}
                className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border-[1.5px] border-[#14421A] px-6 text-[15px] font-semibold text-[#14421A] transition-colors hover:bg-[#14421A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F7A2F]"
                aria-label={`Learn more about ${title}`}
              >
                Learn More
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </a>
            </article>
          ))}
        </div>
      </div>

      {/* <section aria-labelledby="services-fees-heading" className="bg-white py-20 sm:py-[112px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 sm:px-8 min-[821px]:grid-cols-[1fr_1.7fr] min-[821px]:gap-[72px]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F7A2F]">
              Our Fees
            </p>
            <h2 id="services-fees-heading" className="mb-5 font-[family-name:var(--font-source-serif-4)] text-[2.25rem] font-medium leading-[1.15] sm:text-[2.5rem]">
              Clear information before you book.
            </h2>
            <p className="max-w-[360px] text-[17px] leading-[1.65] text-[#2f5a35]">
              Everything you need to know about the cost of care, and how to arrange it for yourself or your organisation.
            </p>
          </div>

          <div className="border-b border-[#cfdcc9]">
            <div className="grid grid-cols-1 gap-2 border-t border-[#cfdcc9] py-7 min-[821px]:grid-cols-[70px_1fr_auto] min-[821px]:items-start min-[821px]:gap-6 min-[821px]:py-[34px]">
              <span className="font-[family-name:var(--font-source-serif-4)] text-xl text-[#3F7A2F]">01</span>
              <div>
                <h3 className="font-[family-name:var(--font-source-serif-4)] text-2xl font-medium">Consultation fees</h3>
                <p className="mt-2 max-w-[520px] text-base leading-[1.65] text-[#2f5a35]">
                  Learn what a consultation involves and the options available, in person or online.
                </p>
              </div>
              <a className="mt-2 w-fit whitespace-nowrap border-b-[1.5px] border-[#3F7A2F] pb-0.5 text-[15px] font-semibold min-[821px]:mt-0" href="/services/fees">View fees</a>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[#cfdcc9] py-7 min-[821px]:grid-cols-[70px_1fr_auto] min-[821px]:items-start min-[821px]:gap-6 min-[821px]:py-[34px]">
              <span className="font-[family-name:var(--font-source-serif-4)] text-xl text-[#3F7A2F]">02</span>
              <div>
                <h3 className="font-[family-name:var(--font-source-serif-4)] text-2xl font-medium">Medical aid</h3>
                <p className="mt-2 max-w-[520px] text-base leading-[1.65] text-[#2f5a35]">
                  Find out how medical aid claims work and what to ask your scheme before your visit.
                </p>
              </div>
              <a className="mt-2 w-fit whitespace-nowrap border-b-[1.5px] border-[#3F7A2F] pb-0.5 text-[15px] font-semibold min-[821px]:mt-0" href="/services/medical-aid">Medical aid information</a>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[#cfdcc9] py-7 min-[821px]:grid-cols-[70px_1fr_auto] min-[821px]:items-start min-[821px]:gap-6 min-[821px]:py-[34px]">
              <span className="font-[family-name:var(--font-source-serif-4)] text-xl text-[#3F7A2F]">03</span>
              <div>
                <h3 className="font-[family-name:var(--font-source-serif-4)] text-2xl font-medium">Group &amp; Corporate Enquiries</h3>
                <p className="mt-2 max-w-[520px] text-base leading-[1.65] text-[#2f5a35]">
                  For companies, football clubs, sports teams and other organisations seeking group nutrition services. Arrangements such as monthly payments can be discussed on enquiry. This is an enquiry, not a confirmed plan.
                </p>
              </div>
              <a className="mt-2 w-fit whitespace-nowrap border-b-[1.5px] border-[#3F7A2F] pb-0.5 text-[15px] font-semibold min-[821px]:mt-0" href="/contact">Make an enquiry</a>
            </div>
          </div>
        </div>
      </section> */}

      <section aria-labelledby="services-business-heading" className="bg-[#eef4ea] py-20 sm:py-[112px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 sm:px-8 min-[821px]:grid-cols-2 min-[821px]:gap-[72px]">
          <div className="relative aspect-[4/5] max-h-[600px] overflow-hidden rounded-[24px] bg-[#c9dcc0]">
            <Image
              src={vegitables}
              alt="Fresh produce representing balanced nutrition"
              fill
              sizes="(min-width: 821px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F7A2F]">
              More for Professionals
            </p>
            <h2 id="services-business-heading" className="mb-9 font-[family-name:var(--font-source-serif-4)] text-[2.25rem] font-medium leading-[1.15] sm:text-[2.5rem]">
              Nutrition support for teams and organisations.
            </h2>

            <h3 className="mb-2 font-[family-name:var(--font-source-serif-4)] text-[22px] font-medium">For Business</h3>
            <ul className="mb-8 list-none p-0">
              {[
                "Workplace nutrition",
                "Corporate nutrition talks",
                "Corporate nutrition programmes",
                "Employee wellness initiatives",
              ].map((item) => (
                <li key={item} className="border-t border-[#c6d6bf] py-3.5 text-base">{item}</li>
              ))}
            </ul>

            <h3 className="mb-2 font-[family-name:var(--font-source-serif-4)] text-[22px] font-medium">For Sports</h3>
            <ul className="mb-8 list-none p-0">
              {[
                "Sports nutrition",
                "Nutrition support for athletes",
                "Nutrition support for sports teams",
              ].map((item) => (
                <li key={item} className="border-t border-[#c6d6bf] py-3.5 text-base">{item}</li>
              ))}
            </ul>

            <a
              href="/services/business-sports"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#14421A] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#3F7A2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F7A2F]"
            >
              Explore Business &amp; Sports
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>

      {/* <section aria-label="Nutrition care message" className="px-6 py-24 text-center sm:py-32">
        <div className="mx-auto max-w-[1200px]">
          <Sprout aria-hidden="true" className="mx-auto text-[#3F7A2F]" size={34} strokeWidth={1.6} />
          <p className="mx-auto mt-6 max-w-[680px] font-[family-name:var(--font-source-serif-4)] text-[2rem] font-medium leading-[1.2] sm:text-[2.5rem]">
            Good nutrition begins with a conversation.
          </p>
          <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#3F7A2F]">
            Evidence-based nutrition care
          </p>
        </div>
      </section> */}
    </section>
  );
}
