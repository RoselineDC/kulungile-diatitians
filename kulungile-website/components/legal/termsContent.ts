import { FEES_HREF } from "@/components/faq/faqContent";
import { ROUTES } from "@/components/contact/contactConfig";
import type { LegalSection } from "./LegalDocument";

/** TODO: set the publication date once the practice confirms it, e.g. "1 February 2027". */
export const TERMS_LAST_UPDATED: string | null = null;

/** Set to `undefined` once the policies are confirmed and the text has been legally reviewed. */
export const TERMS_DRAFT_NOTICE: string | undefined =
  "This document is awaiting confirmation of the practice's policies and professional legal review. Highlighted items must be completed before publication.";

const PRIVACY_HREF = "/privacy";
const feesLink = FEES_HREF ? `[Fees page](${FEES_HREF})` : "Fees page";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        text: "Kulungile – It Is Well Dietitians (“Kulungile”, “we”, “us” or “our”) is a nutrition practice that provides this website and the nutrition services described on it.",
      },
      {
        type: "p",
        text: "These Terms & Conditions apply to everyone who visits the website, requests an appointment or engages with the practice, including visitors, prospective clients and clients. By using the website, you indicate that you accept the terms that apply to you, to the extent permitted by applicable law. If you do not agree with them, please do not use the website.",
      },
      {
        type: "p",
        text: "Where you become a client, further arrangements may be communicated to you when you book or during your consultation. These terms apply alongside them.",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: ["{{Registered business name and registration details, if applicable}}"],
      },
    ],
  },
  {
    id: "use-of-the-website",
    title: "Use of the Website",
    blocks: [
      { type: "p", text: "When using the website, you agree to:" },
      {
        type: "ul",
        items: [
          "use the website lawfully;",
          "provide accurate information when you submit an enquiry or booking request;",
          "avoid any activity that interferes with the website’s functionality or security; and",
          "avoid copying, distributing or misusing website content without permission.",
        ],
      },
      {
        type: "p",
        text: "The content on the website is provided for general informational purposes.",
      },
    ],
  },
  {
    id: "nutrition-services",
    title: "Nutrition Services",
    blocks: [
      {
        type: "p",
        text: "Kulungile provides personalised nutrition care and guidance based on each person’s health needs, lifestyle and goals. Our services include:",
      },
      {
        type: "ul",
        items: [
          "weight management;",
          "chronic disease management and medical nutrition therapy;",
          "digestive health and gastrointestinal nutrition;",
          "maternal, infant and child nutrition;",
          "sports and performance nutrition;",
          "specialised dietary planning;",
          "nutrition counselling and wellness; and",
          "business, workplace and corporate nutrition programmes.",
        ],
      },
      {
        type: "p",
        text: "Recommendations are individualised and depend on your circumstances and assessment. We cannot guarantee any specific health outcome, weight-loss result or treatment success.",
      },
      {
        type: "p",
        text: "Our nutrition services do not replace a medical diagnosis, prescribed medication or treatment from your doctor or other healthcare professionals.",
      },
    ],
  },
  {
    id: "booking-and-appointments",
    title: "Booking and Appointments",
    blocks: [
      { type: "p", text: "All consultations are by appointment. The process works as follows:" },
      {
        type: "ol",
        items: [
          `You submit an appointment request through our [booking page](${ROUTES.booking}) or contact the practice.`,
          "You provide the required contact information and your consultation preferences.",
          "For in-person mobile appointments, you provide your preferred location and suburb.",
          "The practice reviews your request and confirms the appointment arrangements.",
          "An appointment is confirmed only once the practice communicates that confirmation to you.",
        ],
      },
      {
        type: "p",
        text: "Submitting a booking request does not automatically guarantee an appointment.",
      },
    ],
  },
  {
    id: "mobile-and-online-consultations",
    title: "Mobile and Online Consultations",
    blocks: [
      { type: "p", text: "Kulungile offers mobile in-person consultations and online consultations." },
      { type: "h3", text: "Mobile consultations" },
      {
        type: "ul",
        items: [
          "We accept bookings across Pretoria and Johannesburg, Gauteng.",
          "The dietitian travels to meet you at a mutually agreed, convenient location, which may be your home, workplace or another agreed location.",
          "Your preferred location must be reviewed and confirmed before the appointment. Not every suburb or address is automatically covered.",
          "No additional travel fees apply within the practice’s confirmed mobile service arrangements in Pretoria and Johannesburg.",
        ],
      },
      { type: "h3", text: "Online consultations" },
      {
        type: "p",
        text: "Online consultations are available for clients who prefer to consult remotely. The practice will share the details of your online consultation when your appointment is confirmed.",
      },
      {
        type: "p",
        text: `You can read more on our [Areas We Serve](/areas) page.`,
      },
    ],
  },
  {
    id: "fees-and-payments",
    title: "Fees and Payments",
    blocks: [
      {
        type: "p",
        text: `Consultation fees are communicated to you during the booking process, before your appointment is confirmed. Applicable fee information is available on our ${feesLink}.`,
      },
      { type: "p", text: "We accept payment by EFT (electronic funds transfer) and by card." },
      { type: "h3", text: "Medical aid" },
      {
        type: "p",
        text: "Kulungile accepts medical aid. Benefits and coverage depend on your medical aid scheme and your individual plan. You are responsible for confirming your applicable benefits, limits, authorisation requirements and reimbursement arrangements with your medical aid provider. We cannot guarantee that your scheme will cover or reimburse any consultation.",
      },
    ],
  },
  {
    id: "cancellations-and-rescheduling",
    title: "Cancellations and Rescheduling",
    blocks: [
      {
        type: "notice",
        title: "Policy to be confirmed by the practice before publication",
        text: "Please complete each item below with the practice’s actual policy. Do not publish this section with placeholders remaining.",
        items: [
          "Required cancellation notice period: {{to be confirmed}}",
          "How to communicate a cancellation: {{to be confirmed}}",
          "Rescheduling arrangements: {{to be confirmed}}",
          "Whether cancellation fees apply: {{to be confirmed}}",
          "How missed appointments or no-shows are handled: {{to be confirmed}}",
        ],
      },
    ],
  },
  {
    id: "client-responsibilities",
    title: "Client Responsibilities",
    blocks: [
      { type: "p", text: "To help your dietitian support you well, we ask that you:" },
      {
        type: "ul",
        items: [
          "provide accurate and complete information relevant to your nutrition consultation;",
          "communicate relevant health and dietary information honestly;",
          "tell your dietitian about relevant changes in your circumstances;",
          "attend appointments at the agreed time and location;",
          "follow the agreed consultation arrangements; and",
          "ask questions when a recommendation or instruction is unclear.",
        ],
      },
      {
        type: "p",
        text: "Nothing in these terms requires you to follow a recommendation that is unsuitable for your medical circumstances. If you are unsure or feel unwell, please speak to your dietitian or your doctor.",
      },
    ],
  },
  {
    id: "medical-disclaimer",
    title: "Medical Disclaimer",
    blocks: [
      {
        type: "ul",
        items: [
          "Website content is intended for general educational and informational purposes.",
          "Nutrition guidance is provided according to your individual circumstances and professional assessment.",
          "Website content should not be treated as a medical diagnosis.",
          "Nutrition consultations do not replace emergency medical care or other necessary medical treatment. In an emergency, contact your local emergency services or go to the nearest emergency facility.",
          "Please continue to consult your doctor and other relevant healthcare professionals where appropriate.",
          "No specific health outcome or treatment result is guaranteed.",
        ],
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    blocks: [
      {
        type: "p",
        text: "The original content on this website, including its branding, logo, text, graphics, images and other materials, is protected by applicable intellectual property laws. You may not reproduce, redistribute, commercially exploit or modify protected content without appropriate permission.",
      },
      {
        type: "p",
        text: "We do not claim ownership of third-party materials where ownership has not been established.",
      },
    ],
  },
  {
    id: "privacy-and-personal-information",
    title: "Privacy and Personal Information",
    blocks: [
      {
        type: "p",
        text: `Personal information that you submit through the website, including through contact forms and booking requests, is handled in accordance with our [Privacy Policy](${PRIVACY_HREF}) and applicable South African law, including the Protection of Personal Information Act 4 of 2013 (POPIA).`,
      },
      {
        type: "p",
        text: "Please avoid including detailed medical information in website forms. Your dietitian will discuss your health information with you during your consultation.",
      },
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    blocks: [
      {
        type: "p",
        text: "The website may contain links to external websites or services. We do not automatically control their content, privacy practices or availability. We encourage you to review the terms and privacy policies of any third-party website you use.",
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    blocks: [
      {
        type: "p",
        text: "We aim to provide accurate information on the website, but we do not guarantee that all content is always complete, current or free of errors. The website may also be temporarily unavailable or interrupted from time to time.",
      },
      {
        type: "p",
        text: "To the extent permitted by applicable South African law, our liability in connection with your use of the website is limited. Nothing in these terms excludes or limits any right you have under the Consumer Protection Act 68 of 2008 or other legislation, or any liability that cannot lawfully be excluded.",
      },
    ],
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to These Terms",
    blocks: [
      {
        type: "p",
        text: "We may update these Terms & Conditions when necessary. The updated version will be published on this page with a revised “last updated” date. Please review this page from time to time.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    blocks: [
      {
        type: "p",
        text: "These terms are governed by the laws of the Republic of South Africa, subject to applicable consumer protection and other relevant legislation.",
      },
    ],
  },
  {
    id: "contact-us",
    title: "Contact Us",
    blocks: [
      {
        type: "p",
        text: "If you have any questions about these Terms & Conditions, please get in touch with us.",
      },
      { type: "button", label: "Contact Us", href: ROUTES.contact },
    ],
  },
];