import type { StaticImageData } from "next/image";

/**
 * Everything the owner may need to edit lives here.
 * `null` means "not confirmed yet": the footer shows an unlinked label
 * (navigation) or a clear placeholder (contact) instead of a fake destination.
 */

export type FooterLink = { label: string; href: string | null };

export const LOGO: { src: StaticImageData | string; alt: string } = {
  // TODO: point at the official logo asset (or use a static import).
  src: "/assets/logo.png",
  alt: "Kulungile – It Is Well Dietitians logo",
};

export const BRAND = {
  name: "Kulungile \u2013 It Is Well Dietitians",
  tagline: "Nutrition. Wellness. Hope.",
  description:
    "Supporting healthier lives through personalised nutrition guidance, compassionate care and practical wellness solutions.",
};

// Verify these against your real routes before shipping.
export const EXPLORE_LINKS: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Resources", href: "/resources" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

// TODO: add the real routes once these pages exist.
export const HELPFUL_LINKS: FooterLink[] = [
  { label: "Frequently Asked Questions", href: null },
  { label: "Location", href: null },
  { label: "Book an Appointment", href: null },
  { label: "My Account", href: null },
];

/** Booking route for the footer CTA. TODO: set when the booking page exists. */
export const BOOKING_HREF: string | null = null;

// TODO: fill in confirmed practice details only.
export const CONTACT = {
  phone: null as string | null, // e.g. "+27 00 000 0000"
  email: null as string | null, // e.g. "hello@example.com"
  whatsappNumber: null as string | null, // digits with country code, e.g. "27000000000"
  address: null as string | null,
};

// TODO: add only the profiles the practice actually uses.
export const SOCIALS = {
  facebook: null as string | null,
  instagram: null as string | null,
  linkedin: null as string | null,
};

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: null },
  { label: "Terms & Conditions", href: null },
];