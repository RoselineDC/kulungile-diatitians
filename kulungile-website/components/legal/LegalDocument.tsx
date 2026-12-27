
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/* ----------------------------- Types ----------------------------------- */

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Highlighted box for anything the practice must confirm before publishing. */
  | { type: "notice"; title: string; text?: string; items?: string[] }
  | { type: "button"; label: string; href: string };

export type LegalSection = {
  id: string;
  title: string;
  navLabel?: string;
  blocks: LegalBlock[];
};

type Props = {
  label: string;
  title: string;
  intro: string;
  /** Publication date. `null` shows a clearly marked placeholder. */
  lastUpdated: string | null;
  /** Shown above the document while the text awaits confirmation / legal review. */
  draftNotice?: string;
  sections: LegalSection[];
};

/* ---------------------------- Inline text ------------------------------- */
/*  [label](/href)  -> internal link
    {{text}}        -> highlighted "to be confirmed" placeholder             */

const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\{\{([^}]+)\}\}/g;

function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(INLINE)) {
    const start = m.index ?? 0;

    if (start > last) out.push(text.slice(last, start));

    if (m[3]) {
      out.push(
        <mark
          key={start}
          className="rounded bg-amber-100 px-1.5 py-0.5 text-[0.95em] font-medium text-amber-950"
        >
          {m[3]}
        </mark>
      );
    } else {
      out.push(
        <Link
          key={start}
          href={m[2]}
          className="rounded-sm font-medium text-forest underline decoration-leaf underline-offset-4 outline-none hover:text-leaf focus-visible:ring-2 focus-visible:ring-leaf"
        >
          {m[1]}
        </Link>
      );
    }

    last = start + m[0].length;
  }

  if (last < text.length) out.push(text.slice(last));

  return (
    <>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );

    case "h3":
      return (
        <h3 className="pt-2 font-serif text-lg font-semibold text-forest sm:text-xl">
          {block.text}
        </h3>
      );

    case "ul":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf"
              />
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="space-y-2">
          {block.items.map((item, i) => (
            <li key={item} className="relative pl-8">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 font-serif font-semibold text-leaf"
              >
                {i + 1}.
              </span>
              <Inline text={item} />
            </li>
          ))}
        </ol>
      );

    case "notice":
      return (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <p className="font-medium">{block.title}</p>

          {block.text ? (
            <p className="mt-2 text-[15px]">
              <Inline text={block.text} />
            </p>
          ) : null}

          {block.items ? (
            <ul className="mt-3 space-y-2 text-[15px]">
              {block.items.map((item) => (
                <li key={item} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-amber-700"
                  />
                  <Inline text={item} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      );

    case "button":
      return (
        <p>
          <Link
            href={block.href}
            className="inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            {block.label}
          </Link>
        </p>
      );
  }
}

/* ------------------------------ Layout ---------------------------------- */

function TocList({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="space-y-0.5">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="flex gap-3 rounded-md px-2 py-1.5 text-[15px] text-forest/80 outline-none motion-safe:transition-colors hover:bg-mist hover:text-forest focus-visible:ring-2 focus-visible:ring-leaf"
          >
            <span
              aria-hidden="true"
              className="w-6 shrink-0 font-serif text-leaf"
            >
              {i + 1}.
            </span>

            {s.navLabel ?? s.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function LegalDocument({
  label,
  title,
  intro,
  lastUpdated,
  draftNotice,
  sections,
}: Props) {
  return (
    <main className="bg-paper">
      <header className="border-b border-forest/10 bg-mist py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">
            {label}
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl">
            {title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-forest/80 sm:text-lg">
            {intro}
          </p>

          <p className="mt-5 text-sm text-forest/70">
            <span className="font-medium text-forest">Last updated:</span>{" "}
            {lastUpdated ?? (
              <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-950">
                Date to be confirmed by the practice
              </mark>
            )}
          </p>

          {draftNotice ? (
            <p
              role="note"
              className="mt-6 max-w-3xl rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
            >
              <strong>Draft for review:</strong> {draftNotice}
            </p>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[16rem_1fr] lg:gap-16">
        {/* Table of contents: collapsible on small screens, sticky on desktop */}
        <nav
          aria-label="Table of contents"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <details className="rounded-xl border border-forest/15 lg:hidden">
            <summary className="cursor-pointer rounded-xl px-4 py-3 font-medium text-forest outline-none focus-visible:ring-2 focus-visible:ring-leaf">
              Contents
            </summary>

            <div className="border-t border-forest/10 p-2">
              <TocList sections={sections} />
            </div>
          </details>

          <div className="hidden lg:block">
            <p className="mb-3 px-2 text-sm font-medium uppercase tracking-[0.18em] text-forest/60">
              Contents
            </p>

            <TocList sections={sections} />
          </div>
        </nav>

        <article className="min-w-0 max-w-3xl">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="scroll-mt-28 border-t border-forest/10 py-9 first:border-t-0 first:pt-0"
            >
              <h2
                id={`${s.id}-title`}
                className="font-serif text-2xl font-semibold leading-snug text-forest sm:text-3xl"
              >
                <span aria-hidden="true" className="mr-2 text-leaf">
                  {i + 1}.
                </span>
                {s.title}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-[1.75] text-forest/85">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
