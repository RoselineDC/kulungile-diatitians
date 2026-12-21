import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import CopyrightYear from "./CopyrightYear";
import {
  BOOKING_HREF,
  BRAND,
  CONTACT,
  EXPLORE_LINKS,
  HELPFUL_LINKS,
  LEGAL_LINKS,
  SOCIALS,
  type FooterLink,
} from "./footerConfig";
import LOGO from "@/public/logo.jpg"
import { LogOut } from "lucide-react";
const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#B9CDB2] focus-visible:ring-offset-2 focus-visible:ring-offset-forest rounded-sm";

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-[#B9CDB2]">
      {children}
    </h2>
  );
}

function NavList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {links.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <Link
              href={href}
              className={`inline-block py-0.5 text-[15px] text-mist/85 motion-safe:transition-colors motion-safe:duration-200 hover:text-white ${focus}`}
            >
              {label}
            </Link>
          ) : (
            <span className="inline-block py-0.5 text-[15px] text-mist/50">
              {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  placeholder,
}: {
  icon: ReactNode;
  label: string;
  value: string | null;
  href?: string;
  placeholder: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#B9CDB2]"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="sr-only">{label}</p>
        {value && href ? (
          <a
            href={href}
            className={`inline-block break-words py-1 text-[15px] text-mist/90 motion-safe:transition-colors hover:text-white ${focus}`}
          >
            {value}
          </a>
        ) : value ? (
          <p className="py-1 text-[15px] text-mist/90">{value}</p>
        ) : (
          <p className="py-1 text-[15px] italic text-mist/50">{placeholder}</p>
        )}
      </div>
    </li>
  );
}

export default function Footer() {
  const whatsappHref = CONTACT.whatsappNumber
    ? `https://wa.me/${CONTACT.whatsappNumber.replace(/\D/g, "")}`
    : null;

  const socials = [
    { label: "Facebook", href: SOCIALS.facebook, Icon: FaFacebookF },
    { label: "Instagram", href: SOCIALS.instagram, Icon: FaInstagram },
    { label: "LinkedIn", href: SOCIALS.linkedin, Icon: FaLinkedinIn },
    { label: "WhatsApp", href: whatsappHref, Icon: FaWhatsapp },
  ].filter((s): s is { label: string; href: string; Icon: typeof FaFacebookF } =>
    Boolean(s.href)
  );

  return (
    <footer className="overflow-x-clip bg-forest text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Booking CTA: first on desktop, after the brand on mobile */}
          <section
            aria-labelledby="footer-cta-heading"
            className="order-2 col-span-2 lg:order-first lg:col-span-12 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:border-b lg:border-white/15 lg:pb-14"
          >
            <div className="max-w-2xl rounded-2xl border border-white/15 p-6 sm:p-8 lg:rounded-none lg:border-0 lg:p-0">
              <h2
                id="footer-cta-heading"
                className="font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
              >
                Ready to Take the Next Step Towards Better Health?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-mist/80">
                Let&rsquo;s work together towards healthier choices and a
                better relationship with food.
              </p>
              <div className="mt-6 lg:hidden">
                <BookButton />
              </div>
            </div>
            <div className="hidden lg:block">
              <BookButton />
            </div>
          </section>

          {/* Brand */}
          <div className="order-1 col-span-2 lg:order-none lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="relative block h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full bg-paper p-1.5">
                <Image
                  src={LOGO}
                  alt="Kulungile Logo"
                  fill
                  sizes="72px"
                  className="object-contain p-1.5"
                />
              </span>
              <p className="font-serif text-xl font-semibold leading-snug">
                {BRAND.name}
              </p>
            </div>
            <p className="mt-5 font-serif text-lg italic text-[#B9CDB2]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mist/80">
              {BRAND.description}
            </p>
          </div>

          <nav aria-label="Explore" className="order-3 col-span-1 lg:order-none lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <NavList links={EXPLORE_LINKS} />
          </nav>

          <nav aria-label="Helpful links" className="order-4 col-span-1 lg:order-none lg:col-span-2">
            <ColumnHeading>Helpful Links</ColumnHeading>
            <NavList links={HELPFUL_LINKS} />
          </nav>

          {/* Contact + social */}
          <div className="order-5 col-span-2 sm:col-span-2 lg:order-none lg:col-span-4">
            <ColumnHeading>Get in Touch</ColumnHeading>
            <ul className="mt-5 space-y-2">
              <ContactRow
                icon={<FaPhoneAlt className="h-3.5 w-3.5" />}
                label="Phone"
                value={CONTACT.phone}
                href={CONTACT.phone ? `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}` : undefined}
                placeholder="Phone number to be added"
              />
              <ContactRow
                icon={<FaEnvelope className="h-3.5 w-3.5" />}
                label="Email"
                value={CONTACT.email}
                href={CONTACT.email ? `mailto:${CONTACT.email}` : undefined}
                placeholder="Email address to be added"
              />
              <ContactRow
                icon={<FaWhatsapp className="h-4 w-4" />}
                label="WhatsApp"
                value={whatsappHref ? "Message us on WhatsApp" : null}
                href={whatsappHref ?? undefined}
                placeholder="WhatsApp contact to be added"
              />
              <ContactRow
                icon={<FaMapMarkerAlt className="h-3.5 w-3.5" />}
                label="Practice location"
                value={CONTACT.address}
                placeholder="Practice location to be added"
              />
            </ul>

            {socials.length > 0 ? (
              <div className="mt-8">
                <ColumnHeading>Connect With Us</ColumnHeading>
                <ul className="mt-4 flex gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white motion-safe:transition-colors motion-safe:duration-200 hover:border-white hover:bg-white hover:text-forest ${focus}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-mist/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CopyrightYear /> Kulungile &ndash; It Is Well Dietitians.
            All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    className={`py-1 motion-safe:transition-colors hover:text-white ${focus}`}
                  >
                    {label}
                  </Link>
                ) : (
                  <span className="py-1 text-mist/45">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function BookButton() {
  const className = `inline-flex w-full items-center justify-center rounded-full bg-paper px-8 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-mist sm:w-auto focus-visible:ring-2 focus-visible:ring-[#B9CDB2] focus-visible:ring-offset-2 focus-visible:ring-offset-forest`;

  // No booking route yet: keep the destination configurable, never invent one.
  if (!BOOKING_HREF) {
    return (
      <button type="button" disabled className={`${className} cursor-not-allowed opacity-70`}>
        Book a Consultation
      </button>
    );
  }
  return (
    <Link href={BOOKING_HREF} className={className}>
      Book a Consultation
    </Link>
  );
}