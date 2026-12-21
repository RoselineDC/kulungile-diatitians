import Reveal from "./Reveal";
import { CERTIFICATIONS } from "./aboutContent";

export default function AboutCredentials() {
  return (
    <section
      aria-labelledby="about-credentials-heading"
      className="bg-mist py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            Credentials
          </p>
          <h2
            id="about-credentials-heading"
            className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
          >
            Education &amp; Professional Development
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-forest/60">
              Education
            </h3>
            <div className="mt-4 border-t border-forest/20 pt-6">
              <p className="font-serif text-3xl font-semibold text-forest sm:text-4xl">
                BSc Dietetics
              </p>
              <p className="mt-3 text-base text-forest/80 sm:text-lg">
                Sefako Makgatho Health Sciences University
              </p>
              <p className="mt-1 font-serif text-xl text-leaf">2025</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-forest/60">
              Certifications
            </h3>
            <ul className="mt-4 border-t border-forest/20">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.name}
                  className="flex items-baseline justify-between gap-6 border-b border-forest/15 py-5"
                >
                  <span className="text-base text-forest sm:text-lg">
                    {cert.name}
                  </span>
                  <span className="shrink-0 font-serif text-lg text-leaf">
                    {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}