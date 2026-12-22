import type { Metadata } from "next";
import { SponsorView } from "@/components/sponsor/sponsor-view";

export const metadata: Metadata = {
  title: "Sponsor - Intense UI",
  description:
    "Sponsor Intense UI and back the open-source engineering of fluid spring physics and zero-bloat web interfaces.",
  alternates: {
    canonical: "/sponsor",
  },
};

export default function SponsorPage() {
  return <SponsorView />;
}
