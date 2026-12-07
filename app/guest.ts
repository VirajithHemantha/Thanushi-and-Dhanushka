// Guest-name logic shared by the /admin link generator and the personalised /[guest] page.

import { invitation } from "./data";

export const PREFIXES = [
  { key: "mr", label: "Mr." },
  { key: "mrs", label: "Mrs." },
  { key: "miss", label: "Miss" },
  { key: "mr-mrs", label: "Mr. & Mrs." },
  { key: "family", label: "Family" },
  { key: "dear", label: "Dear" },
] as const;

export type PrefixKey = (typeof PREFIXES)[number]["key"];

const MAX_NAME = 80;

export const isPrefixKey = (v: unknown): v is PrefixKey => PREFIXES.some((p) => p.key === v);

/** Collapse whitespace and cap the length so a URL can't inject anything odd. */
export const cleanName = (name: string) => name.replace(/\s+/g, " ").trim().slice(0, MAX_NAME);

/**
 * "Mr." + "Sanjaya" → "Mr. Sanjaya", "Family" + "Sanjaya" → "Sanjaya and Family".
 * "Dear" adds nothing here: the greeting itself already says "Dear".
 */
export function displayName(prefix: PrefixKey, name: string): string {
  const n = cleanName(name);
  if (!n) return "";
  switch (prefix) {
    case "mr":
      return `Mr. ${n}`;
    case "mrs":
      return `Mrs. ${n}`;
    case "miss":
      return `Miss ${n}`;
    case "mr-mrs":
      return `Mr. & Mrs. ${n}`;
    case "family":
      return `${n} and Family`;
    case "dear":
      return n;
  }
}

/** Path for a guest: /{guestName}, plus ?p={prefix} unless the prefix is "Dear". */
export function guestPath(prefix: PrefixKey, name: string): string {
  const path = `/${encodeURIComponent(cleanName(name))}`;
  return prefix === "dear" ? path : `${path}?p=${prefix}`;
}

/** Reverse of guestPath, for the /[guest] page. Returns "" for anything unusable. */
export function displayNameFromUrl(segment: string, prefix: string | string[] | undefined): string {
  let name = segment;
  try {
    name = decodeURIComponent(segment);
  } catch {
    // already decoded, or malformed — use as-is
  }
  const p = Array.isArray(prefix) ? prefix[0] : prefix;
  return displayName(isPrefixKey(p) ? p : "dear", name);
}

export function invitationMessage(name: string, link: string): string {
  return `Dear ${name} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${invitation.groom} & ${invitation.bride}`;
}
