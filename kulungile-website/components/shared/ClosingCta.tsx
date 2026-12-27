import Link from "next/link";
import Reveal from "@/components/about/Reveal";

type Cta = { label: string; href: string };

/** Forest-green closing section with a light primary and an outlined secondary button. */
export default function ClosingCta({
  id,
  heading,
  text,
  primary,
  secondary,
}: {
  id: string;
  heading: string;
  text: string;
  primary: Cta;
  secondary: Cta;
}) {
  return (
    <section
      aria-labelledby={id}
      className="bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] py-16 text-white sm:py-24 lg:py-28"
    >
      <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <h2 id={id} className="font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {heading}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href={primary.href}
            className="inline-flex items-center justify-center rounded-full bg-paper px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-mist focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            {primary.label}
          </Link>
          <Link
            href={secondary.href}
            className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3.5 text-base font-medium text-white outline-none motion-safe:transition-colors motion-safe:duration-300 hover:border-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            {secondary.label}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}