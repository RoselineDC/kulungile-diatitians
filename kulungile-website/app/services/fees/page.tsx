import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CreditCard, Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Fees, Medical Aid & Group Programmes | Kulungile Dietitians",
  description:
    "Explore nutrition consultation fees, medical aid information and tailored nutrition programmes for businesses, organisations and sports teams at Kulungile Dietitians.",
};

// Add approved photos to public/service and set their paths. Empty shows a plain panel.
const images = {
  hero: "/service/vegetables.jpg",
  individual: "",
  medicalAid: "",
  corporate: "",
  group: "",
};

const serif = "font-[family-name:var(--font-source-serif-4,serif)] font-medium";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F7A2F]";
const wrap = "mx-auto max-w-[1200px] px-6 sm:px-8";
const h2 = `${serif} text-3xl leading-tight sm:text-4xl`;
const sub = `${serif} mt-3 text-xl text-[#3F7A2F]`;
const primary = `inline-block rounded-full bg-[#14421A] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#3F7A2F] ${focus}`;

const pathways = [
  ["Individual consultations", "#individual-fees"],
  ["Medical aid", "#medical-aid"],
  ["Businesses, groups and teams", "#corporate-programmes"],
];

const individualSteps = [
  ["Choose Your Consultation", "Decide whether you prefer a mobile in-person consultation or an online consultation."],
  ["Submit Your Booking Request", "Provide your contact information and preferred consultation arrangements. For in-person consultations, provide your preferred location and suburb."],
  ["Receive Your Fees and Confirmation", "The practice reviews your request, communicates the applicable consultation fee and confirms the appointment and location arrangements."],
  ["Attend Your Consultation", "Meet the dietitian at the agreed location or attend your online consultation."],
];

const groupSteps = [
  ["Tell Us About Your Requirements", "Share whether you represent a business, organisation, sports team or other group."],
  ["Discuss Your Objectives", "Provide information about your group size, objectives and the type of nutrition support you are interested in."],
  ["Receive a Proposed Arrangement", "The practice can discuss suitable programme arrangements and applicable pricing based on your requirements."],
  ["Confirm Your Programme", "Once the details have been agreed upon, the arrangements can be confirmed."],
];

function Photo({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#dfe8da]">
      {src && <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
    </div>
  );
}

function Split({ id, image, alt, flip, tint, children }: { id: string; image: string; alt: string; flip?: boolean; tint?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-28 ${tint ?? ""}`}>
      <div className={`${wrap} grid items-center gap-10 py-20 md:grid-cols-2 md:gap-20`}>
        <div className={flip ? "md:order-2" : ""}>
          <Photo src={image} alt={alt} />
        </div>
        <div className="space-y-4 leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[#3F7A2F]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Path({ title, steps, href, cta }: { title: string; steps: string[][]; href: string; cta: string }) {
  return (
    <div className="flex flex-col">
      <h3 className={`${serif} mb-6 text-2xl`}>{title}</h3>
      <ol className="mb-8">
        {steps.map(([name, text], i) => (
          <li key={name} className="flex gap-5 border-t border-[#14421A]/20 py-6">
            <span className={`${serif} text-2xl text-[#3F7A2F]`}>0{i + 1}</span>
            <div>
              <h4 className="font-semibold">{name}</h4>
              <p className="mt-2 leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href={href} className={`${primary} mt-auto self-start`}>{cta}</Link>
    </div>
  );
}

export default function FeesPage() {
  return (
    <main className="bg-[#fbfbfb] text-[#14421A]">
      <style>{`@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`}</style>

      <header className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-28`}>
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-[#3F7A2F]">FEES &amp; PROGRAMMES</p>
          <h1 className={`${serif} text-4xl leading-tight sm:text-5xl`}>Nutrition Care That Works for You, Your Team and Your Organisation.</h1>
          <p className="mt-6 leading-relaxed">
            Whether you are considering an individual nutrition consultation, exploring your medical aid options or looking for nutrition support for a group or organisation, Kulungile – It Is Well Dietitians is here to help.
          </p>
          <p className="mt-4 leading-relaxed">
            We aim to make the process clear and straightforward, with consultation fees and programme arrangements discussed according to your individual or organisational needs.
          </p>
          <nav aria-label="Choose your pathway" className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {pathways.map(([label, href]) => (
              <a key={href} href={href} className={`font-semibold underline decoration-[#3F7A2F] underline-offset-8 ${focus}`}>{label}</a>
            ))}
          </nav>
        </div>
        <Photo src={images.hero} alt="Colourful fresh fruit and vegetables" priority />
      </header>

      <Split id="individual-fees" image={images.individual} alt="A nutrition consultation" tint="bg-[#f7f3ea]">
        <h2 id="individual-fees-title" className={h2}>Understanding Your Consultation Fees</h2>
        <p className={sub}>Personalised Nutrition Consultations</p>
        <p>Every individual’s nutritional needs are different. For this reason, consultation arrangements are discussed with you during the booking process.</p>
        <p>When you submit an appointment request, the practice will provide the applicable consultation fee and relevant information before confirming your appointment. A booking request does not automatically confirm an appointment.</p>
        <p>Individual consultations are available as mobile in-person or online consultations.</p>
        <p>For mobile consultations, the dietitian travels to meet clients at a mutually agreed location after the appointment and location have been reviewed and confirmed.</p>
        <p>Online consultations are also available for clients who prefer remote nutrition guidance.</p>
        <p className="border-l-2 border-[#3F7A2F] pl-4 text-sm">
          Mobile consultations are by appointment across Pretoria and Johannesburg, with each location confirmed individually and no additional travel fees within confirmed arrangements.{" "}
          <Link href="/areas" className={`underline ${focus}`}>Areas we serve</Link>
        </p>
        <Link href="/booking" className={primary}>Book an Appointment</Link>
      </Split>

      <Split id="medical-aid" image={images.medicalAid} alt="Healthcare paperwork on a desk" flip>
        <h2 id="medical-aid-title" className={h2}>Medical Aid Accepted</h2>
        <p className={sub}>Making Nutrition Care More Accessible.</p>
        <p>Kulungile – It Is Well Dietitians accepts medical aid. Depending on your medical aid scheme and plan, you may be able to use your available benefits towards your nutrition consultations.</p>
        <p>Please contact your medical aid provider before your appointment to understand your available benefits and any requirements. Ask:</p>
        <List items={[
          "Are dietitian consultations covered?",
          "Do I have available benefits?",
          "Are there any benefit limits?",
          "Is pre-authorisation required?",
          "Is payment made directly or through reimbursement?",
        ]} />
        <p className="border-l-2 border-[#3F7A2F] pl-4 text-sm">Medical aid benefits and coverage vary depending on your scheme and plan. Acceptance of medical aid does not guarantee that every consultation will be covered.</p>
      </Split>

      <section id="payment-methods" aria-labelledby="payment-methods-title" className="scroll-mt-28 border-y border-[#14421A]/15">
        <div className={`${wrap} flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between`}>
          <div>
            <h2 id="payment-methods-title" className={`${serif} text-2xl`}>Convenient Payment Options</h2>
            <p className="mt-2">Kulungile accepts the following payment methods:</p>
          </div>
          <ul className="flex flex-wrap gap-10 font-semibold">
            <li className="flex items-center gap-3"><Landmark aria-hidden="true" />EFT (Electronic Funds Transfer)</li>
            <li className="flex items-center gap-3"><CreditCard aria-hidden="true" />Card payments</li>
          </ul>
        </div>
      </section>

      <Split id="corporate-programmes" image={images.corporate} alt="A workplace nutrition talk" tint="bg-[#eef4ea]">
        <h2 id="corporate-programmes-title" className={h2}>Nutrition Solutions for Businesses &amp; Organisations</h2>
        <p className={sub}>Creating Healthier Workplaces Through Nutrition.</p>
        <p>Healthy employees contribute to healthier workplaces. Kulungile offers nutrition-related programmes and educational initiatives for organisations looking to encourage healthier eating habits and improve nutrition awareness among their teams and communities.</p>
        <h3 className="font-semibold">Areas of support</h3>
        <List items={[
          "Workplace nutrition education.",
          "Employee wellness programmes.",
          "Corporate nutrition talks.",
          "Group nutrition workshops.",
          "Nutrition awareness initiatives.",
          "Tailored nutrition programmes for organisations.",
        ]} />
        <h3 className="font-semibold">Programme arrangements</h3>
        <p>Corporate arrangements can be discussed according to your organisation’s requirements, number of participants and type of programme needed. Suitable arrangements and pricing can be discussed once the practice understands your requirements.</p>
        <Link href="/contact?enquiry=corporate" className={primary}>Enquire About Corporate Programmes</Link>
      </Split>

      <Split id="group-programmes" image={images.group} alt="A sports team learning about nutrition" flip>
        <h2 id="group-programmes-title" className={h2}>Better Nutrition, Stronger Teams.</h2>
        <p className={sub}>Nutrition Support for Groups, Athletes and Sports Teams.</p>
        <p>Whether you are part of a sports team, training group or organisation looking to improve your collective nutrition habits, Kulungile can discuss group nutrition arrangements suited to your needs.</p>
        <h3 className="font-semibold">Areas of support</h3>
        <List items={[
          "Group nutrition education.",
          "Sports nutrition guidance.",
          "Team nutrition workshops.",
          "Nutrition guidance for athletes.",
          "Group consultation arrangements.",
          "Nutrition awareness and healthy eating sessions.",
        ]} />
        <h3 className="font-semibold">Group arrangements</h3>
        <p>Group and sports team arrangements are discussed according to the group’s size, objectives and type of nutrition support required. Get in touch so the practice can understand your needs and discuss suitable arrangements.</p>
        <Link href="/contact?enquiry=group" className={primary}>Discuss a Group Programme</Link>
      </Split>

      <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-28 bg-[#f7f3ea]">
        <div className={`${wrap} py-20 md:py-28`}>
          <h2 id="how-it-works-title" className={h2}>Getting Started Is Simple.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">Whether you are booking an individual consultation or enquiring about a group programme, we will guide you through the next steps.</p>
          <div className="mt-12 grid gap-16 md:grid-cols-2">
            <Path title="Individual Consultations" steps={individualSteps} href="/booking" cta="Book an Appointment" />
            <Path title="Businesses and Groups" steps={groupSteps} href="/contact" cta="Make an Enquiry" />
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="bg-[#14421A] text-white">
        <div className={`${wrap} py-20 text-center md:py-28`}>
          <h2 id="cta-title" className={h2}>Let’s Find the Right Nutrition Arrangement for You.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed">Whether you are seeking individual nutrition support or exploring a programme for your organisation or team, we would love to hear from you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="rounded-full bg-white px-7 py-3 font-semibold text-[#14421A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Book an Appointment</Link>
            <Link href="/contact" className="rounded-full border border-white px-7 py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}