import type { Metadata } from "next";
import { LegalDocument } from "@/components/layout/legal-document";
import { TERMS_AND_CONDITIONS_DOC } from "@/config/legal-docs";

export const metadata: Metadata = {
  title: "Terms and Conditions - Intense UI",
  description:
    "Intense UI Terms and Conditions, permissive MIT open-source license, commercial usage rights, and registry guidelines.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return <LegalDocument doc={TERMS_AND_CONDITIONS_DOC} />;
}
