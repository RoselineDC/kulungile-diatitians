import type { StaticImageData } from "next/image";

export type AreaImage = { src: StaticImageData | string; alt: string };

/**
 * Photography. Use approved Kulungile photos where possible; otherwise licensed imagery.
 * Never present stock models as Kulungile staff or clients.
 * To use static imports (like the rest of the site):
 *   import heroImg from "@/public/areas/hero.jpg";   // then `src: heroImg`
 */
export const AREAS_IMAGES: Record<
  "hero" | "pretoria" | "johannesburg" | "step1" | "step2" | "step3" | "step4",
  AreaImage
> = {
  hero: {
    src: "/areas/heroo.jpg",
    alt: "A dietitian meeting a client at home for a nutrition consultation",
  },
  pretoria: {
    src: "/areas/pretoria.jpg",
    alt: "A view of Pretoria, Gauteng",
  },
  johannesburg: {
    src: "/areas/johannesburg.jpg",
    alt: "A view of the Johannesburg skyline, Gauteng",
  },
  step1: {
    src: "/areas/book.jpg",
    alt: "A person booking an appointment on a smartphone",
  },
  step2: {
    src: "/areas/step-2-location.jpg",
    alt: "A person arranging a meeting location with their dietitian",
  },
  step3: {
    src: "/areas/step-3-confirmation.jpg",
    alt: "A professional confirming appointment details with a client",
  },
  step4: {
    src: "/areas/step-4-consultation.jpg",
    alt: "A dietitian consulting with a client in a welcoming home setting",
  },
};

export const CITIES = [
  {
    name: "Pretoria",
    province: "Gauteng",
    image: "pretoria" as const,
    description:
      "We accept consultation requests from clients in Pretoria. Share your suburb and preferred meeting location when you book, and we will confirm the arrangements with you.",
  },
  {
    name: "Johannesburg",
    province: "Gauteng",
    image: "johannesburg" as const,
    description:
      "We accept consultation requests from clients in Johannesburg. Share your suburb and preferred meeting location when you book, and we will confirm the arrangements with you.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Book Your Appointment",
    description:
      "Submit your preferred consultation and appointment details. Let us know what type of nutrition support you are looking for and when you would like to meet.",
    image: "step1" as const,
  },
  {
    title: "Share Your Preferred Location",
    description:
      "Provide your suburb and preferred meeting location, whether it is your home, workplace or another suitable location.",
    image: "step2" as const,
  },
  {
    title: "Confirmation",
    description:
      "We review your request and confirm whether your preferred location and appointment arrangements can be accommodated. Our team will communicate the details with you before your consultation.",
    image: "step3" as const,
  },
  {
    title: "Your Consultation",
    description:
      "Once your appointment is confirmed, your dietitian travels to meet you at the agreed location, where you receive personalised nutrition care.",
    image: "step4" as const,
  },
];

export const BENEFITS = [
  {
    title: "A Convenient Meeting Location",
    description:
      "Meet your dietitian at a mutually agreed location that suits your circumstances.",
  },
  {
    title: "Personalised Attention",
    description:
      "Receive nutrition guidance based on your individual health needs, lifestyle and goals.",
  },
  {
    title: "A More Accessible Experience",
    description:
      "Reduce the need to travel to a traditional practice by arranging your consultation at an agreed location.",
  },
];