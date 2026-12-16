/**
 * Unit tests for src/lib/attribution.ts (campaign tags for the contact form). No dependencies:
 *
 *   node --test scripts/qa/attribution.test.mjs
 *
 * Needs Node 22.18+ or 23.6+ (TypeScript type stripping), like check-prices.mjs.
 */
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  ATTRIBUTION_STORAGE_KEY,
  MAX_AGE_MS,
  MAX_VALUE_LENGTH,
  captureAttribution,
  cleanValue,
  parseAttribution,
  readAttribution,
  withAttribution,
} from "../../src/lib/attribution.ts";

/** A sessionStorage stand-in; `blocked` makes every call throw, as in some private modes. */
function fakeStorage() {
  const m = new Map();
  return {
    blocked: false,
    getItem(k) {
      if (this.blocked) throw new Error("blocked");
      return m.has(k) ? m.get(k) : null;
    },
    setItem(k, v) {
      if (this.blocked) throw new Error("blocked");
      m.set(k, String(v));
    },
    removeItem(k) {
      if (this.blocked) throw new Error("blocked");
      m.delete(k);
    },
    raw: m,
  };
}

let store;
beforeEach(() => {
  store = fakeStorage();
  globalThis.window = { sessionStorage: store, location: { search: "" } };
});

const META =
  "?service=fix&utm_source=facebook&utm_medium=paid_social&utm_campaign=Website%20Fix%20Dec%202026&utm_content=Ad%20A%20-%20before%2Fafter&utm_term=Ottawa%2025km&utm_id=120212345678901234&fbclid=IwAR0abc123";

test("keeps exactly the five utm_ keys; fbclid, gclid, utm_id and anything else are ignored", () => {
  const a = parseAttribution(META + "&gclid=xyz&email=someone&name=Pat");
  assert.deepEqual(a, {
    utm_source: "facebook",
    utm_medium: "paid_social",
    utm_campaign: "Website Fix Dec 2026",
    utm_content: "Ad A - before after",
    utm_term: "Ottawa 25km",
  });
});

test("no tags, empty tags and wrong-case keys give nothing", () => {
  assert.deepEqual(parseAttribution(""), {});
  assert.deepEqual(parseAttribution("?service=fix"), {});
  assert.deepEqual(parseAttribution("?utm_source=&utm_medium=%20%20&utm_campaign=%3C%3E"), {});
  assert.deepEqual(parseAttribution("?UTM_SOURCE=facebook&Utm_Medium=paid"), {});
});

test("the first value wins when a key repeats", () => {
  assert.deepEqual(parseAttribution("?utm_source=facebook&utm_source=instagram"), { utm_source: "facebook" });
});

test("anything that looks like an email address is dropped, however it is written", () => {
  for (const v of ["pat@example.com", "pat%40example.com", "pat＠example.com", "pat﹫example.com", "x@"]) {
    assert.equal(cleanValue(v), null, v);
  }
  assert.deepEqual(parseAttribution("?utm_source=facebook&utm_term=pat%40example.com"), { utm_source: "facebook" });
  assert.deepEqual(parseAttribution("?utm_term=pat%2540example.com"), {});
});

test("plain text only: markup, URLs, quotes and control characters are reduced to words", () => {
  assert.equal(cleanValue("<script>alert(1)</script>"), "script alert(1) script");
  assert.equal(cleanValue('"><img src=x onerror=alert(1)>'), "img src x onerror alert(1)");
  assert.equal(cleanValue("https://evil.example/login?x=1"), "https evil.example login x 1");
  assert.equal(cleanValue("line1\r\nline2\tend\u0000"), "line1 line2 end");
  assert.equal(cleanValue("  lots   of   space  "), "lots of space");
  assert.equal(cleanValue("Fix | Plan (Dec), v2.1 + 3_a-b"), "Fix | Plan (Dec), v2.1 + 3_a-b");
});

test("letters with accents and other scripts stay; emoji go; full-width letters are normalised", () => {
  assert.equal(cleanValue("Décembre Québec"), "Décembre Québec");
  assert.equal(cleanValue("Décembre"), "Décembre");
  assert.equal(cleanValue("🎄 Holiday 🎄"), "Holiday");
  assert.equal(cleanValue("ＦＢ"), "FB");
  assert.equal(cleanValue("120212345678901234"), "120212345678901234");
});

test(`values are capped at ${MAX_VALUE_LENGTH} characters`, () => {
  const v = cleanValue("a".repeat(5000));
  assert.equal(v.length, MAX_VALUE_LENGTH);
  assert.equal(cleanValue("word ".repeat(40)).length <= MAX_VALUE_LENGTH, true);
  assert.equal(cleanValue("word ".repeat(40)).endsWith(" "), false);
});

test("non-strings are rejected", () => {
  for (const v of [null, undefined, 42, {}, ["facebook"], true]) assert.equal(cleanValue(v), null);
});

test("capture stores tags for later pages in this tab; untagged pages keep them", () => {
  const t = 1_800_000_000_000;
  assert.equal(captureAttribution(META, t).utm_source, "facebook");
  const saved = JSON.parse(store.raw.get(ATTRIBUTION_STORAGE_KEY));
  assert.deepEqual(Object.keys(saved).sort(), ["at", "utm_campaign", "utm_content", "utm_medium", "utm_source", "utm_term"]);
  assert.equal(JSON.stringify(saved).includes("IwAR0abc123"), false, "fbclid never stored");
  assert.equal(captureAttribution("?service=plan", t + 1000).utm_campaign, "Website Fix Dec 2026");
  assert.equal(captureAttribution("", t + 2000).utm_term, "Ottawa 25km");
});

test("a newer tagged link replaces the old tags completely (no mixing of campaigns)", () => {
  captureAttribution(META, 1000);
  assert.deepEqual(captureAttribution("?utm_source=newsletter", 2000), { utm_source: "newsletter" });
  assert.deepEqual(readAttribution(3000), { utm_source: "newsletter" });
});

test(`tags expire after ${MAX_AGE_MS / 86400000} days and are removed`, () => {
  captureAttribution(META, 0);
  assert.equal(readAttribution(MAX_AGE_MS).utm_source, "facebook");
  assert.deepEqual(readAttribution(MAX_AGE_MS + 1), {});
  assert.equal(store.raw.has(ATTRIBUTION_STORAGE_KEY), false);
});

test("a stored copy that was edited or broken is re-checked or ignored", () => {
  const now = 5_000_000;
  store.raw.set(ATTRIBUTION_STORAGE_KEY, JSON.stringify({ utm_source: "<b>fb</b>", utm_term: "pat@example.com", email: "x", fbclid: "y", at: now }));
  assert.deepEqual(readAttribution(now), { utm_source: "b fb b" });
  for (const bad of ["not json", "null", "[]", '"text"', JSON.stringify({ utm_source: "fb" }), JSON.stringify({ utm_source: "fb", at: "1" })]) {
    store.raw.set(ATTRIBUTION_STORAGE_KEY, bad);
    assert.deepEqual(readAttribution(now), {}, bad);
  }
  store.raw.set(ATTRIBUTION_STORAGE_KEY, JSON.stringify({ utm_source: "fb", at: now + 3_600_000 }));
  assert.deepEqual(readAttribution(now), {}, "timestamp from the future");
});

test("with storage blocked, tags in the current address still apply; nothing throws", () => {
  store.blocked = true;
  assert.equal(captureAttribution(META, 1).utm_source, "facebook");
  assert.deepEqual(captureAttribution("", 2), {});
  assert.deepEqual(readAttribution(3), {});
});

test("with no window.sessionStorage at all, nothing throws", () => {
  globalThis.window = { location: { search: META } };
  assert.equal(captureAttribution().utm_medium, "paid_social");
  assert.deepEqual(readAttribution(), {});
});

test("withAttribution tags only our Calendly links, and only when there are tags", () => {
  const cal = "https://calendly.com/capitalsitesottawa/website-consult";
  const tags = { utm_source: "google", utm_campaign: "Website Plan" };
  const tagged = new URL(withAttribution(cal, tags));
  assert.equal(tagged.origin + tagged.pathname, cal);
  assert.deepEqual(Object.fromEntries(tagged.searchParams), tags);
  assert.equal(withAttribution(withAttribution(cal, tags), tags), tagged.toString(), "opening twice adds nothing");
  assert.equal(withAttribution(cal, {}), cal);
  for (const other of ["https://calendly.com.evil.example/x", "http://calendly.com/x", "https://example.com/", "/contact", "mailto:a@b.ca"])
    assert.equal(withAttribution(other, tags), other);
});
