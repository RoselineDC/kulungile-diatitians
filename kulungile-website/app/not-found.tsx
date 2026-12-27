import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { BRAND, LOGO } from "@/components/footer/footerConfig";
import { ROUTES } from "@/components/contact/contactConfig";

export const metadata: Metadata = {
  title: "Something Good Is Growing! | Kulungile Dietitians",
  robots: { index: false, follow: true },
};

/** A quiet sprout that reinforces the message without competing with it. */
function Sprout({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M24 44V22" stroke="#14421A" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 28c0-8-6-13-14-13 0 8 6 13 14 13z" fill="#3F7A2F" fillOpacity="0.9" />
      <path d="M24 23c0-7 5-12 13-12 0 7-5 12-13 12z" fill="#B9CDB2" />
    </svg>
  );
}

/** Large, faint leaf cluster for the page corners. */
function Leaves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden="true" className={className}>
      <path d="M20 210C60 150 100 110 190 20" stroke="#14421A" strokeWidth="2" strokeLinecap="round" />
      <path d="M62 160c-22-4-38-20-42-44 24 2 40 18 42 44z" fill="currentColor" />
      <path d="M92 124c18-18 40-24 66-20-8 24-30 36-66 20z" fill="currentColor" />
      <path d="M118 92c-20-2-36-14-42-36 22 0 38 12 42 36z" fill="currentColor" />
      <path d="M148 64c14-14 32-20 52-16-6 18-24 28-52 16z" fill="currentColor" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-paper px-5 py-16 sm:px-8 sm:py-24">
      <Leaves className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 text-[#B9CDB2] opacity-30 sm:h-80 sm:w-80" />
      <Leaves className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rotate-180 text-[#B9CDB2] opacity-30 sm:h-80 sm:w-80" />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
        <Link
          href="/"
          aria-label="Kulungile – It Is Well Dietitians, home"
          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
        >
          <Image src={LOGO.src} alt={LOGO.alt} width={112} height={112} priority className="h-24 w-24 object-contain sm:h-28 sm:w-28" />
        </Link>
        <p className="mt-4 font-serif text-base italic text-leaf sm:text-lg">{BRAND.tagline}</p>

        <Sprout className="mt-12 h-12 w-12 sm:mt-16" />

        <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
          Something Good Is Growing!
        </h1>
        <p className="mt-4 font-serif text-xl text-leaf sm:text-2xl">
          A little more goodness is on its way.
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75 sm:text-lg">
          While we prepare something special, you&rsquo;re welcome to discover
          more of what Kulungile has to offer or get in touch with us.
        </p>

        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            href="/"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Explore Our Website
            <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={ROUTES.contact}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-mist focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}