import { ROUTES } from "@/components/contact/contactConfig";
import type { LegalSection } from "./LegalDocument";

/** TODO: set the publication date once the practice confirms it, e.g. "1 February 2027". */
export const PRIVACY_LAST_UPDATED: string | null = null;

/** Set to `undefined` once the details are verified and the text has been professionally reviewed. */
export const PRIVACY_DRAFT_NOTICE: string | undefined =
  "This policy must be checked against the practice’s actual data-processing activities and reviewed by a qualified South African privacy or legal professional before publication. Highlighted items must be completed.";


export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        text: "This Privacy Policy applies to personal information processed by Kulungile – It Is Well Dietitians (“Kulungile”, “we”, “us” or “our”) in connection with:",
      },
      {
        type: "ul",
        items: [
          "our website;",
          "contact and enquiry forms;",
          "appointment and booking requests;",
          "mobile in-person consultations;",
          "online consultations;",
          "communications with clients; and",
          "nutrition services and related administrative activities.",
        ],
      },
      {
        type: "p",
        text: "We aim to handle personal information responsibly and in accordance with applicable South African privacy laws, including the Protection of Personal Information Act 4 of 2013 (POPIA).",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: ["{{Registered business name and responsible party details, if applicable}}"],
      },
    ],
  },
  {
    id: "personal-information-we-collect",
    title: "Personal Information We Collect",
    blocks: [
      {
        type: "p",
        text: "The information we collect depends on how you interact with us. It may fall into the following categories.",
      },
      { type: "h3", text: "A. Personal identification information" },
      {
        type: "ul",
        items: [
          "Your full name",
          "Your date of birth, where necessary",
          "Other identification details, only where legitimately required",
        ],
      },
      { type: "h3", text: "B. Contact information" },
      {
        type: "ul",
        items: [
          "Your email address",
          "Your phone number",
          "Your preferred contact method",
          "Your residential or preferred consultation location, where relevant",
        ],
      },
      { type: "h3", text: "C. Booking and consultation information" },
      {
        type: "ul",
        items: [
          "Your preferred appointment date or time",
          "The consultation type and preferred consultation format",
          "Your booking and appointment history",
          "Other relevant administrative information",
        ],
      },
      { type: "h3", text: "D. Health and dietary information" },
      {
        type: "p",
        text: "Where necessary for nutrition services, we may collect:",
      },
      {
        type: "ul",
        items: [
          "medical and health history, and existing health conditions;",
          "dietary habits and preferences;",
          "food allergies and intolerances;",
          "nutritional concerns and lifestyle information relevant to nutrition care;",
          "information you provide through health and lifestyle questionnaires; and",
          "relevant medical or dietary documents that you supply.",
        ],
      },
      {
        type: "p",
        text: "Health information is sensitive personal information and requires appropriate protection. See section 4.",
      },
      { type: "h3", text: "E. Payment and medical aid information" },
      {
        type: "p",
        text: "Where relevant, this may include payment confirmations and transaction references, medical aid-related information supplied for administrative purposes, and information needed to process or verify payments. Our website forms do not ask you for card numbers or banking credentials.",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: [
          "{{Confirm how card payments are processed and whether the practice holds any card details}}",
        ],
      },
      { type: "h3", text: "F. Website usage information" },
      {
        type: "p",
        text: "Where applicable, technical information such as browser type, device information, IP address, pages visited and website interaction information may be recorded, together with cookie-related information (see section 10).",
      },
      {
        type: "notice",
        title: "To be verified",
        items: ["{{Confirm which technical information is actually collected, and by which hosting or analytics services}}"],
      },
    ],
  },
  {
    id: "how-we-collect-personal-information",
    title: "How We Collect Personal Information",
    blocks: [
      {
        type: "p",
        text: "Depending on how you deal with us, we may collect personal information through:",
      },
      {
        type: "ul",
        items: [
          "website contact forms;",
          "online booking forms;",
          "direct emails;",
          "telephone or WhatsApp communications, where these channels are used by the practice;",
          "health and lifestyle questionnaires;",
          "online consultations;",
          "in-person consultations;",
          "documents or information that you voluntarily provide; and",
          "website technologies, where applicable.",
        ],
      },
      {
        type: "p",
        text: "We collect information directly from you wherever possible. Where lawfully permitted, information may also come from another authorised source, such as a parent or guardian, or a healthcare professional involved in your care.",
      },
    ],
  },
  {
    id: "health-information",
    title: "Health Information and Sensitive Personal Information",
    navLabel: "Health Information",
    blocks: [
      {
        type: "p",
        text: "Nutrition consultations may require us to collect and process health-related information. We may use it to:",
      },
      {
        type: "ul",
        items: [
          "understand your nutrition needs;",
          "conduct relevant nutrition assessments;",
          "develop personalised nutrition recommendations;",
          "support consultation and follow-up arrangements;",
          "maintain appropriate client records; and",
          "provide continuity of nutrition care.",
        ],
      },
      {
        type: "p",
        text: "Health information receives additional protection under POPIA. We handle it with particular care and only where there is a lawful basis to do so.",
      },
      {
        type: "p",
        text: "Please do not send extensive medical records through our website’s contact or booking forms. If health documents are needed, your dietitian can discuss how to share them with you.",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: ["{{Confirm the secure method for receiving health documents from clients}}"],
      },
    ],
  },
  {
    id: "how-we-use-personal-information",
    title: "How We Use Personal Information",
    blocks: [
      { type: "p", text: "We use personal information for legitimate practice-related purposes, including:" },
      {
        type: "ul",
        items: [
          "responding to enquiries;",
          "processing appointment requests;",
          "confirming and managing appointments;",
          "arranging mobile consultation locations;",
          "providing online consultations;",
          "delivering nutrition services and preparing personalised nutrition guidance;",
          "communicating relevant appointment information;",
          "managing payments and administrative records;",
          "responding to client requests;",
          "maintaining records where required;",
          "meeting applicable legal and professional obligations; and",
          "improving the website and our services, where appropriate and lawfully permitted.",
        ],
      },
      {
        type: "p",
        text: "We do not use personal information for unrelated purposes without an appropriate lawful basis, and we do not sell your personal information.",
      },
    ],
  },
  {
    id: "lawful-processing",
    title: "Lawful Processing of Personal Information",
    navLabel: "Lawful Processing",
    blocks: [
      {
        type: "p",
        text: "We process personal information in accordance with the requirements of POPIA. Depending on the nature and purpose of the processing, this may rely on:",
      },
      {
        type: "ul",
        items: [
          "your consent;",
          "what is necessary to carry out a contract or to take steps at your request;",
          "compliance with a legal obligation;",
          "legitimate interests, where permitted; and",
          "other lawful grounds recognised under POPIA.",
        ],
      },
      {
        type: "p",
        text: "We aim to ensure that the information we collect is adequate, relevant and not excessive for its purpose.",
      },
    ],
  },
  {
    id: "sharing-information",
    title: "Sharing and Disclosure of Personal Information",
    navLabel: "Sharing Information",
    blocks: [
      {
        type: "p",
        text: "We do not share personal information indiscriminately. Where necessary and lawfully permitted, information may be shared with:",
      },
      {
        type: "ul",
        items: [
          "authorised service providers that support website hosting, maintenance or the delivery of form submissions;",
          "booking or communication service providers, where used;",
          "payment service providers, where used;",
          "medical aid administrators or other relevant parties, where necessary and appropriately authorised;",
          "healthcare professionals involved in your care, where appropriate and lawfully permitted; and",
          "regulatory authorities or other public bodies, where required by law.",
        ],
      },
      {
        type: "p",
        text: "Service providers should receive only the information needed for their authorised functions and should be subject to appropriate confidentiality and security obligations.",
      },
      {
        type: "notice",
        title: "To be verified by the practice",
        items: ["{{Hosting, booking, communication and payment service provider details to be verified}}"],
      },
    ],
  },
  {
    id: "storage-and-security",
    title: "Storage and Security of Personal Information",
    navLabel: "Storage and Security",
    blocks: [
      {
        type: "p",
        text: "We take reasonable and appropriate measures to protect personal information against unauthorised access, loss, misuse, unlawful disclosure, unauthorised alteration and destruction.",
      },
      {
        type: "p",
        text: "Depending on the systems we actually use, safeguards may include access controls, secure systems, confidentiality measures and other technical or organisational protections. No system can be guaranteed to be completely secure.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "Retention of Personal Information",
    navLabel: "Data Retention",
    blocks: [
      {
        type: "p",
        text: "We keep personal information only for as long as is reasonably necessary for the purpose for which it was collected, or as required or permitted by law. Retention may be affected by:",
      },
      {
        type: "ul",
        items: [
          "appointment administration;",
          "client records;",
          "financial and payment records;",
          "legal and regulatory obligations;",
          "dispute resolution; and",
          "professional recordkeeping requirements.",
        ],
      },
      {
        type: "p",
        text: "When information is no longer lawfully required, it will be securely deleted, destroyed or de-identified, where appropriate.",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: ["{{Retention periods to be confirmed against the practice’s recordkeeping obligations and procedures}}"],
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Website Technologies",
    navLabel: "Cookies and Website Technologies",
    blocks: [
      {
        type: "p",
        text: "Websites may use cookies or similar technologies to support functionality, remember preferences or understand how a site is used. This section applies only to technologies actually in use on our website.",
      },
      {
        type: "notice",
        title: "To be verified before publication",
        items: [
          "{{Confirm whether this website uses cookies, analytics or other tracking tools. If it does, describe each one and its purpose here, with a link to the provider’s information. If none are used, say so clearly.}}",
        ],
      },
    ],
  },
  {
    id: "childrens-information",
    title: "Children’s Personal Information",
    navLabel: "Children’s Personal Information",
    blocks: [
      {
        type: "p",
        text: "Because we provide maternal, infant and child nutrition services, we may process information relating to children.",
      },
      {
        type: "ul",
        items: [
          "Children’s personal information receives special protection under POPIA.",
          "We handle it with appropriate care and safeguards.",
          "Where required, we will obtain consent or authorisation from a competent person.",
          "We process it only for lawful and appropriate purposes.",
          "Parents or lawful guardians may provide relevant information and help manage consultations.",
        ],
      },
    ],
  },
  {
    id: "online-and-mobile-consultations",
    title: "Online and Mobile Consultations",
    blocks: [
      { type: "h3", text: "Mobile consultations" },
      {
        type: "ul",
        items: [
          "We accept bookings across Pretoria and Johannesburg, Gauteng.",
          "Consultation locations are agreed with you. You provide your preferred location and suburb, and the practice reviews and confirms it.",
          "Your location information is used for appointment coordination and relevant service delivery.",
        ],
      },
      { type: "h3", text: "Online consultations" },
      {
        type: "p",
        text: "Personal information may be processed through the communication technologies used for remote consultations. Information shared during a consultation is handled in accordance with applicable privacy requirements.",
      },
    ],
  },
  {
    id: "your-privacy-rights",
    title: "Your Privacy Rights",
    blocks: [
      { type: "p", text: "Under POPIA, and subject to applicable legal conditions, you may have the right to:" },
      {
        type: "ul",
        items: [
          "be notified when your personal information is collected;",
          "request access to your personal information;",
          "request correction or deletion of information that is inaccurate, irrelevant, excessive, out of date or unlawfully obtained, where applicable;",
          "object to certain processing, where the law permits;",
          "withdraw your consent, where processing is based on consent;",
          "lodge a complaint with the Information Regulator; and",
          "exercise other rights that apply under POPIA.",
        ],
      },
      {
        type: "p",
        text: `You can submit a request through our [Contact Us page](${ROUTES.contact}). We handle requests subject to legal requirements and applicable exceptions, so we cannot promise that every request will be granted. You may also have rights of access to records under the Promotion of Access to Information Act 2 of 2000 (PAIA).`,
      },
      {
        type: "p",
        text: "You may contact the Information Regulator of South Africa at [inforegulator.org.za](https://inforegulator.org.za/).",
      },
      {
        type: "notice",
        title: "To be confirmed by the practice",
        items: ["{{Information Officer contact details to be confirmed}}"],
      },
    ],
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites and External Services",
    navLabel: "Third-Party Websites",
    blocks: [
      {
        type: "p",
        text: "Our website may link to external websites. They have their own privacy practices, and we do not control the privacy policies of independent third parties. Please review the privacy notices of any external website or service you use.",
      },
    ],
  },
  {
    id: "security-incidents",
    title: "Personal Information Security Incidents",
    navLabel: "Security Incidents",
    blocks: [
      {
        type: "p",
        text: "If a security compromise involving personal information occurs, we will respond in accordance with applicable POPIA requirements. Where required, we will notify the affected individuals and the Information Regulator.",
      },
    ],
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Privacy Policy",
    navLabel: "Changes to This Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy when our services, systems or legal obligations change. The latest version will be published on this page with a revised “last updated” date. Please review it from time to time.",
      },
    ],
  },
  {
    id: "contact-us-about-privacy",
    title: "Contact Us About Privacy",
    navLabel: "Contact Us About Privacy",
    blocks: [
      {
        type: "p",
        text: "If you have questions about this Privacy Policy, would like to access or correct your personal information, or wish to raise a privacy concern, please contact Kulungile through our Contact Us page.",
      },
      { type: "button", label: "Contact Us", href: ROUTES.contact },
    ],
  },
];