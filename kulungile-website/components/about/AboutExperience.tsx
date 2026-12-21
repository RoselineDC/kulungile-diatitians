import Reveal from "./Reveal";
import { BRAND_GRADIENT, EXPERIENCE } from "./aboutContent";

export default function AboutExperience() {
  return (
    <section
      aria-labelledby="about-experience-heading"
      className="bg-mist py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
                Experience
              </p>
              <h2
                id="about-experience-heading"
                className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl"
              >
                A Journey of Professional Experience
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
                Hands-on experience across community health, hospital and
                school settings in Pretoria.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="space-y-14 lg:col-span-8">
          {EXPERIENCE.map((item, index) => (
            <li key={item.organisation} className="relative pl-8 sm:pl-10">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-2 h-3.5 w-3.5 rounded-full ${BRAND_GRADIENT} ring-4 ring-mist`}
              />
              <span
                aria-hidden="true"
                className={[
                  "absolute left-[6px] w-px bg-forest/20",
                  "top-6",
                  index === EXPERIENCE.length - 1 ? "h-12" : "-bottom-14",
                ].join(" ")}
              />

              <Reveal>
                <p className="text-sm font-medium uppercase tracking-wider text-leaf">
                  {item.role}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold leading-snug text-forest sm:text-3xl">
                  {item.organisation}
                </h3>
                <p className="mt-1 text-sm text-forest/60">{item.context}</p>
                <p className="mt-4 text-base leading-relaxed text-forest/80">
                  {item.intro}
                </p>

                <ul
                  className={[
                    "mt-5 gap-x-8 gap-y-2.5 text-[15px] leading-relaxed text-forest/80",
                    item.highlights.length > 5 ? "sm:columns-2" : "",
                  ].join(" ")}
                >
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="relative mb-2.5 break-inside-avoid pl-5"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}