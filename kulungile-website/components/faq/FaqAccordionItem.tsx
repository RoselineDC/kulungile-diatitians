"use client";

import type { ReactNode } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

type Props = {
  id: string;
  question: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
};

/** One accessible accordion row. Controlled by the parent. */
export default function FaqAccordionItem({ id, question, open, onToggle, children }: Props) {
  return (
    <div className="border-b border-forest/15">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-4 rounded-sm py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <span className="font-serif text-lg font-semibold leading-snug text-forest sm:text-xl">
            {question}
          </span>
          <span
            aria-hidden="true"
            className={[
              "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs motion-safe:transition-colors",
              open ? "border-forest bg-forest text-white" : "border-forest/30 text-forest",
            ].join(" ")}
          >
            {open ? <FaMinus /> : <FaPlus />}
          </span>
        </button>
      </h3>

      {/* grid-rows trick: smooth height animation without measuring. `invisible` keeps collapsed links out of the tab order. */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={[
          "grid motion-safe:transition-[grid-template-rows,visibility] motion-safe:duration-300",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pr-10">{children}</div>
        </div>
      </div>
    </div>
  );
}