import Link from "next/link";
import Reveal from "./Reveal";
import { BOOKING_HREF } from "./aboutContent";

export default function AboutCta({ bookingHref = BOOKING_HREF }: { bookingHref?: string }) {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-paper py-16 sm:py-24 lg:py-28"
    >
      <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <h2
          id="about-cta-heading"
          className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
        >
          Your Journey Towards Better Nutrition Starts Here.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
          Whether you are looking for personalised nutrition guidance or
          support in managing your nutritional needs, Kulungile is here to help
          you take informed steps towards better health.
        </p>
        <Link
          href={bookingHref}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Book a Consultation
        </Link>
      </Reveal>
    </section>
  );
}