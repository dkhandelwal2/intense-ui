import type { Metadata } from "next";
import { LegalDocument } from "@/components/layout/legal-document";
import { PRIVACY_POLICY_DOC } from "@/config/legal-docs";

export const metadata: Metadata = {
  title: "Privacy Policy - Intense UI",
  description:
    "Intense UI Privacy Policy: zero component telemetry, local browser preferences, optional newsletter and API demo disclosures.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return <LegalDocument doc={PRIVACY_POLICY_DOC} />;
}
