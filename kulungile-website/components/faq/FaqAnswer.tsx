import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { FaqAnswer } from "./faqContent";

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Plain text of an answer (links reduced to their labels). Used for search. */
export const answerToText = (answer: FaqAnswer): string =>
  answer
    .map((b) => (Array.isArray(b) ? b.join(" ") : b))
    .join(" ")
    .replace(LINK_RE, "$1");

function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const start = m.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    nodes.push(
      <Link
        key={start}
        href={m[2]}
        className="rounded-sm font-medium text-forest underline decoration-leaf underline-offset-4 outline-none hover:text-leaf focus-visible:ring-2 focus-visible:ring-leaf"
      >
        {m[1]}
      </Link>
    );
    last = start + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return (
    <>
      {nodes.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}

export default function FaqAnswerBody({ answer }: { answer: FaqAnswer }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-forest/80 sm:text-base">
      {answer.map((block, i) =>
        Array.isArray(block) ? (
          <ul key={i} className="space-y-1.5">
            {block.map((li) => (
              <li key={li} className="relative pl-5">
                <span aria-hidden="true" className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-leaf" />
                {li}
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline text={block} />
          </p>
        )
      )}
    </div>
  );
}