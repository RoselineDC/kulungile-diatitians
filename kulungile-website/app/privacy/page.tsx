import type { Metadata } from "next";
import LegalDocument from "@/components/legal/LegalDocument";
import {
  PRIVACY_DRAFT_NOTICE,
  PRIVACY_LAST_UPDATED,
  PRIVACY_SECTIONS,
} from "@/components/legal/privacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Kulungile Dietitians",
  description:
    "Learn how Kulungile – It Is Well Dietitians collects, uses and protects personal information in accordance with South African privacy requirements.",
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      label="Privacy & Data Protection"
      title="Privacy Policy"
      intro="At Kulungile – It Is Well Dietitians, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, share and safeguard your information when you visit our website, contact our practice, request an appointment or receive our nutrition services."
      lastUpdated={PRIVACY_LAST_UPDATED}
      draftNotice={PRIVACY_DRAFT_NOTICE}
      sections={PRIVACY_SECTIONS}
    />
  );
}