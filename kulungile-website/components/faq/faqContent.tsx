import { ROUTES } from "@/components/contact/contactConfig";

/**
 * FAQ content. Edit here only; the UI renders from this structure.
 *
 * Answers are an array of blocks:
 *   - a string      -> a paragraph
 *   - a string[]    -> a bulleted list
 * Inline links use [label](href). If a destination isn't set, `link()` outputs plain text.
 */

export type FaqAnswer = (string | string[])[];
export type FaqItem = { id: string; question: string; answer: FaqAnswer };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

const SERVICES_HREF: string | null = "/services"; // verify against your routes
/** TODO: set to the Fees page route once it exists. Until then "Fees page" shows as plain text. */
export const FEES_HREF: string | null = null;

const link = (label: string, href: string | null) => (href ? `[${label}](${href})` : label);

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "about-kulungile",
    title: "About Kulungile Dietitians",
    items: [
      {
        id: "what-is-kulungile",
        question: "What is Kulungile Dietitians?",
        answer: [
          "Kulungile Dietitians is a nutrition practice providing personalised nutrition care and guidance tailored to individual health needs, lifestyles and goals.",
        ],
      },
      {
        id: "what-makes-different",
        question: "What makes Kulungile Dietitians different?",
        answer: [
          "We make nutrition care more accessible through flexible consultation options. You can meet with your dietitian at a convenient, agreed location or choose an online consultation, depending on your preference.",
        ],
      },
      {
        id: "areas-served",
        question: "What areas does Kulungile Dietitians serve?",
        answer: [
          "We accept consultation bookings across Pretoria and Johannesburg, Gauteng. For mobile appointments, your preferred location is reviewed and confirmed before the consultation.",
        ],
      },
    ],
  },
  {
    id: "appointments",
    title: "Appointments and Consultations",
    items: [
      {
        id: "online-consultations",
        question: "Does Kulungile Dietitians offer online consultations?",
        answer: [
          "Yes. We offer online consultations for clients who prefer to receive nutrition guidance remotely. This allows you to connect with your dietitian without needing an in-person meeting.",
        ],
      },
      {
        id: "mobile-consultations",
        question: "How do mobile consultations work?",
        answer: [
          "Our mobile consultation service allows you to receive nutrition care at a convenient location. Simply submit your booking request, provide your preferred meeting location and wait for confirmation. Once your appointment is confirmed, the dietitian travels to meet you.",
        ],
      },
      {
        id: "in-person-location",
        question: "Where can I meet the dietitian for an in-person consultation?",
        answer: [
          "You can request a consultation at your home, workplace or another suitable location. The practice will review and confirm your preferred meeting arrangements.",
        ],
      },
      {
        id: "book-before-meeting",
        question: "Do I need to book before meeting the dietitian?",
        answer: [
          "Yes. All consultations are arranged by appointment. Please submit your booking request and wait for confirmation before your scheduled consultation.",
        ],
      },
      {
        id: "online-or-in-person",
        question: "Can I choose between an online and an in-person consultation?",
        answer: [
          "Yes. You can indicate your preferred consultation format when submitting your booking request.",
        ],
      },
      {
        id: "outside-areas",
        question: "Do you offer consultations outside Pretoria and Johannesburg?",
        answer: [
          "Our current mobile service areas are Pretoria and Johannesburg. If you are outside these areas, you can contact us to enquire about possible arrangements. Online consultations may also be an option.",
        ],
      },
    ],
  },
  {
    id: "services",
    title: "Services and Nutrition Care",
    items: [
      {
        id: "nutrition-services",
        question: "What nutrition services does Kulungile offer?",
        answer: [
          "We provide nutrition services in the following areas:",
          [
            "Weight management",
            "Medical conditions",
            "Gut health",
            "Maternal and child nutrition",
            "Business nutrition",
            "Sports nutrition",
          ],
          `Visit our ${link("Services page", SERVICES_HREF)} to learn more about each service.`,
        ],
      },
      {
        id: "medical-condition",
        question: "Can I consult a dietitian if I have a medical condition?",
        answer: [
          "Yes. We provide nutrition support for various medical conditions, including diabetes, high blood pressure, high cholesterol, heart disease and other nutrition-related concerns. Your recommendations will be based on your individual assessment and needs.",
        ],
      },
      {
        id: "weight-management",
        question: "Do you offer weight-management support?",
        answer: [
          "Yes. We provide personalised weight-management nutrition support focused on realistic goals, practical guidance and sustainable lifestyle habits.",
        ],
      },
      {
        id: "mothers-children",
        question: "Do you provide nutrition support for mothers and children?",
        answer: [
          "Yes. Our maternal and child nutrition services include maternal nutrition, lactation nutrition, breastfeeding support and infant and young child feeding.",
        ],
      },
      {
        id: "digestive",
        question: "Can I receive nutrition guidance for digestive problems?",
        answer: [
          "Yes. Our gut-health nutrition support addresses concerns such as constipation, diarrhoea, irritable bowel syndrome, ulcers, food allergies and intolerances.",
        ],
      },
    ],
  },
  {
    id: "consultation-plan",
    title: "Your Consultation and Personalised Nutrition Plan",
    items: [
      {
        id: "first-consultation",
        question: "What happens during my first consultation?",
        answer: [
          "Your dietitian will discuss your health background, eating habits, lifestyle and nutrition goals. Your completed health and lifestyle questionnaire will also help the dietitian understand your needs and develop an appropriate nutrition approach.",
        ],
      },
      {
        id: "questionnaire",
        question: "Do I need to complete a questionnaire before my appointment?",
        answer: [
          "Yes. You will be asked to complete a health and lifestyle questionnaire before your consultation. This helps your dietitian prepare for your appointment and understand your individual circumstances.",
        ],
      },
      {
        id: "personalised-plan",
        question: "Will I receive a personalised nutrition plan?",
        answer: [
          "Yes. Following your consultation, your dietitian will develop nutrition recommendations tailored to your health needs, personal goals, food preferences and everyday lifestyle.",
        ],
      },
      {
        id: "follow-ups",
        question: "Will I need follow-up consultations?",
        answer: [
          "Follow-up consultations help monitor your progress, address challenges and make adjustments to your nutrition plan where necessary. Your dietitian can discuss suitable follow-up arrangements based on your needs.",
        ],
      },
      {
        id: "prepare",
        question: "What should I prepare before my consultation?",
        answer: [
          "We recommend completing your health and lifestyle questionnaire and having any relevant medical or dietary information available. It is also helpful to think about your eating habits, concerns and nutrition goals.",
        ],
      },
    ],
  },
  {
    id: "fees-payments",
    title: "Fees, Medical Aid and Payments",
    items: [
      {
        id: "medical-aid",
        question: "Does Kulungile Dietitians accept medical aid?",
        answer: [
          "Yes. We accept medical aid. However, coverage and benefits depend on your particular medical aid scheme and plan. We recommend checking your available benefits with your medical aid provider before your appointment.",
        ],
      },
      {
        id: "cost",
        question: "How much does a consultation cost?",
        answer: [
          `Our consultation fees are available on our dedicated ${link("Fees page", FEES_HREF)}. Please visit the page or ${link("contact us", ROUTES.contact)} if you need assistance understanding the applicable fees.`,
        ],
      },
      {
        id: "travel-fees",
        question: "Are there additional travel fees for mobile consultations?",
        answer: [
          "No. We do not charge additional travel fees for our mobile consultations within our confirmed service arrangements in Pretoria and Johannesburg.",
        ],
      },
      {
        id: "payment-methods",
        question: "Which payment methods do you accept?",
        answer: [
          "We accept EFT (electronic funds transfer) and card payments. Please refer to the booking or payment instructions provided by the practice for the applicable payment arrangements.",
        ],
      },
    ],
  },
  {
    id: "business-general",
    title: "Business, Sports and General Enquiries",
    items: [
      {
        id: "business-nutrition",
        question: "Does Kulungile offer nutrition services for businesses?",
        answer: [
          "Yes. We offer business-focused nutrition services. Businesses can contact us to enquire about workplace nutrition, employee wellness initiatives and corporate programmes.",
        ],
      },
      {
        id: "sports-nutrition",
        question: "Does Kulungile provide sports nutrition support?",
        answer: [
          "Yes. We offer sports nutrition support for athletes and teams. Contact us to discuss your team's or organisation's nutrition requirements.",
        ],
      },
      {
        id: "not-ready-to-book",
        question: "How can I make an enquiry if I am not ready to book?",
        answer: [
          `You can visit our ${link("Contact Us page", ROUTES.contact)} to submit an enquiry or reach the practice using the available contact details. You do not need to book an appointment just to ask a question.`,
        ],
      },
      {
        id: "how-to-book",
        question: "How do I book a consultation?",
        answer: [
          `Visit our ${link("Booking page", ROUTES.booking)}, select your preferred consultation arrangements, provide your contact details and submit your booking request. The practice will review your request and communicate the next steps.`,
        ],
      },
    ],
  },
];