import Link from "next/link";

export default function EventsCta() {
  return (
    <section className="bg-[#14421A] px-6 py-20 text-center text-white md:py-28">
      <h2 className="font-[family-name:var(--font-source-serif-4,serif)] text-3xl font-medium sm:text-4xl">Let’s Make a Difference Together.</h2>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed">We welcome opportunities to connect with healthcare facilities, organisations and communities interested in nutrition education and health awareness initiatives.</p>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed">If you would like to enquire about community nutrition activities, workplace awareness initiatives or possible collaborations, we would love to hear from you.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/contact" className="rounded-full bg-white px-7 py-3 font-semibold text-[#14421A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Contact Us</Link>
        <Link href="/services" className="rounded-full border border-white px-7 py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Our Services</Link>
      </div>
    </section>
  );
}