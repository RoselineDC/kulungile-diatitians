import Reveal from "./Reveal";
import { PRINCIPLES } from "./aboutContent";

export default function AboutPhilosophy() {
  return (
    <section
      aria-labelledby="about-philosophy-heading"
      className="bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b] py-16 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/70">
            Our Philosophy
          </p>
          <h2
            id="about-philosophy-heading"
            className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            Our Approach to Nutrition &amp; Wellness
          </h2>
        </Reveal>

        <ol className="mx-auto mt-12 grid max-w-5xl gap-x-16 sm:mt-16 sm:grid-cols-2">
          {PRINCIPLES.map((text, i) => (
            <li
              key={text}
              className="flex gap-5 border-t border-white/20 py-6"
            >
              <span
                aria-hidden="true"
                className="font-serif text-2xl text-white/55"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                {text}
              </p>
            </li>
          ))}
        </ol>

        <Reveal className="mt-14 text-center sm:mt-20">
          <p className="font-serif text-3xl font-semibold italic tracking-tight sm:text-5xl">
            Nutrition. Wellness. Hope.
          </p>
        </Reveal>
      </div>
    </section>
  );
}