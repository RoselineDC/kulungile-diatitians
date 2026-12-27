import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import ContactDetails, { directionsHref } from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT, CONTACT_IMAGE, ROUTES } from "@/components/contact/contactConfig";

export const metadata: Metadata = {
  title: "Contact Us | Kulungile – It Is Well Dietitians",
  description:
    "Get in touch with Kulungile – It Is Well Dietitians. Ask a question about our nutrition services or send us an enquiry.",
};

const ENQUIRY_PRESETS: Record<string, string> = {
  corporate: "Corporate Enquiry",
  sports: "Sports Nutrition",
};

type SearchParams = { enquiry?: string };

/**
 * Reads the URL inside its own async component so the rest of the page can be
 * prerendered. The Suspense fallback is the same form without a preset.
 */
async function PresetContactForm({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { enquiry } = await searchParams;
  const initialEnquiryType = enquiry ? ENQUIRY_PRESETS[enquiry] : undefined;
  return <ContactForm initialEnquiryType={initialEnquiryType} />;
}

export default function ContactPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <main>
      {/* Intro */}
      <section aria-labelledby="contact-heading" className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">Contact Us</p>
            <h1 id="contact-heading" className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
              Let&rsquo;s Start a Conversation.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/80 sm:text-lg">
              Whether you have questions about our nutrition services, need
              assistance or would like to learn more about how we can support
              your health journey, we&rsquo;d love to hear from you.
            </p>
          </Reveal>
          <Reveal delay={100} className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl bg-paper lg:max-w-none">
            <Image
              src={CONTACT_IMAGE.src}
              alt={CONTACT_IMAGE.alt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Details + form */}
      <section aria-label="Contact details and enquiry form" className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">Contact information</h2>
            <div className="mt-6"><ContactDetails /></div>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">Send us an enquiry</h2>
            <p className="mt-2 mb-6 text-forest/75">
              For questions about our services. Ready to schedule a consultation? Use the{" "}
              <Link href={ROUTES.booking} className="font-medium text-forest underline underline-offset-4 hover:text-leaf">booking page</Link>.
            </p>
            <Suspense fallback={<ContactForm />}>
              <PresetContactForm searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Location: only when a confirmed address exists */}
      {CONTACT.address ? (
        <section id="location" aria-labelledby="location-heading" className="bg-mist py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 id="location-heading" className="font-serif text-3xl font-semibold text-forest sm:text-4xl">Find us</h2>
            <address className="mt-3 not-italic text-forest/80 sm:text-lg">{CONTACT.address}</address>
            {CONTACT.mapEmbedUrl ? (
              <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-3xl bg-paper sm:aspect-[16/7]">
                <iframe
                  title="Map showing the practice location"
                  src={CONTACT.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            ) : null}
            {directionsHref ? (
              <a href={directionsHref} target="_blank" rel="noopener noreferrer"
                 className="mt-6 inline-flex rounded-full bg-forest px-7 py-3 font-medium text-white outline-none motion-safe:transition-colors hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2">
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </section>
      ) : null}
    </main>
  );
}