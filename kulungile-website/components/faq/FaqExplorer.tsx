"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { ROUTES } from "@/components/contact/contactConfig";
import FaqAccordionItem from "./FaqAccordionItem";
import FaqAnswerBody, { answerToText } from "./FaqAnswer";
import type { FaqCategory } from "./faqContent";

export default function FaqExplorer({ categories }: { categories: FaqCategory[] }) {
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  // Precompute lowercase search text (question + answer) once.
  const indexed = useMemo(
    () =>
      categories.map((c) => ({
        ...c,
        items: c.items.map((i) => ({
          ...i,
          haystack: `${i.question} ${answerToText(i.answer)}`.toLowerCase(),
        })),
      })),
    [categories]
  );

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return indexed;
    return indexed
      .map((c) => ({ ...c, items: c.items.filter((i) => terms.every((t) => i.haystack.includes(t))) }))
      .filter((c) => c.items.length > 0);
  }, [indexed, query]);

  const total = results.reduce((n, c) => n + c.items.length, 0);
  const searching = query.trim().length > 0;

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section aria-label="Questions and answers" className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Search */}
        <div role="search" className="mx-auto max-w-2xl">
          <label htmlFor="faq-search" className="sr-only">Search frequently asked questions</label>
          <div className="relative">
            <FaSearch aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50" />
            <input
              id="faq-search"
              type="text"
              inputMode="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a question..."
              className="w-full rounded-full border border-forest/25 bg-white py-3.5 pl-12 pr-12 text-base text-forest placeholder:text-forest/45 outline-none motion-safe:transition-colors focus:border-leaf focus:ring-2 focus:ring-leaf/30"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-forest/60 outline-none hover:bg-mist hover:text-forest focus-visible:ring-2 focus-visible:ring-leaf"
              >
                <FaTimes aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          <p role="status" aria-live="polite" className={searching ? "mt-3 text-center text-sm text-forest/65" : "sr-only"}>
            {searching ? `${total} ${total === 1 ? "question" : "questions"} found` : ""}
          </p>
        </div>

        {total === 0 ? (
          <div className="mx-auto mt-12 max-w-xl text-center">
            <h2 className="font-serif text-2xl font-semibold text-forest">We couldn&rsquo;t find a match for &ldquo;{query.trim()}&rdquo;</h2>
            <p className="mt-3 text-forest/75">
              Try different keywords, or clear your search to browse every question. If you can&rsquo;t find what you need, we&rsquo;re happy to help.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-full border border-forest/30 px-6 py-3 font-medium text-forest outline-none hover:bg-mist focus-visible:ring-2 focus-visible:ring-leaf"
              >
                Clear search
              </button>
              <Link
                href={ROUTES.contact}
                className="rounded-full bg-forest px-6 py-3 font-medium text-white outline-none hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[17rem_1fr] lg:gap-16">
            {/* Category navigation: scrolling pills on small screens, sticky list on desktop */}
            <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
              <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:p-0">
                <ul className="flex w-max gap-2 lg:w-auto lg:flex-col lg:gap-0 lg:border-l lg:border-forest/15">
                  {results.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="block whitespace-nowrap rounded-full border border-forest/20 px-4 py-2 text-sm text-forest outline-none motion-safe:transition-colors hover:bg-mist focus-visible:ring-2 focus-visible:ring-leaf lg:-ml-px lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:py-3 lg:hover:border-leaf lg:hover:bg-transparent"
                      >
                        {c.title}
                        {searching ? <span className="text-forest/55"> ({c.items.length})</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="min-w-0 space-y-14">
              {results.map((c) => (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                  <h2 id={`${c.id}-title`} className="font-serif text-2xl font-semibold leading-tight text-forest sm:text-3xl">
                    {c.title}
                  </h2>
                  <div className="mt-4 border-t border-forest/15">
                    {c.items.map((item) => (
                      <FaqAccordionItem
                        key={item.id}
                        id={`faq-${item.id}`}
                        question={item.question}
                        open={openIds.has(item.id)}
                        onToggle={() => toggle(item.id)}
                      >
                        <FaqAnswerBody answer={item.answer} />
                      </FaqAccordionItem>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}