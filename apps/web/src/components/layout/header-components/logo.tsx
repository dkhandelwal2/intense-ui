"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { APP_ROUTES } from "@/config/routes";
import { LogoProps } from "./types";

/**
 * Standard brand Logo component for Intense UI
 */
export function Logo({ className, imageClassName, onClick }: LogoProps) {
  return (
    <Link
      href={APP_ROUTES.HOME}
      onClick={onClick}
      className={cn("flex items-center group shrink-0", className)}
      title="Intense UI"
    >
      {/* Light mode: dark logo image */}
      <Image
        src="/logo-light.webp"
        alt="Intense UI"
        width={98}
        height={28}
        className={cn(
          "h-6 w-[84px] sm:h-7 sm:w-[98px] aspect-[7/2] object-contain dark:hidden transition-transform duration-200 group-hover:scale-[1.02]",
          imageClassName
        )}
        priority
        unoptimized
      />
      {/* Dark mode: light/white logo image */}
      <Image
        src="/logo-dark.webp"
        alt="Intense UI"
        width={98}
        height={28}
        className={cn(
          "h-6 w-[84px] sm:h-7 sm:w-[98px] aspect-[7/2] object-contain hidden dark:block transition-transform duration-200 group-hover:scale-[1.02]",
          imageClassName
        )}
        priority
        unoptimized
      />
    </Link>
  );
}
