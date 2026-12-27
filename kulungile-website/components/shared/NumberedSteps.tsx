export type Step = { title: string; description: string };

const GRADIENT = "bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b]";

/**
 * Numbered timeline. `row`: four across on desktop, vertical on mobile.
 * `stack`: always vertical (for use inside half-width columns).
 */
export default function NumberedSteps({
  steps,
  layout = "row",
}: {
  steps: Step[];
  layout?: "row" | "stack";
}) {
  const row = layout === "row";
  return (
    <ol className={`grid gap-y-9 ${row ? "lg:grid-cols-4 lg:gap-x-8 lg:gap-y-0" : ""}`}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className={`relative flex gap-5 ${row ? "lg:flex-col lg:gap-5" : ""}`}>
            {!last ? (
              <span
                aria-hidden="true"
                className={`absolute left-[21px] top-11 -bottom-9 w-px bg-forest/20 ${
                  row ? "lg:bottom-auto lg:left-12 lg:top-[21px] lg:-right-8 lg:h-px lg:w-auto" : ""
                }`}
              />
            ) : null}
            <span
              aria-hidden="true"
              className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${GRADIENT} font-serif text-base text-white`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h3 className="font-serif text-lg font-semibold leading-snug text-forest sm:text-xl">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-forest/75 sm:text-base">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}