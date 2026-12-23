import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import { ROUTES } from "@/components/contact/contactConfig";
import FaqExplorer from "@/components/faq/FaqExplorer";
import { FAQ_CATEGORIES } from "@/components/faq/faqContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Kulungile Dietitians",
  description:
    "Find answers to common questions about Kulungile Dietitians' services, consultations, bookings, medical aid and payments.",
};

export default function FaqPage() {
  return (
    <main>
      <section aria-labelledby="faq-heading" className="bg-mist py-14 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">We&rsquo;re Here to Help</p>
          <h1 id="faq-heading" className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-6 text-base leading-relaxed text-forest/80 sm:text-lg">
            Find answers to common questions about our services, consultations,
            bookings and payments. We&rsquo;ve gathered helpful information to
            make your experience with Kulungile Dietitians easier.
          </p>
        </Reveal>
      </section>

      <FaqExplorer categories={FAQ_CATEGORIES} />

      <section aria-labelledby="faq-cta-heading" className="bg-mist py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <h2 id="faq-cta-heading" className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
            Still Have Questions?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
            We&rsquo;re happy to help you find the answers you need. Get in
            touch with our team and we&rsquo;ll be glad to assist.
          </p>
          <Link
            href={ROUTES.contact}
            className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-mist"
          >
            Contact Us
          </Link>
          <p className="mt-6 text-sm text-forest/75 sm:text-base">
            <Link
              href={ROUTES.booking}
              className="rounded-sm font-medium text-forest underline decoration-leaf underline-offset-4 outline-none hover:text-leaf focus-visible:ring-2 focus-visible:ring-leaf"
            >
              Ready to get started? Book an appointment.
            </Link>
          </p>
        </Reveal>
      </section>
    </main>
  );
}