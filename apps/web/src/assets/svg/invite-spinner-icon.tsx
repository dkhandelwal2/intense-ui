import React from "react";
import { cn } from "@/lib/utils";

export interface InviteSpinnerIconProps {
  readonly className?: string;
}

export function InviteSpinnerIcon({ className }: InviteSpinnerIconProps) {
  return (
    <svg
      className={cn("h-3.5 w-3.5 animate-spin text-white", className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
