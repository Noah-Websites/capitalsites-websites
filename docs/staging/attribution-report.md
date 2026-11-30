# Lead attribution: report (2026-11-29)

**Owner approval, 2026-11-29:** one production deploy, no other spend. Wording approved in principle. Meta
destination URL supplied. Exactly one clearly labelled TEST enquiry authorised after the deploy, excluded from
all lead, revenue and conversion reporting. **Deployed 2026-11-30 01:48 UTC** (29 November, 20:48 Ottawa) from
`netlify-migration-prep`, commit 857a1e9, and verified on production; the one TEST enquiry arrived in the Inbox
with the right tags. Deployment record and production results at the end (added after the deploy, in a local
commit that ships with the next deploy).

Meta destination URL (tested exactly, before the deploy):
`https://www.capitalsites.ca/contact?service=fix&utm_source=meta&utm_medium=paid_social&utm_campaign=fix_test_dec2026&utm_content=ad_a`

## What it does

- A visitor who arrives through a link with campaign tags gets up to five extra hidden fields on the contact form:
  `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`. They arrive as the last rows of
  FormSubmit's table email, after the message. The Meta URL carries four (no `utm_term`), so four rows.
- The tags are kept in that browser tab's sessionStorage (`cs-attribution-v1`), so they survive moving between
  pages and reloads. They're deleted when the tab closes and never used after 7 days. No cookie. A newer tagged
  link replaces older tags.
- Strict validation: those five keys only. `fbclid`, `gclid`, `utm_id` and anything else in the link are
  ignored. Values are reduced to plain text (letters, numbers, spaces and `- _ . , + | ( )`), capped at 100
  characters, and dropped entirely if they look like an email address. Nothing is ever written into a URL.
- No tags, or no JavaScript: the form sends exactly the fields it always did, in the same order.
- Not analytics. Nothing goes to Google, and the tags don't depend on the analytics choice: they only travel
  with an enquiry the visitor sends. Google Analytics is unchanged: it loads only after **Allow**, and
  `generate_lead` still carries only `form_type` and `service`.

Files: `src/lib/attribution.ts` (new), `src/components/AttributionCapture.tsx` (new, mounted in
`src/app/layout.tsx`), `src/components/ContactForm.tsx`, `src/app/privacy/page.tsx`. Tests:
`scripts/qa/attribution.test.mjs`, `scripts/qa/attribution-qa.cjs`; `scripts/qa/lead-e2e.cjs` now takes a
landing URL and `--dry-run`. Not touched: `src/data/offers.ts` (prices, availability), the audit form, the
FormSubmit address and existing fields, the GA4 code, the Delivery Kit.

## Wording (approved in principle)

Under the form, shown only when tags are present (otherwise unchanged): "Your enquiry is sent through FormSubmit,
a third-party form service, to our inbox. We use it to reply to you. It also includes the campaign tags of the
link you followed here, so we know which ad or link it came from. Privacy"

Privacy policy (it said the forms collect "only what you type in", which would no longer be true):
- "What the forms collect": "What you type in." plus a new paragraph (`#campaign-tags`): the form collects the
  tags and includes them in the enquiry email we receive; the five tag names, with "meta" as an example; `fbclid`
  ignored; the form says when it includes tags; kept temporarily in that tab's session storage, not a cookie;
  deleted when the tab closes, never used after 7 days.
- "What we use it for": campaign tags tell us which ads and links bring enquiries.
- "Analytics and cookies": GA4 records page addresses "with any campaign tags in their address"; the tags kept
  for the form don't depend on the analytics choice.
- "Last updated 29 November 2026".

## Pre-deploy results (local production build, exact Meta URL)

`NEXT_PUBLIC_ANALYTICS_HOSTS=localhost`, `next start`. FormSubmit stubbed, every Google Analytics hit
intercepted: no email sent, nothing reached GA4.

| Suite | Result |
|---|---|
| `attribution.test.mjs` (allow-list, plain text, 100 cap, email drop, storage, expiry, storage blocked) | 14/14 |
| `attribution-qa.cjs` with the exact Meta URL (`attribution/attribution-qa-results.json`) | 37/37 |
| `lead-e2e.cjs --dry-run` with the exact URL, and with a made-up `fbclid` added | 4 tags posted, `fbclid` never; `generate_lead` with `form_type` + `service` only |
| `analytics-qa.cjs` (existing GA4 consent suite, unchanged) | 33/33 |
| `site-qa.cjs`, analytics declined | 28 page loads, no console errors, no overflow, axe 0, 0 broken links, prices OK, every `?service=` preselect and option OK, validation OK, demo 30/30, keyboard OK, sitemap 12 |
| `check-prices.mjs`, lint, type check, build | pass; all 21 routes still static |

| Analytics choice | No tags | Meta URL (+ a made-up `fbclid`) |
|---|---|---|
| **Allowed** | Same fields, same order. `generate_lead` once, `form_type` + `service` only. Only `_ga` cookies | The tags sent, last; `fbclid` not sent. `generate_lead` unchanged. GA4's landing page view carries the campaign from the address. Only `_ga` cookies. Phone width, Facebook in-app browser user agent, no overflow |
| **Declined** | Same fields. No Google request, no cookies | Tags kept from the home page to /contact through links and after a full reload; sent. No Google request, no cookies at all |
| **Undecided** | (as declined) | No Google request before a choice; tags sent; Allow on /thanks counts the lead once |

Also passed: a new tab or a later visit has no tags; odd values (markup, a 300-character value, an email
address, line breaks, `utm_id`, `gclid`, `UTM_SOURCE`) cleaned or dropped; storage blocked: tags still go with
the form on the landing page and nothing breaks; JavaScript off: the plain form still posts its usual fields;
audit form unchanged; privacy text present and linked; axe 0 on /privacy and on the form with the note; no
personal data in any GA hit or any address; no console errors. Screenshots in `attribution/`.

Test-timing note: one run counted the lead event 10 s after Allow on /thanks, past the test's wait (the event
itself was correct: once, `form_type` + `service`). GA events now get 20 s; re-run 37/37.

## The owner's conditions, before the deploy

- **Exact Meta URL**: tested locally (above) and on production before the deploy: 200 on www, with and without
  `fbclid`; `capitalsites.ca/…` and `http://www…` answer 301 to www with all four tags intact.
- **Credits**: the owner checked the Netlify usage page: 50 or more credits left, enough for this deploy (15).
- **netlify.app → www redirect: not included.** It hasn't passed verification: the migration plan waits for 48
  stable hours after the DNS switch (about 22:30 on 27 November, so about 22:30 tonight), and no redirect change
  has been prepared or tested. It needs its own deploy later (15 credits), unless it rides with another change.
- **GA4 consent**: unchanged code; `analytics-qa.cjs` 33/33 and the consent scenarios above.
- **Intermittent portfolio error**: the one 500 on `/portfolio/fade-and-co` in the earlier site QA run did not
  come back: 16 more loads (8 at 1440, 8 at 390, scrolled like the QA) and a full site QA re-run, all clean.
  Not reproducible; that page has no form.
- **Pricing, availability, Delivery Kit**: untouched (`check-prices.mjs` PASS; the diff has no `offers.ts`).

## Limitations

- GA4 credits a visit to the campaign only if the visitor allows analytics on the page they land on (it reads
  the tags from the address). Allowing later, or declining, means GA4 doesn't show the campaign: that's the
  opt-in model. The enquiry email is the reliable record of which ad brought a lead.
- Tags belong to one tab. A visitor who comes back later in a new tab, without the ad link, arrives untagged.
- The audit form doesn't carry tags (out of scope). Adding it is a small change if an ad points there.
- If the visitor allows analytics, GA4 also receives the full page address, including `fbclid`. Optional, free:
  GA4 Admin → Data streams → the web stream → Redact data → turn on query parameter redaction and add `fbclid`.
- A real send can't be tested before the deploy: FormSubmit is activated for www.capitalsites.ca only, so a
  send from a local build would get FormSubmit's "activate form" email instead.

## Deployment record

- **Pushed** 2026-11-30 01:48:36 UTC: `de015e1..857a1e9` to `origin/netlify-migration-prep`, a fast-forward
  from the `lead-attribution` worktree. It shipped 07e04dc (GA4 verification docs, waiting since 28 November),
  973fea6 and 857a1e9. One production deploy, 15 credits; the owner confirmed 50 or more credits left first.
- **Live** by 01:49:47 UTC (the new privacy text was served 71 s after the push).
- **Not included**: the netlify.app → www redirect (not verified; see the conditions above).
- **Rollback** if ever needed: Netlify → Deploys → the previous deploy → Publish deploy (instant, no credits).
- **Git state**: the shared checkout's local `netlify-migration-prep` stayed at 07e04dc. Run
  `git merge --ff-only origin/netlify-migration-prep` there before the next commit. This report's post-deploy
  update is a local commit on `lead-attribution`, not pushed (a push is a deploy): merge it into
  `netlify-migration-prep` before the next deploy so it ships then.

## Production verification (2026-11-30, after the deploy)

Every Google Analytics hit intercepted and FormSubmit stubbed, except the one TEST send below.

| Check | Result |
|---|---|
| `prod-check.cjs` | 14/14 pages 200 from Netlify with 2-year HSTS; canonicals, sitemap (12, all 200), robots, 404, 8 redirects, images and logos, 15 sales links 200. Flags: the deliberate noindex on /thanks, and "demo did not mount", the check running before the demo loads, as on 28 November (the demo itself passes in `analytics-qa.cjs`) |
| `analytics-qa.cjs` (GA4 consent) | 33/33 (`attribution/analytics-qa-production.json`) |
| `attribution-qa.cjs`, exact Meta URL, scenarios 1, 3, 4, 5, 11 and 12 (declined, allowed, undecided; no tags, tags, across pages; privacy; no personal data) | 25/25 (`attribution/attribution-qa-production.json`) |
| `lead-e2e.cjs --dry-run`, Meta URL + made-up `fbclid` | four tags posted, no `fbclid`; /thanks; `generate_lead` with `form_type=contact`, `service=fix` |
| `/portfolio/fade-and-co`, 6 paced loads at 1440 and 390 | no errors |

## Live TEST enquiry (owner-authorised, exactly one)

- Sent 2026-11-30 01:55:12 UTC with `lead-e2e.cjs` through the exact Meta URL plus a made-up `fbclid` (as a
  real ad click adds one). Analytics allowed in the test browser; all 4 GA hits intercepted, so GA4 never saw it.
  The URL was opened directly, not from an ad, and the site has no Meta Pixel, so Meta's reports don't see it.
- Arrived 01:55:13 UTC in the **Inbox** (Important, Updates tab; not Spam): "New Project Inquiry -
  CapitalSites". Last rows: `utm_source` meta, `utm_medium` paid_social, `utm_campaign` fix_test_dec2026,
  `utm_content` ad_a. No `fbclid` row.
- **Exclude it from all lead, revenue and conversion reporting.** Name "TEST - CapitalSites lead tracking check",
  business "TEST (please ignore)", the business address as the email, message starting "TEST ONLY" and saying to
  exclude it. Same for the earlier TEST of 2026-11-28 04:39 UTC. Nothing in this repo, the Delivery Kit or the
  Leads folder reads enquiry emails automatically (searched).
