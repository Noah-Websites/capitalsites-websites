/**
 * A short note, in this browser tab only, that a form was sent and whether the thank-you page was reached. It lets
 * the form say so if the visitor comes back to it, instead of inviting the same message twice.
 *
 * Until then it also keeps what was typed, because browsers don't reliably keep it after a failed send. That copy never
 * leaves the tab. It's deleted when the thank-you page is reached, when the tab closes, or once it's 30 minutes old and
 * any page with a form is opened.
 */
const KEY = "cs-form-sent-v1";
const TTL_MS = 30 * 60 * 1000;

export type Draft = Record<string, string>;
/** `page` is the address the form was sent from, after the "?": another link may ask for another service. */
export type SentNote = { form: string; confirmed: boolean; draft?: Draft; page?: string };

export function noteSending(form: string, draft: Draft) {
  write({ form, confirmed: false, draft, page: window.location.search, at: Date.now() });
}

/** The thank-you page was reached, so the form service accepted the message. */
export function noteConfirmed() {
  const n = readSent();
  if (n) write({ form: n.form, confirmed: true, at: Date.now() });
}

export function readSent(): SentNote | null {
  try {
    const v = JSON.parse(window.sessionStorage.getItem(KEY) || "null") as { form?: unknown; confirmed?: unknown; at?: unknown; draft?: unknown; page?: unknown } | null;
    if (!v) return null;
    if (typeof v.form !== "string" || typeof v.at !== "number" || Date.now() - v.at > TTL_MS) {
      window.sessionStorage.removeItem(KEY);
      return null;
    }
    const typed = Object.entries(v.draft && typeof v.draft === "object" ? v.draft : {}).filter((e): e is [string, string] => typeof e[1] === "string");
    return { form: v.form, confirmed: v.confirmed === true, ...(typed.length ? { draft: Object.fromEntries(typed) } : {}), ...(typeof v.page === "string" ? { page: v.page } : {}) };
  } catch {
    return null;
  }
}

function write(v: SentNote & { at: number }) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* storage blocked: the form works the same, without the reminder */
  }
}
