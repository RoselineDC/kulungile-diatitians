import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Kulungile – It Is Well Dietitians",
  description:
    "Personalised nutrition care through mobile and online consultations. Appointment requests accepted across Pretoria and Johannesburg.",
};

// Add each image to public/service and set its path here. Empty shows a plain panel.
const images = {
  hero: "/service/vegetables.jpg",
  consultations: "",
};

type Service = {
  id: string;
  nav: string;
  title: string;
  intro: string;
  description: string;
  areas: string[];
  image: string;
  alt: string;
  note?: string;
};

const services: Service[] = [
  {
    id: "weight-management",
    nav: "Weight Management",
    title: "Weight Management",
    intro: "Building Healthier Habits for Lasting Wellbeing.",
    description:
      "Achieving and maintaining a healthy weight involves more than following a restrictive diet. We provide personalised nutrition guidance to help you develop healthier eating habits, work towards realistic goals and make sustainable lifestyle changes.",
    areas: [
      "Weight loss and weight gain support.",
      "Nutrition guidance for overweight and obesity management.",
      "Healthy eating and lifestyle guidance.",
      "Behaviour change and nutrition counselling.",
      "Practical meal planning suited to your preferences and routine.",
    ],
    image: "/service/for.jpg",
    alt: "Fresh produce for balanced everyday meals",
  },
  {
    id: "medical-conditions",
    nav: "Chronic Disease Management",
    title: "Chronic Disease Management & Medical Nutrition Therapy",
    intro: "Nutrition Support Tailored to Your Health Needs.",
    description:
      "Nutrition can play an important role in the prevention and management of various health conditions. We provide individualised dietary guidance to help clients make informed food choices and manage their nutritional needs alongside their broader healthcare.",
    areas: [
      "Diabetes and blood sugar management.",
      "Hypertension and high blood pressure.",
      "High cholesterol and heart disease.",
      "HIV and AIDS nutrition support.",
      "Gout and arthritis.",
      "Lung and liver diseases.",
      "Anaemia.",
      "Tuberculosis (TB).",
      "Oncology-related nutrition support.",
      "Renal and kidney-related nutrition needs.",
    ],
    image: "",
    alt: "A warm nutrition consultation",
    note: "Recommendations are personalised and intended to complement your broader healthcare. They do not replace medical treatment.",
  },
  {
    id: "gut-health",
    nav: "Digestive Health",
    title: "Digestive Health & Gastrointestinal Nutrition",
    intro: "Supporting a Healthier Relationship With Food.",
    description:
      "Digestive concerns can affect your comfort, appetite and everyday eating habits. We offer personalised nutrition guidance to help you understand how food choices may affect your digestive health and support your nutritional needs.",
    areas: [
      "Constipation and diarrhoea.",
      "Irritable Bowel Syndrome (IBS).",
      "Peptic ulcers.",
      "Nausea and vomiting.",
      "Poor appetite.",
      "Food allergies and intolerances.",
      "Individualised dietary guidance for digestive concerns.",
    ],
    image: "",
    alt: "Fresh vegetables and natural foods",
  },
  {
    id: "maternal-child",
    nav: "Maternal & Child Nutrition",
    title: "Maternal, Infant & Child Nutrition",
    intro: "Nourishment and Guidance Through Every Stage of Growth.",
    description:
      "Nutrition is important throughout pregnancy, motherhood, infancy and childhood. We support mothers, babies and young children with practical nutrition guidance that considers their changing nutritional needs.",
    areas: [
      "Preconception nutrition guidance.",
      "Nutrition during pregnancy.",
      "Postpartum nutrition support.",
      "Breastfeeding and lactation nutrition.",
      "Infant feeding guidance.",
      "Introduction of complementary foods.",
      "Infant and young child nutrition.",
    ],
    image: "",
    alt: "A mother and young child sharing a meal",
  },
  {
    id: "sports-nutrition",
    nav: "Sports Nutrition",
    title: "Sports & Performance Nutrition",
    intro: "Fuel Your Body for Performance, Recovery and Everyday Activity.",
    description:
      "Nutrition plays an important role in physical performance, energy levels and recovery. We provide nutrition guidance to help individuals and athletes understand their nutritional requirements and make choices that support their activity levels and goals.",
    areas: [
      "Sports nutrition assessments.",
      "Performance-focused meal planning.",
      "Nutrition for training and recovery.",
      "Body composition and nutrition goals.",
      "General nutrition guidance for athletes and active individuals.",
    ],
    image: "",
    alt: "An active person with a balanced meal",
  },
  {
    id: "specialised-dietary-planning",
    nav: "Specialised Dietary Planning",
    title: "Specialised Dietary Planning",
    intro: "Nutrition Plans Designed Around Your Individual Needs.",
    description:
      "There is no single eating plan that works for everyone. We provide personalised dietary planning that considers your health requirements, food preferences, lifestyle and nutritional goals.",
    areas: [
      "Individualised meal plans.",
      "Vegetarian and vegan dietary planning.",
      "Therapeutic dietary approaches.",
      "Family nutrition planning.",
      "Nutrition guidance for specific lifestyle and health requirements.",
    ],
    image: "",
    alt: "Meal planning with balanced foods",
  },
  {
    id: "nutrition-wellness",
    nav: "Nutrition Counselling & Wellness",
    title: "Nutrition Counselling & Wellness",
    intro: "Making Informed Food Choices for a Healthier Lifestyle.",
    description:
      "Small, practical changes can make a meaningful difference to everyday eating habits. Through nutrition counselling and education, we help individuals and families build a better understanding of food and develop healthier routines.",
    areas: [
      "One-on-one nutrition counselling.",
      "Personalised healthy eating guidance.",
      "Nutrition education.",
      "Healthy eating workshops.",
      "Preventive nutrition and wellness guidance.",
      "Support for workplace nutrition and employee wellness initiatives.",
    ],
    image: "",
    alt: "A nutrition education conversation",
  },
  {
    id: "business-sports",
    nav: "Business & Corporate Nutrition",
    title: "Business, Workplace & Corporate Nutrition",
    intro: "Creating Healthier Environments Through Nutrition Education.",
    description:
      "We also offer nutrition support for organisations seeking to encourage healthier lifestyles and improve nutrition awareness within their teams and communities.",
    areas: [
      "Workplace nutrition initiatives.",
      "Employee wellness programmes.",
      "Corporate nutrition talks and education.",
      "Group nutrition sessions.",
      "Nutrition programmes for organisations and teams.",
    ],
    image: "",
    alt: "A group nutrition talk",
    note: "For organisations and sports teams, arrangements can be discussed according to their specific requirements.",
  },
];

const booking = [
  ["Request an Appointment", "Choose an in-person or online consultation and submit your appointment request."],
  ["Share Your Preferred Location", "For in-person consultations, provide your suburb and preferred meeting location."],
  ["Receive Confirmation", "The practice reviews your request and confirms the appointment and location arrangements."],
  ["Attend Your Consultation", "Meet the dietitian at the agreed location or attend your online consultation."],
];

const journey = [
  ["Nutrition Assessment", "Discussing your health background, eating habits, lifestyle and personal goals."],
  ["Personalised Nutrition Guidance", "Receiving recommendations suited to your nutritional needs and circumstances."],
  ["Practical Meal Planning", "Exploring realistic food choices and meal ideas that work with your routine."],
  ["Ongoing Support", "Reviewing progress, addressing challenges and adjusting recommendations where appropriate."],
];

const serif = "font-[family-name:var(--font-source-serif-4,serif)] font-medium";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F7A2F]";
const wrap = "mx-auto max-w-[1200px] px-6 sm:px-8";
const h2 = `${serif} text-3xl leading-tight sm:text-4xl`;
const primary = `rounded-full bg-[#14421A] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#3F7A2F] ${focus}`;
const secondary = `rounded-full border border-[#14421A] px-7 py-3 font-semibold ${focus}`;

function Photo({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dfe8da]">
      {src && (
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main className="bg-[#fbfbfb] text-[#14421A]">
      <style>{`@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`}</style>

      <header className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-28`}>
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-[#3F7A2F]">OUR SERVICES</p>
          <h1 className={`${serif} text-4xl leading-tight sm:text-6xl`}>Nutrition Care That Meets You Where You Are.</h1>
          <p className="mt-6 leading-relaxed">
            At Kulungile – It Is Well Dietitians, we believe that good nutrition should be practical, personalised and suited to your individual needs. We provide nutrition guidance and care that considers your health, lifestyle, food preferences and personal goals.
          </p>
          <p className="mt-4 leading-relaxed">
            Whether you are managing a health condition, improving your digestive health, navigating motherhood or working towards better overall wellbeing, we are here to support you with an individualised approach to nutrition.
          </p>
        </div>
        <Photo src={images.hero} alt="Colourful fresh fruit and vegetables" priority />
      </header>

      <div className="border-y border-[#14421A]/15 bg-[#f7f3ea]">
        <div className={`${wrap} py-12`}>
          <h2 className={h2}>Explore Our Nutrition Services</h2>
          <p className="mt-3">Discover the different areas of nutrition care and find the support that best suits your needs.</p>
          <nav aria-label="Nutrition services" className="mt-6 flex gap-8 overflow-x-auto pb-3 md:flex-wrap md:gap-y-3">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={`shrink-0 whitespace-nowrap py-2 font-semibold underline decoration-[#3F7A2F]/40 underline-offset-8 hover:decoration-[#3F7A2F] ${focus}`}>
                {s.nav}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
          <div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:gap-20 md:py-24`}>
            <div className={i % 2 ? "md:order-2" : ""}>
              <Photo src={s.image} alt={s.alt} />
            </div>
            <div>
              <h2 id={`${s.id}-title`} className={h2}>{s.title}</h2>
              <p className={`${serif} mt-4 text-xl text-[#3F7A2F]`}>{s.intro}</p>
              <p className="mt-4 leading-relaxed">{s.description}</p>
              <h3 className="mt-8 font-semibold">Areas of support</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-[#3F7A2F]">
                {s.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              {s.note && <p className="mt-6 border-l-2 border-[#3F7A2F] pl-4 text-sm leading-relaxed">{s.note}</p>}
              {s.id === "business-sports" && (
                <Link href="/services/fees#corporate-programmes" className={`mt-6 inline-block font-semibold underline underline-offset-4 ${focus}`}>
                  See corporate and group programmes
                </Link>
              )}
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="consultations-title" className="bg-[#eef4ea]">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 id="consultations-title" className={h2}>Nutrition Care, Wherever You Feel Comfortable.</h2>
              <p className="mt-5 leading-relaxed">
                We understand that convenience matters when accessing nutrition care. That’s why Kulungile offers mobile consultations, bringing personalised nutrition support closer to you.
              </p>
              <p className="mt-4 leading-relaxed">
                After your appointment request and preferred location have been reviewed and confirmed, the dietitian travels to meet you at the agreed location.
              </p>
            </div>
            <Photo src={images.consultations} alt="A dietitian meeting a client at home" />
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className={`${serif} text-2xl`}>Mobile in-person consultations</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Please request an appointment before receiving a consultation.</li>
                <li>The dietitian travels to a mutually agreed and convenient location, such as your home, workplace or another suitable place.</li>
                <li>Include your preferred location and suburb in your in-person request.</li>
                <li>The practice reviews and confirms each location individually.</li>
                <li>Booking requests are accepted across Pretoria and Johannesburg, Gauteng.</li>
                <li>There are no additional travel fees within confirmed service arrangements in these two cities.</li>
              </ul>
            </div>
            <div>
              <h3 className={`${serif} text-2xl`}>Online consultations</h3>
              <p className="mt-4 leading-relaxed">
                Online consultations are available if you prefer remote nutrition guidance. Select your preferred format, in person or online, when you request an appointment.
              </p>
            </div>
          </div>

          <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {booking.map(([title, text], i) => (
              <li key={title} className="border-t border-[#14421A] pt-4">
                <span className={`${serif} text-3xl text-[#3F7A2F]`}>0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>

          <dl className="mt-16 grid gap-8 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-semibold">Medical Aid</dt>
              <dd className="mt-2">Medical aid is accepted. Benefits and coverage depend on your scheme and plan, so please confirm your available benefits with your provider.</dd>
            </div>
            <div>
              <dt className="font-semibold">Travel Fees</dt>
              <dd className="mt-2">No additional travel fees within confirmed mobile consultation arrangements in Pretoria and Johannesburg. Location confirmation is still required.</dd>
            </div>
            <div>
              <dt className="font-semibold">Payment Methods</dt>
              <dd className="mt-2">EFT and card payments are accepted.</dd>
            </div>
            <div>
              <dt className="font-semibold">Consultation Fees</dt>
              <dd className="mt-2">
                See the <Link href="/services/fees" className={`underline ${focus}`}>Fees page</Link>.
              </dd>
            </div>
          </dl>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/booking" className={primary}>Book an Appointment</Link>
            <Link href="/areas" className={secondary}>Explore Areas We Serve</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="journey-title" className={`${wrap} py-20 md:py-28`}>
        <h2 id="journey-title" className={h2}>Your Nutrition Journey, Step by Step.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed">
          Your nutrition journey begins with understanding your individual needs. Depending on the reason for your consultation, the process may include:
        </p>
        <ol className="mt-10 max-w-3xl">
          {journey.map(([title, text], i) => (
            <li key={title} className="flex gap-6 border-t border-[#14421A]/20 py-7">
              <span className={`${serif} text-3xl text-[#3F7A2F]`}>0{i + 1}</span>
              <div>
                <h3 className={`${serif} text-xl`}>{title}</h3>
                <p className="mt-2 leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cta-title" className="bg-[#14421A] text-white">
        <div className={`${wrap} py-20 text-center md:py-28`}>
          <h2 id="cta-title" className={h2}>Your Health Journey Starts With a Conversation.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed">
            Let us help you find an approach to nutrition that works for your needs, lifestyle and goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="rounded-full bg-white px-7 py-3 font-semibold text-[#14421A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Book an Appointment
            </Link>
            <Link href="/contact" className="rounded-full border border-white px-7 py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}