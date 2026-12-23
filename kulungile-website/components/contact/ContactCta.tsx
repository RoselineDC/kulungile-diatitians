import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import { ROUTES } from "./contactConfig";

/** Homepage section. Invites visitors to the Contact page. No details, no form, no booking button. */
export default function ContactCta({ href = ROUTES.contact }: { href?: string }) {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="bg-paper py-16 sm:py-24 lg:py-28"
    >
      <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <h2
          id="contact-cta-heading"
          className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
        >
          Have a Question? We&rsquo;re Here to Help.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
          Whether you would like to learn more about our nutrition services or
          need help finding the right next step, we&rsquo;re here to assist you.
        </p>
        <Link
          href={href}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Contact Us
        </Link>
      </Reveal>
    </section>
  );
}