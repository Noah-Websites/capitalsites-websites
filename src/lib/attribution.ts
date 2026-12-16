/**
 * Lead attribution: which ad or link brought an enquiry. Not analytics: nothing here is sent to Google or
 * anywhere else, so it doesn't depend on the Google Analytics choice (see src/lib/analytics.ts).
 *
 * - Reads only five campaign tags from the address the visitor arrives on: utm_source, utm_medium,
 *   utm_campaign, utm_content and utm_term. Everything else in the address is ignored, including Meta's
 *   fbclid and Google's gclid click IDs, which can identify a person.
 * - Values are cut down to plain text (letters, numbers, spaces and - _ . , + | ( )), capped at 100
 *   characters, and dropped entirely if they look like an email address.
 * - Kept in this browser tab's sessionStorage so they survive moving between pages: gone when the tab closes,
 *   and after 7 days at most. No cookie. A newer tagged link replaces older tags; untagged pages leave them.
 * - The contact, audit and assessment forms add them to the enquiry as hidden fields, only when there are some,
 *   and only if the visitor sends the form.
 * - If the visitor opens our Calendly booking link, they're added to that link at the moment of the click.
 */
export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

export const ATTRIBUTION_STORAGE_KEY = "cs-attribution-v1";
export const MAX_VALUE_LENGTH = 100;
export const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const NOT_PLAIN = /[^\p{L}\p{M}\p{N} _.,+|()-]+/gu;

/** One tag value as plain text, or null if it is empty, not a string or looks like an email address. */
export function cleanValue(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const v = raw.normalize("NFKC");
  if (v.includes("@") || /%40/i.test(v)) return null;
  const plain = v.replace(NOT_PLAIN, " ").replace(/\s+/g, " ").trim().slice(0, MAX_VALUE_LENGTH).trim();
  return plain || null;
}

function cleanAll(get: (key: AttributionKey) => unknown): Attribution {
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = cleanValue(get(key));
    if (v) out[key] = v;
  }
  return out;
}

export const hasAttribution = (a: Attribution) => ATTRIBUTION_KEYS.some((k) => !!a[k]);

/** The campaign tags in a query string such as "?utm_source=facebook&fbclid=...". */
export function parseAttribution(search: string): Attribution {
  const params = new URLSearchParams(search);
  return cleanAll((key) => params.get(key));
}

/** Tags kept earlier in this tab, re-checked on the way out; {} if none, expired or storage is blocked. */
export function readAttribution(now = Date.now()): Attribution {
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return {};
    const v: unknown = JSON.parse(raw);
    const at = v && typeof v === "object" ? (v as { at?: unknown }).at : undefined;
    if (typeof at !== "number" || now - at > MAX_AGE_MS || at > now + 60_000) {
      window.sessionStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
      return {};
    }
    return cleanAll((key) => (v as Record<string, unknown>)[key]);
  } catch {
    return {};
  }
}

/**
 * Keeps any campaign tags in the current address and returns the tags that apply to this tab. Safe to call
 * on every page; with storage blocked, tags in the current address still apply to this page.
 */
export function captureAttribution(search = window.location.search, now = Date.now()): Attribution {
  const fresh = parseAttribution(search);
  if (!hasAttribution(fresh)) return readAttribution(now);
  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify({ ...fresh, at: now }));
  } catch {
    /* storage blocked: nothing kept for later pages */
  }
  return fresh;
}

const isCalendly = (u: URL) => u.protocol === "https:" && u.hostname === "calendly.com";

/**
 * A Calendly booking link with this tab's campaign tags added, so a booked call shows which ad or link it came
 * from (Calendly keeps the five utm_ tags with the booking). Any other link, or a visit without tags, is unchanged.
 */
export function withAttribution(href: string, a: Attribution): string {
  let u: URL;
  try {
    u = new URL(href);
  } catch {
    return href;
  }
  if (!isCalendly(u) || !hasAttribution(a)) return href;
  for (const k of ATTRIBUTION_KEYS) if (a[k]) u.searchParams.set(k, a[k]!);
  return u.toString();
}
