import React from "react";
import { GithubIcon } from "./social-icons";

interface BrandLogoProps extends React.SVGProps<SVGSVGElement> {
  readonly className?: string;
}

export function RaycastLogo({ className = "w-4 h-4", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5.75 15.17 2.1 11.52l1.28-1.28 2.37 2.37v2.56Zm2.51 2.51H5.7l-2.37-2.37L2.05 16.6l3.65 3.65h2.56v-2.57Zm13.4-6.32-8.02-8.02a1.81 1.81 0 0 0-2.56 0L9.8 4.62l1.28 1.28 1.28-1.28 7.66 7.66-7.66 7.66-1.28-1.28-1.28 1.28 1.28 1.28c.71.71 1.85.71 2.56 0l8.02-8.02c.7-.71.7-1.85 0-2.56ZM14.44 12l-2.08-2.08L10.28 12l2.08 2.08L14.44 12ZM5.75 8.83h2.51V6.26L4.61 2.61 3.33 3.89l2.42 2.42v2.52Z"
        fill="#FF6363"
      />
    </svg>
  );
}

export function LinearLogo({ className = "w-4 h-4", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M1.22541 61.5228c-.2225-.9485.90748-1.5459 1.59638-.857L39.3342 97.1782c.6889.6889.0915 1.8189-.857 1.5964C20.0515 94.4522 5.54779 79.9485 1.22541 61.5228ZM.00189135 46.8891c-.01764375.2833.08887215.5599.28957165.7606L52.3503 99.7085c.2007.2007.4773.3075.7606.2896 2.3692-.1476 4.6938-.46 6.9624-.9259.7645-.157 1.0301-1.0963.4782-1.6481L2.57595 39.4485c-.55186-.5519-1.49117-.2863-1.648174.4782-.465915 2.2686-.77832 4.5932-.92588465 6.9624ZM4.21093 29.7054c-.16649.3738-.08169.8106.20765 1.1l64.77602 64.776c.2894.2894.7262.3742 1.1.2077 1.7861-.7956 3.5171-1.6927 5.1855-2.684.5521-.328.6373-1.0867.1832-1.5407L8.43566 24.3367c-.45409-.4541-1.21271-.3689-1.54074.1832-.99132 1.6684-1.88843 3.3994-2.68399 5.1855ZM12.6587 18.074c-.3701-.3701-.393-.9637-.0443-1.3541C21.7795 6.45931 35.1114 0 49.9519 0 77.5927 0 100 22.4073 100 50.0481c0 14.8405-6.4593 28.1724-16.7199 37.3375-.3903.3487-.984.3258-1.3542-.0443L12.6587 18.074Z"
        fill="#5E6AD2"
      />
    </svg>
  );
}

export function SupabaseLogo({ className = "w-4 h-4", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 109 113"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
        fill="#3ECF8E"
      />
      <path
        d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"
        fill="#249361"
      />
    </svg>
  );
}

export function VercelLogo({ className = "w-4 h-4", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3 2 20.5h20L12 3Z" />
    </svg>
  );
}

export function FramerLogo({ className = "w-4 h-4", ...props }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 2h16v6.667h-8L4 2Zm0 6.667h8l8 6.666H4V8.667Zm0 6.666h8V22l-8-6.667Z" />
    </svg>
  );
}

/**
 * Returns the authentic SVG brand logo for recognized sponsors, or null for custom names.
 */
export function getSponsorBrandLogo(
  brandName: string,
  className = "w-4 h-4"
): React.ReactNode | null {
  const normalized = brandName.trim().toLowerCase();
  if (!normalized) return null;

  if (normalized === "raycast") return <RaycastLogo className={className} />;
  if (normalized === "linear") return <LinearLogo className={className} />;
  if (normalized === "supabase") return <SupabaseLogo className={className} />;
  if (normalized === "vercel") return <VercelLogo className={className} />;
  if (normalized === "framer") return <FramerLogo className={className} />;
  if (normalized === "github") return <GithubIcon className={className} />;

  return null;
}
