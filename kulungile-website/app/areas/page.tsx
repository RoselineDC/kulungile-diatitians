import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaHandshake, FaUserCheck, FaRoute } from "react-icons/fa";
import Reveal from "@/components/about/Reveal";
import { ROUTES } from "@/components/contact/contactConfig";
import MobileProcess from "@/components/areas/MobileProcess";
import { AREAS_IMAGES, BENEFITS, CITIES } from "@/components/areas/areasContent";

export const metadata: Metadata = {
    title: "Areas We Serve | Kulungile Dietitians",
    description:
        "Discover Kulungile Dietitians' mobile nutrition consultation services across Pretoria and Johannesburg. Book a consultation at a convenient, mutually agreed location.",
};

const GRADIENT = "bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b]";
const benefitIcons = [FaHandshake, FaUserCheck, FaRoute];

export default function AreasPage() {
    const hero = AREAS_IMAGES.hero;

    return (
        <main>
            {/* 1. Hero */}
            <section aria-labelledby="areas-heading" className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
                    <Reveal>
                        <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">Areas We Serve</p>
                        <h1 id="areas-heading" className="mt-4 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                            Personalised Nutrition Care, Closer to You.
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/80 sm:text-lg">
                            Kulungile Dietitians provides mobile nutrition consultations across
                            Pretoria and Johannesburg. We make accessing personalised
                            nutrition care more convenient by bringing our services to a
                            location that works for you. Simply submit your booking request
                            with your preferred location, and our team will confirm the
                            arrangements with you.
                        </p>
                        <ul className="mt-6 flex flex-wrap gap-3" aria-label="Cities served">
                            {["Pretoria", "Johannesburg"].map((city) => (
                                <li key={city} className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-paper px-4 py-2 text-sm font-medium text-forest">
                                    <FaMapMarkerAlt aria-hidden="true" className="h-3.5 w-3.5 text-leaf" />
                                    {city}
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <Reveal delay={100} className="relative mx-auto w-full max-w-xl lg:max-w-none">
                        <div aria-hidden="true" className={`absolute -bottom-4 -right-4 h-full w-full rounded-3xl ${GRADIENT} sm:-bottom-5 sm:-right-5`} />
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-paper">
                            <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 2. Where we serve */}
            <section aria-labelledby="where-heading" className="bg-paper py-16 sm:py-24 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Reveal className="mx-auto max-w-2xl text-center">
                        <h2 id="where-heading" className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Where We Serve
                        </h2>
                        <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
                            We currently accept consultation requests across Pretoria and Johannesburg.
                        </p>
                    </Reveal>

                    <ul className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-2 md:gap-10 lg:gap-16">
                        {CITIES.map((city, i) => {
                            const img = AREAS_IMAGES[city.image];
                            return (
                                <li key={city.name}>
                                    <Reveal delay={i * 100}>
                                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-mist">
                                            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 92vw" className="object-fit" />
                                        </div>
                                        <div className="mt-6 flex items-center gap-3 border-t border-forest/15 pt-5">
                                            <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${GRADIENT} text-white`}>
                                                <FaMapMarkerAlt className="h-4 w-4" />
                                            </span>
                                            <div>
                                                <h3 className="font-serif text-2xl font-semibold leading-tight text-forest sm:text-3xl">{city.name}</h3>
                                                <p className="text-sm font-medium uppercase tracking-wider text-leaf">{city.province}</p>
                                            </div>
                                        </div>
                                        <p className="mt-4 text-base leading-relaxed text-forest/75">{city.description}</p>
                                    </Reveal>
                                </li>
                            );
                        })}
                    </ul>

                    <p className="mx-auto mt-12 max-w-2xl border-l-2 border-leaf pl-4 font-serif text-lg italic leading-snug text-forest sm:mt-16 sm:text-xl">
                        Bookings are accepted across both cities, subject to confirmation of your preferred consultation location.
                    </p>
                </div>
            </section>

            {/* 3. How the mobile service works */}
            <section aria-labelledby="process-heading" className="overflow-x-clip bg-mist py-16 sm:py-24 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Reveal className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">How It Works</p>
                        <h2 id="process-heading" className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Professional Nutrition Care, Made More Convenient.
                        </h2>
                        <p className="mt-5 text-base leading-relaxed text-forest/75 sm:text-lg">
                            Accessing personalised nutrition care doesn&rsquo;t have to mean
                            travelling to a practice. Our mobile consultation model brings the
                            dietitian to an agreed location that works for you.
                        </p>
                    </Reveal>
                    <MobileProcess />
                </div>
            </section>

            {/* 4. Benefits */}
            <section aria-labelledby="benefits-heading" className="bg-paper py-16 sm:py-24 lg:py-28">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Reveal className="max-w-2xl">
                        <h2 id="benefits-heading" className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Nutrition Care That Fits Into Your Life.
                        </h2>
                    </Reveal>
                    <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
                        {BENEFITS.map((b, i) => {
                            const Icon = benefitIcons[i];
                            return (
                                <li key={b.title} className="border-t border-forest/15 pt-6">
                                    <Reveal delay={i * 80}>
                                        <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full ${GRADIENT} text-white`}>
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-forest sm:text-2xl">{b.title}</h3>
                                        <p className="mt-3 text-[15px] leading-relaxed text-forest/75 sm:text-base">{b.description}</p>
                                    </Reveal>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* 5. Closing CTA */}
            <section aria-labelledby="areas-cta-heading" className={`${GRADIENT} py-16 text-white sm:py-24 lg:py-28`}>
                <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
                    <h2 id="areas-cta-heading" className="font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        Let&rsquo;s Bring Nutrition Care Closer to You.
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                        Whether you&rsquo;re ready to book or would like to learn more about
                        our mobile consultation service, we&rsquo;re here to help.
                    </p>
                    <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                        <Link
                            href={ROUTES.booking}
                            className="inline-flex items-center justify-center rounded-full bg-paper px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-mist focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                        >
                            Book an Appointment
                        </Link>
                        <Link
                            href={ROUTES.contact}
                            className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3.5 text-base font-medium text-white outline-none motion-safe:transition-colors motion-safe:duration-300 hover:border-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                        >
                            Contact Us
                        </Link>
                    </div>
                </Reveal>
            </section>
        </main>
    );
}