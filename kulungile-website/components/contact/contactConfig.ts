import type { StaticImageData } from "next/image";
import contactImg from "@/public/hero/slide-1-approach.jpg";

/**
 * Single source of truth for contact + booking content.
 * `null` = not confirmed yet. The UI shows a clear placeholder and never invents a value.
 */

export const ROUTES = { contact: "/contact", booking: "/booking" } as const;

export const CONTACT = {
  phone: null as string | null, // e.g. "+27 00 000 0000"
  whatsappNumber: null as string | null, // digits incl. country code, e.g. "27000000000"
  email: null as string | null,
  address: null as string | null, // full street address
  /** Optional: a Google Maps "share" link. If null, a search link is built from `address`. */
  mapsUrl: null as string | null,
  /** Optional: a Google Maps *embed* URL (Share > Embed a map > copy the src). */
  mapEmbedUrl: null as string | null,
  /** Optional: only set once confirmed, e.g. "Mon–Fri, 08:00–17:00". */
  hours: null as string | null,
};

// Taken from the website's own journey copy ("in person or online"). Confirm with the practice.
export const CONSULTATION_INFO =
  "Consultations are available in person or online, so you can choose the arrangement that works best for you.";

export const CONTACT_IMAGE: { src: StaticImageData | string; alt: string } = {
  // Static import: Next.js reads the real dimensions, so there is no layout shift.
  src: contactImg,
  alt: "A dietitian in conversation with a client during a nutrition consultation",
};

export const ENQUIRY_TYPES = [
  "General Enquiry",
  "Nutrition Services",
  "Consultation Information",
  "Corporate Enquiry",
  "Sports Nutrition",
  "Other",
] as const;

/** TODO: add the consultation types the practice confirms (no fees are shown). */
export const CONSULTATION_TYPES = [
  {
    id: "nutrition-consultation",
    label: "Nutrition Consultation",
    description:
      "A one-to-one consultation with your dietitian to discuss your health, lifestyle, eating habits and nutrition goals.",
  },
] as const;

/** Formats mentioned in the site copy. Remove one if the practice doesn't offer it. */
export const CONSULTATION_FORMATS = [
  { id: "in-person", label: "In-person consultation" },
  { id: "online", label: "Online consultation" },
] as const;

/** Preferences only. These are NOT availability. */
export const TIME_WINDOWS = [
  { id: "morning", label: "Morning" },
  { id: "afternoon", label: "Afternoon" },
  { id: "any", label: "No preference" },
] as const;