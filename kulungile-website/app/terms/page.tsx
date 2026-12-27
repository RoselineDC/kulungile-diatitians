import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";
import {
  TERMS_DRAFT_NOTICE,
  TERMS_LAST_UPDATED,
  TERMS_SECTIONS,
} from "@/components/legal/termsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | Kulungile Dietitians",
  description:
    "Read the Terms & Conditions for using the Kulungile – It Is Well Dietitians website and booking nutrition consultations.",
};

export default function TermsPage() {
  return (
    <LegalDocument
      label="Legal Information"
      title="Terms & Conditions"
      intro="These Terms & Conditions explain the terms under which you may access and use the Kulungile – It Is Well Dietitians website and engage with our nutrition services. Please read them carefully before using our website or requesting an appointment."
      lastUpdated={TERMS_LAST_UPDATED}
      draftNotice={TERMS_DRAFT_NOTICE}
      sections={TERMS_SECTIONS}
    />
  );
}