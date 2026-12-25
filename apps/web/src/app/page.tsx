import type { Metadata } from "next";
import {
  HomeHero,
  HomePlayroom,
  HomeComponentWall,
  HomeKineticPillars,
  HomeSponsorSlots,
  HomeCta,
} from "@/components/home";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="relative w-full">
      <HomeHero />
      <div className="relative z-10 -mt-[28svh] bg-background sm:-mt-[32svh]">
        <HomePlayroom />
        <HomeKineticPillars />
        <HomeComponentWall />
        <HomeSponsorSlots />
        <HomeCta />
      </div>
    </div>
  );
}
