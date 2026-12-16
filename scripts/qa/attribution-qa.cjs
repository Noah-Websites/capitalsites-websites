/**
 * Lead attribution QA: campaign tags (utm_*) on the contact form, with analytics allowed, declined and
 * undecided, with and without tags, across pages, and through the Meta campaign's destination URL.
 * FormSubmit is stubbed (nothing is sent) and every Google Analytics hit is intercepted and answered
 * locally, so nothing reaches the GA property.
 *
 * Needs a build that allows analytics on localhost:
 *   NEXT_PUBLIC_ANALYTICS_HOSTS=localhost npm run build && npx next start -p 3100
 *   NODE_PATH=<playwright + @axe-core/playwright> node scripts/qa/attribution-qa.cjs http://localhost:3100 [shots-dir] [meta-url]
 *
 * meta-url (or META_URL): the ad's destination exactly as set in Meta Ads Manager, website URL plus URL
 * parameters. Its path and query are replayed on <base>; Meta's dynamic parameters ({{campaign.name}} and so
 * on) are filled with sample values, and a made-up fbclid is added the way Meta adds one on click.
 */
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const path = require("path");
const fs = require("fs");

const BASE = (process.argv[2] || "http://localhost:3100").replace(/\/$/, "");
const SHOTS = process.argv[3] || "docs/staging/attribution";
const META_GIVEN = process.argv[4] || process.env.META_URL || "";
fs.mkdirSync(SHOTS, { recursive: true });

const CONSENT_KEY = "cs-analytics-consent-v1";
const ATTR_KEY = "cs-attribution-v1";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const CONTACT_FIELDS = ["_captcha", "_subject", "_template", "_next", "_honey", "service", "package", "name", "business_name", "email", "current_website", "message"];
const AUDIT_FIELDS = ["_captcha", "_subject", "_template", "_next", "_honey", "name", "email", "website_url"];
const FOOTNOTE = "Your enquiry is sent through FormSubmit, a third-party form service, to our inbox. We only use it to reply to you. Privacy";
const COLLECT = /^https:\/\/([a-z0-9-]+\.)*(google-analytics\.com|analytics\.google\.com)\/g\/collect/;
const GOOGLE = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net/;
const FORMSUBMIT = /^https:\/\/formsubmit\.co\//;
const TEST = { name: "Test Person", business: "Test Contracting", email: "test@example.com", message: "Stubbed attribution test" };
const FBCLID = "IwZXh0bgNhZW0CMTEAAR0testonlyfbclid";
const FB_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/490.0.0.38.109;FBBV/680000000;FBDV/iPhone16,2;FBMD/iPhone;FBSN/iOS;FBSV/18.1;FBSS/3;FBCR/;FBID/phone;FBLC/en_US;FBOP/5]";
// Meta fills these in at click time; the samples stand in for the real names.
const MACROS = {
  "{{campaign.name}}": "Website Fix Dec 2026",
  "{{campaign.id}}": "120210000000000001",
  "{{adset.name}}": "Contractors Canada 25-60",
  "{{adset.id}}": "120210000000000002",
  "{{ad.name}}": "Fix ad A",
  "{{ad.id}}": "120210000000000003",
  "{{site_source_name}}": "fb",
  "{{placement}}": "Facebook_Mobile_Feed",
};
// Placeholder until the real destination is known: replace with the ad's URL (third argument or META_URL).
const META_DEFAULT =
  "https://www.capitalsites.ca/contact?service=fix&utm_source=facebook&utm_medium=paid_social&utm_campaign=website-fix-dec-2026&utm_content=ad-a&utm_term=contractors-canada";
const META_URL = META_GIVEN || META_DEFAULT;

// ONLY=3,5 runs just those numbered scenarios (section 12 always runs, over whatever ran).
const ONLY = (process.env.ONLY || "").split(",").filter(Boolean).map(Number);
const run = (n) => n === 12 || !ONLY.length || ONLY.includes(n);
const results = [];
const check = (name, ok, detail = {}) => results.push({ name, ok: !!ok, detail });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** The Meta URL as a visitor's browser would open it here: macros filled, fbclid appended, origin swapped. */
function metaLanding(raw) {
  let s = raw.trim();
  for (const [m, v] of Object.entries(MACROS)) s = s.split(m).join(encodeURIComponent(v));
  const u = new URL(s, "https://www.capitalsites.ca");
  const query = (u.search ? u.search + "&" : "?") + "fbclid=" + FBCLID;
  return { pathname: u.pathname, query, local: BASE + u.pathname + query, host: u.host };
}
const META = metaLanding(META_URL);

/** What the form should carry: the URL's own values when they're already plain text. */
function expectedTags(query) {
  const p = new URLSearchParams(query);
  const out = {};
  for (const k of UTM) {
    const v = p.get(k);
    if (v == null || v === "") continue;
    const n = v.normalize("NFKC");
    if (n.includes("@") || /%40/i.test(n)) continue;
    out[k] = /^[\p{L}\p{M}\p{N}_.,+|()-]+( [\p{L}\p{M}\p{N}_.,+|()-]+)*$/u.test(n) && n.length <= 100 ? n : "(cleaned, see unit tests)";
  }
  return out;
}
const EXPECTED = expectedTags(META.query);
const sameTags = (got, exp) =>
  Object.keys(exp).length === Object.keys(got).length && Object.entries(exp).every(([k, v]) => (v === "(cleaned, see unit tests)" ? !!got[k] : got[k] === v));

function parseHit(url, body) {
  const u = new URL(url);
  const common = Object.fromEntries(u.searchParams);
  const lines = (body || "").split("\n").map((l) => l.trim()).filter(Boolean);
  return (lines.length ? lines : [""]).map((l) => {
    const e = { ...common, ...Object.fromEntries(new URLSearchParams(l)) };
    return {
      name: e.en,
      params: Object.fromEntries(Object.entries(e).filter(([k]) => /^epn?\./.test(k)).map(([k, v]) => [k.replace(/^epn?\./, ""), v])),
      dl: e.dl,
      raw: `${url}\n${body || ""}`,
    };
  });
}

async function session(browser, { consent, vp = { w: 1440, h: 900 }, ua, js = true, blockStorage = false } = {}) {
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    javaScriptEnabled: js,
    reducedMotion: "reduce",
    ...(ua ? { userAgent: ua } : {}),
    ...(vp.mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 3 } : {}),
  });
  if (consent) await ctx.addInitScript(([k, v]) => localStorage.setItem(k, v), [CONSENT_KEY, consent]);
  // Site data blocked: reading window.sessionStorage throws, as in browsers set to block site data.
  if (blockStorage)
    await ctx.addInitScript(() =>
      Object.defineProperty(window, "sessionStorage", {
        configurable: true,
        get() {
          throw new DOMException("sessionStorage blocked for this test", "SecurityError");
        },
      }),
    );
  const s = { ctx, events: [], google: [], posts: [], errors: [], urls: [] };
  await ctx.route(COLLECT, (route) => {
    const r = route.request();
    s.events.push(...parseHit(r.url(), r.postData()));
    return route.fulfill({ status: 204, body: "" });
  });
  // Stand-in for FormSubmit (anchored to its host: GA hits from /thanks carry formsubmit.co as dr=).
  await ctx.route(FORMSUBMIT, (route) => {
    const r = route.request();
    s.posts.push({ url: r.url(), method: r.method(), fields: [...new URLSearchParams(r.postData() || "")] });
    return js
      ? route.fulfill({ status: 200, contentType: "text/html", body: `<script>location.replace(${JSON.stringify(BASE + "/thanks")})</script>` })
      : route.fulfill({ status: 303, headers: { location: BASE + "/thanks" } });
  });
  ctx.on("request", (r) => {
    s.urls.push(r.url());
    if (GOOGLE.test(r.url())) s.google.push(r.url());
  });
  s.page = await ctx.newPage();
  const watch = (p) => {
    p.on("console", (m) => m.type() === "error" && s.errors.push(m.text()));
    p.on("pageerror", (e) => s.errors.push(String(e)));
  };
  watch(s.page);
  s.newPage = async () => {
    const p = await ctx.newPage();
    watch(p);
    return p;
  };
  s.goto = async (url, p = s.page) => {
    const r = await p.goto(url, { waitUntil: "load" });
    await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
    return r;
  };
  s.count = (name, pred = () => true) => s.events.filter((e) => e.name === name && pred(e)).length;
  s.waitFor = async (name, pred = () => true, ms = 20000) => {
    const t = Date.now();
    while (Date.now() - t < ms) {
      if (s.count(name, pred)) return true;
      await wait(200);
    }
    return false;
  };
  return s;
}

const banner = (page) => page.getByRole("region", { name: "Analytics choice" });
const allCookies = async (ctx) => (await ctx.cookies()).map((c) => c.name);
// After Allow: the two Google Analytics cookies are there, and nothing else is.
const onlyGa = (names) => names.includes("_ga") && names.every((n) => n === "_ga" || n.startsWith("_ga_"));

/** Waits for the form to hydrate (and, when tags are expected, for their hidden fields). */
async function settleForm(page, expectTags) {
  if (expectTags) await page.waitForSelector("[data-testid=attribution-field]", { state: "attached", timeout: 8000 }).catch(() => {});
  else await wait(1200);
}
const tagsOnForm = (page) =>
  page.$$eval('form[data-lead-form="contact"] [data-testid=attribution-field]', (els) => Object.fromEntries(els.map((e) => [e.name, e.value])));
const hiddenNames = (page) => page.$$eval('form[data-lead-form="contact"] input[type=hidden]', (els) => els.map((e) => e.name));
const footnote = (page) => page.locator('form[data-lead-form="contact"] p.text-center').innerText().then((t) => t.replace(/\s+/g, " ").trim());
const noteVisible = (page) => page.locator("[data-testid=attribution-note]").isVisible();

async function fillContact(page) {
  if (!(await page.$eval("#package", (el) => el.value))) await page.selectOption("#package", { index: 1 });
  await page.fill("#name", TEST.name);
  await page.fill("#business", TEST.business);
  await page.fill("#email", TEST.email);
  await page.fill("#message", TEST.message);
}
async function send(s, page = s.page) {
  await Promise.all([page.waitForURL(/\/thanks(\?|$)/, { timeout: 15000 }), page.locator("form button[type=submit]").click()]);
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
}
async function storageKeys(page) {
  return page.evaluate(() => {
    const keys = (get) => {
      try {
        const st = get();
        return Array.from({ length: st.length }, (_, i) => st.key(i));
      } catch {
        return "blocked";
      }
    };
    return { local: keys(() => localStorage), session: keys(() => sessionStorage) };
  });
}
const postKeys = (post) => (post ? post.fields.map(([k]) => k) : null);
const postTags = (post) => (post ? Object.fromEntries(post.fields.filter(([k]) => UTM.includes(k))) : null);
const sameList = (a, b) => !!a && a.length === b.length && a.every((x, i) => x === b[i]);
const leadParamsOk = (e, service) => {
  const keys = Object.keys(e.params).sort().join(",");
  return e.params.form_type === "contact" && (!service || e.params.service === service) && keys === "form_type,service";
};
const allEvents = [];
const allUrls = [];
const allErrors = [];
const finish = async (s) => {
  allEvents.push(...s.events);
  allUrls.push(...s.urls);
  allErrors.push(...s.errors);
  await s.ctx.close();
};

(async () => {
  const browser = await chromium.launch();
  const expectedKeys = CONTACT_FIELDS.concat(UTM.filter((k) => EXPECTED[k]));

  /* 1. No tags, analytics declined on the banner: the form is exactly as before. */
  if (run(1)) {
    const s = await session(browser);
    await s.goto(BASE + "/contact?service=fix");
    await banner(s.page).getByRole("button", { name: "Don't allow" }).click();
    await settleForm(s.page, false);
    const hidden = await hiddenNames(s.page);
    const foot = await footnote(s.page);
    await fillContact(s.page);
    await send(s);
    const post = s.posts[0];
    const st = await storageKeys(s.page);
    check("no tags, declined: form posts exactly the fields it always did, in the same order", sameList(postKeys(post), CONTACT_FIELDS), { keys: postKeys(post) });
    check("no tags: no attribution fields, footnote unchanged, no note", !hidden.some((n) => UTM.includes(n)) && foot === FOOTNOTE, { hidden, foot });
    check("no tags, declined: nothing from Google, no cookies, nothing kept for attribution", s.google.length === 0 && (await allCookies(s.ctx)).length === 0 && !st.session.includes(ATTR_KEY), {
      google: s.google.length,
      cookies: await allCookies(s.ctx),
      storage: st,
    });
    await finish(s);
  }

  /* 2. No tags, analytics allowed: the lead counts as before, with the same two parameters. */
  if (run(2)) {
    const s = await session(browser);
    await s.goto(BASE + "/");
    await banner(s.page).getByRole("button", { name: "Allow", exact: true }).click();
    await s.waitFor("page_view");
    await s.page.locator('header a[data-cta="primary"]').click();
    await s.page.waitForURL(/\/contact/);
    await settleForm(s.page, false);
    await fillContact(s.page);
    await send(s);
    const lead = await s.waitFor("generate_lead");
    const ev = s.events.find((e) => e.name === "generate_lead");
    check("no tags, allowed: form fields unchanged", sameList(postKeys(s.posts[0]), CONTACT_FIELDS), { keys: postKeys(s.posts[0]) });
    check("no tags, allowed: generate_lead once, with form_type and service only", lead && s.count("generate_lead") === 1 && leadParamsOk(ev), { params: ev && ev.params });
    check("no tags, allowed: only the _ga cookies", onlyGa(await allCookies(s.ctx)), { cookies: await allCookies(s.ctx) });
    await finish(s);
  }

  /* 3. The Meta destination URL on a phone in Facebook's in-app browser, analytics allowed on landing. */
  if (run(3)) {
    const s = await session(browser, { vp: { w: 390, h: 844, mobile: true }, ua: FB_UA });
    const r = await s.goto(META.local);
    await banner(s.page).getByRole("button", { name: "Allow", exact: true }).click();
    await s.waitFor("page_view");
    if (!/^\/contact\/?$/.test(META.pathname)) {
      await s.page.locator('main a[href^="/contact"]').first().click();
      await s.page.waitForURL(/\/contact/);
    }
    await settleForm(s.page, true);
    const tags = await tagsOnForm(s.page);
    const note = await noteVisible(s.page);
    const overflow = await s.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    await s.page.locator('form[data-lead-form="contact"] button[type=submit]').scrollIntoViewIfNeeded();
    await s.page.screenshot({ path: path.join(SHOTS, "meta-url-contact-390.png") });
    await fillContact(s.page);
    await send(s);
    const lead = await s.waitFor("generate_lead");
    const post = s.posts[0];
    const ev = s.events.find((e) => e.name === "generate_lead");
    const landingView = s.events.find((e) => e.name === "page_view");
    const st = await storageKeys(s.page);
    const body = post ? post.fields.map(([k, v]) => `${k}=${v}`).join("&") : "";
    check("Meta URL: page loads (200)", r && r.status() === 200, { url: META.local, status: r && r.status() });
    check("Meta URL: the form carries the ad's tags", sameTags(tags, EXPECTED), { tags, expected: EXPECTED });
    check("Meta URL: note shown under the form, no horizontal scroll at 390", note && !overflow, { note, overflow });
    check("Meta URL: FormSubmit gets the usual fields plus the tags, last", sameList(postKeys(post), expectedKeys) && sameTags(postTags(post), EXPECTED), {
      keys: postKeys(post),
      tags: postTags(post),
    });
    check("Meta URL: fbclid and the other link details are never sent with the form", !body.includes(FBCLID) && !/fbclid|gclid|utm_id/.test(body));
    check("Meta URL: _next and the other hidden fields are unchanged", post && new Map(post.fields).get("_next") === "https://www.capitalsites.ca/thanks" && new Map(post.fields).get("_honey") === "");
    check("Meta URL, allowed: generate_lead once, still only form_type and service (no tags added to GA)", lead && s.count("generate_lead") === 1 && leadParamsOk(ev), {
      params: ev && ev.params,
      events: s.events.map((e) => e.name),
      google: s.google.map((u) => u.slice(0, 70)),
    });
    check("Meta URL, allowed: no event carries a tag as a parameter", s.events.every((e) => !Object.keys(e.params).some((k) => UTM.includes(k) || k.startsWith("campaign"))));
    check(
      "Meta URL, allowed on landing: GA4 sees the campaign from the page address itself",
      landingView && Object.entries(EXPECTED).every(([k, v]) => v.startsWith("(") || new URL(landingView.dl).searchParams.get(k) === v),
      { landingDl: landingView && landingView.dl },
    );
    check("Meta URL, allowed: only the _ga cookies; tags only in this tab's sessionStorage", onlyGa(await allCookies(s.ctx)) && sameList(st.local, [CONSENT_KEY]) && st.session.includes(ATTR_KEY), {
      cookies: await allCookies(s.ctx),
      storage: st,
    });
    await finish(s);
  }

  /* 4. Tags survive moving between pages and a full reload; analytics declined. */
  if (run(4)) {
    const s = await session(browser);
    await s.goto(BASE + "/" + META.query);
    await banner(s.page).getByRole("button", { name: "Don't allow" }).click();
    await s.page.locator("header").getByRole("link", { name: "Services" }).first().click();
    await s.page.waitForURL(/\/services$/);
    await s.page.locator('header a[data-cta="primary"]').click();
    await s.page.waitForURL(/\/contact$/);
    await settleForm(s.page, true);
    const afterNav = await tagsOnForm(s.page);
    await s.goto(BASE + "/contact?service=plan");
    await settleForm(s.page, true);
    const afterReload = await tagsOnForm(s.page);
    await s.page.screenshot({ path: path.join(SHOTS, "tags-after-navigation-1440.png"), fullPage: false });
    await fillContact(s.page);
    await send(s);
    check("across pages: tags kept from the home page to /contact (in-app links)", sameTags(afterNav, EXPECTED), { afterNav });
    check("across pages: tags kept after a full page load in the same tab", sameTags(afterReload, EXPECTED), { afterReload });
    check("across pages, declined: the enquiry still carries the tags", sameTags(postTags(s.posts[0]), EXPECTED), { tags: postTags(s.posts[0]) });
    check("across pages, declined: nothing from Google and no cookies at all", s.google.length === 0 && (await allCookies(s.ctx)).length === 0, { google: s.google.length, cookies: await allCookies(s.ctx) });
    await finish(s);
  }

  /* 5. Undecided: nothing from Google until a choice; the tags go with the form either way. */
  if (run(5)) {
    const s = await session(browser);
    await s.goto(META.local);
    if (!/^\/contact\/?$/.test(META.pathname)) {
      await s.page.locator('main a[href^="/contact"]').first().click();
      await s.page.waitForURL(/\/contact/);
    }
    await settleForm(s.page, true);
    await fillContact(s.page);
    await send(s);
    const before = s.google.length;
    const shown = await banner(s.page).isVisible();
    await banner(s.page).getByRole("button", { name: "Allow", exact: true }).click();
    const lead = await s.waitFor("generate_lead");
    const ev = s.events.find((e) => e.name === "generate_lead");
    check("undecided: no Google request before the choice; banner still offered on /thanks", before === 0 && shown, { before });
    check("undecided: the enquiry carries the tags", sameTags(postTags(s.posts[0]), EXPECTED), { tags: postTags(s.posts[0]) });
    check("undecided then Allow on /thanks: generate_lead once, form_type and service only", lead && s.count("generate_lead") === 1 && leadParamsOk(ev), {
      params: ev && ev.params,
      events: s.events.map((e) => e.name),
      google: s.google.map((u) => u.slice(0, 70)),
    });
    await finish(s);
  }

  /* 6. Tags belong to one tab: another tab or a later visit starts clean. */
  if (run(6)) {
    const s = await session(browser, { consent: "denied" });
    await s.goto(META.local);
    await settleForm(s.page, true);
    const first = await tagsOnForm(s.page);
    const p2 = await s.newPage();
    await s.goto(BASE + "/contact?service=fix", p2);
    await settleForm(p2, false);
    const otherTab = await tagsOnForm(p2);
    await finish(s);
    const s2 = await session(browser, { consent: "denied" });
    await s2.goto(BASE + "/contact?service=fix");
    await settleForm(s2.page, false);
    const laterVisit = await tagsOnForm(s2.page);
    check("tab scope: a new tab and a later visit have no tags", Object.keys(first).length > 0 && Object.keys(otherTab).length === 0 && Object.keys(laterVisit).length === 0, { first, otherTab, laterVisit });
    await finish(s2);
  }

  /* 7. Hostile or odd values: allow-list, plain text, 100-character cap, no email addresses. */
  if (run(7)) {
    const s = await session(browser, { consent: "denied" });
    const q =
      "?service=fix&utm_source=%3Cscript%3Ealert(1)%3C%2Fscript%3E&utm_medium=pat%40example.com&utm_campaign=" +
      "A".repeat(300) +
      "&utm_content=line%0Abreak%09tab&utm_term=%22%3E%3Cimg%20src%3Dx%3E&utm_id=123&fbclid=abc&gclid=def&email=pat%40example.com&UTM_SOURCE=upper";
    await s.goto(BASE + "/contact" + q);
    await settleForm(s.page, true);
    const tags = await tagsOnForm(s.page);
    const hidden = await hiddenNames(s.page);
    await fillContact(s.page);
    await send(s);
    const post = s.posts[0];
    const values = post ? post.fields.map(([, v]) => v) : [];
    const exp = { utm_source: "script alert(1) script", utm_campaign: "A".repeat(100), utm_content: "line break tab", utm_term: "img src x" };
    check("odd values: cleaned to plain text, capped at 100, email-like value dropped", JSON.stringify(tags) === JSON.stringify(exp), { tags });
    check("odd values: no other keys from the link (utm_id, fbclid, gclid, email, UTM_SOURCE)", sameList(postKeys(post), CONTACT_FIELDS.concat(Object.keys(exp))), {
      keys: postKeys(post),
      hidden,
    });
    check("odd values: the only '@' sent is the email the visitor typed", values.filter((v) => v.includes("@")).join() === TEST.email && !values.includes("upper") && !values.includes("123"));
    await finish(s);
  }

  /* 8. Site data blocked: tags in the address still go with the form on that page; nothing breaks. */
  if (run(8)) {
    const s = await session(browser, { consent: "denied", blockStorage: true });
    await s.goto(BASE + "/contact" + META.query);
    await settleForm(s.page, true);
    const here = await tagsOnForm(s.page);
    await s.page.locator("header").getByRole("link", { name: "Services" }).first().click();
    await s.page.waitForURL(/\/services$/);
    await s.page.locator('header a[data-cta="primary"]').click();
    await s.page.waitForURL(/\/contact$/);
    await settleForm(s.page, false);
    const later = await tagsOnForm(s.page);
    await fillContact(s.page);
    await send(s);
    const ours = s.errors.filter((e) => /attribution|sessionStorage/i.test(e));
    check("storage blocked: tags still go with the form on the landing page", sameTags(here, EXPECTED), { here });
    check("storage blocked: later pages simply have no tags, and the form still sends", Object.keys(later).length === 0 && sameList(postKeys(s.posts[0]), CONTACT_FIELDS), { later, keys: postKeys(s.posts[0]) });
    check("storage blocked: no errors from the attribution code", ours.length === 0, { errors: s.errors.slice(0, 5) });
    s.errors.length = 0; // other errors here come from blocking storage for the whole page, not from this change
    await finish(s);
  }

  /* 9. JavaScript off: the plain HTML form still posts to FormSubmit, without tags. */
  if (run(9)) {
    const s = await session(browser, { js: false });
    await s.page.goto(BASE + "/contact?service=fix&utm_source=facebook&utm_medium=paid_social", { waitUntil: "load" });
    await s.page.selectOption("#package", { index: 1 });
    await s.page.fill("#name", TEST.name);
    await s.page.fill("#business", TEST.business);
    await s.page.fill("#email", TEST.email);
    await s.page.fill("#message", TEST.message);
    await Promise.all([s.page.waitForURL(/\/thanks/, { timeout: 15000 }).catch(() => {}), s.page.locator("form button[type=submit]").click()]);
    check("JavaScript off: the form still posts the usual fields (no tags without the script)", sameList(postKeys(s.posts[0]), CONTACT_FIELDS), { keys: postKeys(s.posts[0]) });
    await finish(s);
  }

  /* 10. The audit form: its own fields stay as they were; a tagged visit adds the tags and nothing else. */
  if (run(10)) {
    const s = await session(browser, { consent: "denied" });
    await s.goto(BASE + "/audit?utm_source=facebook&utm_medium=paid_social");
    await s.page.fill("#name", TEST.name);
    await s.page.fill("#email", TEST.email);
    await s.page.fill("#website", "https://example.com");
    await send(s);
    check("audit form: own fields plus the two tags", sameList(postKeys(s.posts[0]), [...AUDIT_FIELDS, "utm_source", "utm_medium"]), { keys: postKeys(s.posts[0]) });
    await finish(s);
  }

  /* 11. Privacy page, desktop look, accessibility. */
  if (run(11)) {
    const s = await session(browser, { consent: "denied" });
    await s.goto(BASE + "/privacy");
    const para = await s.page.locator("#campaign-tags").innerText();
    const link = await s.page.locator('a[href="#campaign-tags"]').count();
    await s.page.locator("#campaign-tags").scrollIntoViewIfNeeded();
    await s.page.screenshot({ path: path.join(SHOTS, "privacy-campaign-tags-1440.png") });
    const axePrivacy = await new AxeBuilder({ page: s.page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    await s.goto(BASE + "/contact?service=fix&utm_source=facebook&utm_medium=paid_social&utm_campaign=website-fix");
    await settleForm(s.page, true);
    await s.page.locator('form[data-lead-form="contact"]').screenshot({ path: path.join(SHOTS, "contact-form-with-tags-1440.png") });
    const axeContact = await new AxeBuilder({ page: s.page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const v = (a) => a.violations.map((x) => `${x.id}/${x.impact}`);
    check("privacy: explains the five tags, fbclid ignored, session storage, 7 days", UTM.every((k) => para.includes(k)) && /fbclid/.test(para) && /session storage/.test(para) && /7 days/.test(para) && link === 1, { para });
    check("axe: no violations on /privacy and on the contact form with the note", axePrivacy.violations.length === 0 && axeContact.violations.length === 0, { privacy: v(axePrivacy), contact: v(axeContact) });
    await finish(s);
  }

  /* 12. Across every run: no personal data in GA hits or in any address, no console errors. */
  if (run(12)) {
    const hits = allEvents.map((e) => e.raw).join("\n");
    const pii = [TEST.name, TEST.business, TEST.email, TEST.message, "%40", "@"].filter((t) => hits.includes(t) || hits.includes(encodeURIComponent(t)));
    const urls = allUrls.filter((u) => !FORMSUBMIT.test(u));
    const inUrls = [TEST.name, TEST.email, TEST.message].filter((t) => urls.some((u) => u.includes(t) || u.includes(encodeURIComponent(t)) || u.includes(encodeURIComponent(t).replace(/%20/g, "+"))));
    check("no names, emails, messages or '@' in any Google Analytics hit", pii.length === 0, { found: pii, hits: allEvents.length });
    check("no form data in any address the browser requested", inUrls.length === 0, { found: inUrls, requests: urls.length });
    check("no console errors or page errors in any run", allErrors.length === 0, { errors: allErrors.slice(0, 5) });
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  const out = { base: BASE, metaUrl: META_URL, metaUrlIsPlaceholder: !META_GIVEN, landing: META.local, expectedTags: EXPECTED, passed: results.length - failed.length, failed: failed.length, results };
  fs.writeFileSync(path.join(SHOTS, "attribution-qa-results.json"), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
  process.exit(failed.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(2);
});
