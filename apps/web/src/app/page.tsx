import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HomeHero } from "@/components/home/home-hero";

const HomePlayroom = dynamic(() =>
  import("@/components/home/home-playroom").then((mod) => mod.HomePlayroom)
);
const HomeKineticPillars = dynamic(() =>
  import("@/components/home/home-kinetic-pillars").then(
    (mod) => mod.HomeKineticPillars
  )
);
const HomeComponentWall = dynamic(() =>
  import("@/components/home/home-component-wall").then(
    (mod) => mod.HomeComponentWall
  )
);
const HomeSponsorSlots = dynamic(() =>
  import("@/components/home/home-sponsor-slots").then(
    (mod) => mod.HomeSponsorSlots
  )
);
const HomeCta = dynamic(() =>
  import("@/components/home/home-cta").then((mod) => mod.HomeCta)
);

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
