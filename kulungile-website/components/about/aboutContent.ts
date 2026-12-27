import type { StaticImageData } from "next/image";

export type ImageSource = StaticImageData | string;
export type AboutImage = { src: ImageSource; alt: string };

/**
 * Booking destination used by the closing CTA.
 * TODO: replace "#" with the real booking route once it exists.
 */
export const BOOKING_HREF = "/booking";

/** Brand gradient used for circles, offset blocks and badges. */
export const BRAND_GRADIENT =
  "bg-gradient-to-br from-[#102f16] via-[#14421A] to-[#25442b]";

/**
 * Photography. Use authentic client photos only.
 * To use static imports (like the rest of the site), uncomment and adapt:
 *   import heroPortrait from "../../public/about/melissa-portrait.jpg";
 * then set `src: heroPortrait`.
 */
export const IMAGES: Record<"heroPortrait" | "graduation" | "garden", AboutImage> = {
  heroPortrait: {
    src: "/about/melissa-portrait.jpg",
    alt: "Portrait of Melissa Lindelwe Ndlovu, founder of Kulungile – It Is Well Dietitians",
  },
  graduation: {
    src: "/about/melissa-graduation.jpg",
    alt: "Melissa Ndlovu celebrating her graduation in Dietetics",
  },
  garden: {
    src: "/about/clinic-garden.jpg",
    alt: "The clinic garden project",
  },
};

/** Optional extra community photos (campaigns, nutrition education). Leave empty if none. */
export const COMMUNITY_PHOTOS: AboutImage[] = [
  // { src: "/about/community-1.jpg", alt: "Description of the real photo" },
];

export const EXPERIENCE = [
  {
    organisation: "Itireleng Community Health Centre, Pretoria",
    role: "Community Dietitian",
    context: "Department of Health – Community Service",
    intro:
      "A community-based role supporting mothers, infants, children and adults through everyday primary healthcare nutrition.",
    highlights: [
      "Growth monitoring and early childhood development screening",
      "Infant and child nutrition",
      "Vitamin A supplementation monitoring",
      "Complementary feeding guidance",
      "Maternal nutrition and breastfeeding counselling",
      "Nutrition counselling for patients with diabetes, hypertension and heart disease",
      "Older-age diet planning",
      "Nutrition supplement and equipment stock control",
      "Staff training and continuing professional development",
      "Community nutrition awareness and advocacy campaigns",
    ],
  },
  {
    organisation: "George Mukhari Hospital, Pretoria",
    role: "Dietitian Intern",
    context: "Hospital-based experience",
    intro:
      "Experience within a hospital setting, working alongside the wider patient care team.",
    highlights: [
      "Supporting therapeutic nutrition and foodservice management",
      "Assisting with patient meal planning and dietary assessments",
      "Working with medical staff as part of the patient care team",
    ],
  },
  {
    organisation: "Kgabo Clinic & Lesolang Primary School, Pretoria",
    role: "Dietitian Intern",
    context: "Clinic and school-based experience",
    intro:
      "Practical community and clinical nutrition experience across a clinic and a primary school.",
    highlights: [
      "Conducting nutritional assessments and counselling for patients and learners",
      "Assisting in planning and delivering balanced meals for school and clinic programmes",
      "Gaining practical experience in community and clinical nutrition",
    ],
  },
];

export const CERTIFICATIONS = [
  { name: "Breastfeeding & Infant Feeding Certificate", year: "2026" },
  { name: "Tube Feeding Certificate", year: "2026" },
  { name: "Child Protection Certificate", year: "2026" },
];

export const COMMUNITY_INITIATIVES = [
  "The clinic garden project",
  "Community nutrition promotion",
  "Breastfeeding awareness campaigns",
  "Salt awareness campaigns",
  "Nutrition education and advocacy",
  "School and community nutrition initiatives",
];

export const PRINCIPLES = [
  "Every individual has different nutritional needs.",
  "Nutrition guidance should consider health, lifestyle and personal circumstances.",
  "Healthy habits should be realistic and practical.",
  "Individuals and families deserve compassionate, patient-centred care.",
  "Nutrition recommendations should be appropriate and evidence-informed.",
  "Professional care must remain within scope of practice and applicable health protocols.",
];