import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import logo from "../public/logo.jpg";

export const metadata: Metadata = {
  title: "Something Good Is Growing! | Kulungile Dietitians",
};

// Type the exact approved motto between the quotes. It stays hidden while empty.
const motto: string = "";

const button =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full border-[1.5px] border-[#14421A] px-8 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3F7A2F] motion-reduce:transition-none sm:w-auto";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#fbfbfb] px-6 py-16 text-center text-[#14421A] sm:py-24">
      <Image
        src={logo}
        alt="Kulungile – It Is Well Dietitians"
        priority
        sizes="160px"
        className="h-auto w-32 sm:w-40"
      />
      {motto && <p className="mt-4 text-[#3F7A2F]">{motto}</p>}

      <h1 className="mt-12 max-w-3xl font-[family-name:var(--font-source-serif-4,serif)] text-4xl font-medium leading-tight sm:text-6xl">
        Something Good Is Growing!
      </h1>

      <svg aria-hidden="true" viewBox="0 0 64 32" className="mt-5 h-8 w-16 fill-[#3F7A2F]">
        <path d="M31 31C31 17 22 9 8 9c0 12 9 19 23 22Z" />
        <path d="M33 31c0-18 9-28 24-30 0 18-9 27-24 30Z" />
      </svg>

      <p className="mt-5 font-[family-name:var(--font-source-serif-4,serif)] text-xl text-[#3F7A2F] sm:text-2xl">
        A little more goodness is on its way.
      </p>
      <p className="mt-5 max-w-xl leading-relaxed text-[#4a5a4c]">
        While we prepare something special, you’re welcome to discover more of
        what Kulungile has to offer or get in touch with us.
      </p>

      <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:flex-row">
        <Link href="/" className={`${button} bg-[#14421A] text-white hover:bg-[#3F7A2F]`}>
          Explore Our Website
        </Link>
        <Link href="/contact" className={`${button} hover:bg-[#eef4ea]`}>
          Contact Us
        </Link>
      </div>
    </main>
  );
}