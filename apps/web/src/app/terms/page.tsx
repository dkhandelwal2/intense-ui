import type { Metadata } from "next";
import { LegalComingSoon } from "@/components/layout/legal-coming-soon";

export const metadata: Metadata = {
  title: "Terms and Conditions - Intense UI",
  description:
    "Intense UI Terms and Conditions, permissive MIT open-source license, and commercial software usage guidelines.",
};

export default function TermsPage() {
  return <LegalComingSoon type="terms" />;
}
