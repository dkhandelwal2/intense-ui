import type { RevealCopyGroup } from "./types";

interface BuildRevealGroupsOptions {
  visibleStart: number;
  visibleEnd: number;
  groupSize: number;
  maskChar: string;
}

/**
 * Splits a sensitive value into visual groups with mask metadata
 * while preserving exact character positions so reveal animations
 * never cause horizontal layout shift.
 */
export function buildRevealGroups(
  value: string,
  { visibleStart, visibleEnd, groupSize, maskChar }: BuildRevealGroupsOptions
): RevealCopyGroup[] {
  const compact = value.replace(/\s+/g, "");
  if (!compact) return [];

  const total = compact.length;
  const startCount = Math.max(0, Math.min(visibleStart, total));
  const endCount = Math.max(0, Math.min(visibleEnd, total - startCount));
  const maskCharUnit = maskChar ? maskChar.charAt(0) : "x";

  const groups: RevealCopyGroup[] = [];
  const step = groupSize > 0 ? groupSize : total;
  const maskEnd = total - endCount;

  let chars = "";
  let maskedChars = "";
  let isMaskedFlags: boolean[] = [];
  let hasMasked = false;

  for (let i = 0; i < total; i += 1) {
    const char = compact[i];
    const isMasked = i >= startCount && i < maskEnd;

    chars += char;
    isMaskedFlags.push(isMasked);
    if (isMasked) {
      hasMasked = true;
      maskedChars += maskCharUnit;
    } else {
      maskedChars += char;
    }

    const isGroupEnd = (i + 1) % step === 0 || i === total - 1;
    if (isGroupEnd) {
      groups.push({ chars, maskedChars, hasMasked, isMaskedFlags });
      chars = "";
      maskedChars = "";
      isMaskedFlags = [];
      hasMasked = false;
    }
  }

  return groups;
}

/**
 * Copies text to the clipboard using the async Clipboard API with a
 * safe textarea fallback for older or non-HTTPS environments.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy fallback below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
