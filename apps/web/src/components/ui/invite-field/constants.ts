import type { MemberRole, TeamMember } from "./types";

export const DIVERSE_GRADIENTS = [
  "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
  "linear-gradient(135deg, #34d399 0%, #059669 100%)",
  "linear-gradient(135deg, #fb7185 0%, #e11d48 100%)",
  "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)",
  "linear-gradient(135deg, #22d3ee 0%, #0284c7 100%)",
  "linear-gradient(135deg, #818cf8 0%, #4f46e5 100%)",
  "linear-gradient(135deg, #c084fc 0%, #7c3aed 100%)",
  "linear-gradient(135deg, #f472b6 0%, #db2777 100%)",
] as const;

export const DEFAULT_ROLES: readonly MemberRole[] = ["Member", "Admin", "Viewer"];

export const DEFAULT_MEMBERS: readonly TeamMember[] = [
  {
    id: "rohan-mehta",
    name: "Rohan Mehta",
    email: "rohan@intenseui.dev",
    role: "Admin",
    gradient: DIVERSE_GRADIENTS[0],
  },
  {
    id: "clara-lindholm",
    name: "Clara Lindholm",
    email: "clara@craftlabs.io",
    role: "Member",
    gradient: DIVERSE_GRADIENTS[1],
  },
  {
    id: "dev-kapoor",
    name: "Dev Kapoor",
    email: "dev@pixelworks.co",
    role: "Viewer",
    gradient: DIVERSE_GRADIENTS[2],
  },
];

export const EMAIL_REGEX =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9._+-]{0,62}[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,12}$/;

const VALID_GENERIC_TLDS = new Set([
  "com",
  "org",
  "net",
  "edu",
  "gov",
  "mil",
  "int",
  "io",
  "dev",
  "app",
  "ai",
  "co",
  "me",
  "info",
  "biz",
  "name",
  "pro",
  "xyz",
  "tech",
  "design",
  "studio",
  "cloud",
  "site",
  "online",
  "store",
  "agency",
  "digital",
  "media",
  "works",
  "space",
  "live",
  "email",
  "club",
  "team",
  "hq",
  "gg",
  "sh",
  "tv",
  "fm",
]);

const PRIMARY_GTLDS = new Set(["com", "org", "net", "edu", "gov"]);

export function isValidEmail(raw: string): boolean {
  const email = raw.trim();
  if (!email || email.length > 254 || email.includes("..")) return false;
  if (!EMAIL_REGEX.test(email)) return false;

  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  const labels = domain.split(".");
  if (labels.length < 2) return false;

  const tld = labels[labels.length - 1];
  const isTwoLetterCcTld = /^[a-z]{2}$/.test(tld);
  if (!isTwoLetterCcTld && !VALID_GENERIC_TLDS.has(tld)) {
    return false;
  }

  // Reject malformed multi-TLD typos like "gmail.com.cksj" while allowing "example.com.au"
  if (labels.length >= 3) {
    const secondLast = labels[labels.length - 2];
    if (PRIMARY_GTLDS.has(secondLast) && !isTwoLetterCcTld) {
      return false;
    }
  }

  return true;
}

export const CAPSULE_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const AVATAR_LAUNCH_SPRING = {
  type: "spring" as const,
  stiffness: 350,
  damping: 28,
  mass: 0.85,
};

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function deriveNameFromEmail(email: string): string {
  const handle = email.split("@")[0] ?? "Teammate";
  const words = handle
    .split(/[._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  return words.length > 0 ? words.join(" ") : "Teammate";
}

export function pickGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return DIVERSE_GRADIENTS[hash % DIVERSE_GRADIENTS.length];
}
