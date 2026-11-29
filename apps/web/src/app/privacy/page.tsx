import type { Metadata } from "next";
import { LegalComingSoon } from "@/components/layout/legal-coming-soon";

export const metadata: Metadata = {
  title: "Privacy Policy - Intense UI",
  description:
    "Intense UI Privacy Policy details and data sovereignty commitments. Zero telemetry, completely open-source.",
};

export default function PrivacyPage() {
  return <LegalComingSoon type="privacy" />;
}
