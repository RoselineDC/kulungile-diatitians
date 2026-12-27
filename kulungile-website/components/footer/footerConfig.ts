import type { StaticImageData } from "next/image";

/**
 * Everything the owner may need to edit lives here.
 * `null` means "not confirmed yet": the footer shows an unlinked label
 * (navigation) or a clear placeholder (contact) instead of a fake destination.
 */

export type FooterLink = { label: string; href: string | null };

export const LOGO: { src: StaticImageData | string; alt: string } = {
  src: "/logo.jpg",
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
  { label: "Events", href: "/events" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

// TODO: add the real routes once these pages exist.
export const HELPFUL_LINKS: FooterLink[] = [
  { label: "Frequently Asked Questions", href: "/ask" },
  { label: "Location", href:"/areas" },
  { label: "Book an Appointment", href: "/booking" },
  { label: "My Account", href: "/me" },
];

/** Booking route for the footer CTA. TODO: set when the booking page exists. */
export const BOOKING_HREF = "/booking";
// TODO: fill in confirmed practice details only.
export const CONTACT = {
  phone:"+27 83480 3039", // e.g. "+27 00 000 0000"
  email:"Melissa.ndlovhu@kulungiledieticians.co.za", // e.g. "hello@example.com"
  whatsappNumber:"+27 83480 3039", // digits with country code, e.g. "27000000000"
  address: "Mobile Consultation Locations",
};

// TODO: add only the profiles the practice actually uses.
export const SOCIALS = {
  facebook: "https://www.facebook.com/your-page",
  instagram: "https://www.instagram.com/your-account",
  linkedin: "https://www.linkedin.com/company/your-company",
};

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href:"/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];