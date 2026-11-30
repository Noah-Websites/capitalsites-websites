# Lead attribution: QA report (2026-11-29)

Branch `lead-attribution`, local only: **not pushed, not deployed**. Based on `netlify-migration-prep` at
07e04dc. Every push to `netlify-migration-prep` is a 15-credit production deploy, so this waits for the owner.

## What it does

- A visitor who arrives through a link with campaign tags (the Meta ads) gets up to five extra hidden fields on
  the contact form: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`. They arrive as the
  last rows of FormSubmit's table email, after the message.
- The tags are kept in that browser tab's sessionStorage (`cs-attribution-v1`), so they survive moving between
  pages and reloads. They're gone when the tab closes, and after 7 days at most. No cookie. A newer tagged link
  replaces older tags.
- Strict validation: those five keys only. `fbclid`, `gclid`, `utm_id` and anything else in the link are
  ignored. Values are reduced to plain text (letters, numbers, spaces and `- _ . , + | ( )`), capped at 100
  characters, and dropped entirely if they look like an email address. Nothing is ever written into a URL.
- No tags, or no JavaScript: the form sends exactly the fields it always did, in the same order.
- Not analytics. Nothing goes to Google, and the tags don't depend on the analytics choice: they only travel
  with an enquiry the visitor sends. Google Analytics is unchanged: it loads only after **Allow**, and
  `generate_lead` still carries only `form_type` and `service`.
- When tags are present, the line under the form says so. The privacy policy explains it.

Files: `src/lib/attribution.ts` (new), `src/components/AttributionCapture.tsx` (new, mounted in
`src/app/layout.tsx`), `src/components/ContactForm.tsx`, `src/app/privacy/page.tsx`. Tests:
`scripts/qa/attribution.test.mjs`, `scripts/qa/attribution-qa.cjs`; `scripts/qa/lead-e2e.cjs` now takes a
landing URL and `--dry-run`. Not touched: `src/data/offers.ts` (prices, availability), the audit form, the
FormSubmit address and existing fields, the GA4 code.

## Wording that needs the owner's OK

Under the form, shown only when tags are present (otherwise unchanged):

> Your enquiry is sent through FormSubmit, a third-party form service, to our inbox. We use it to reply to you.
> It also includes the campaign tags of the link you followed here, so we know which ad or link it came from.
> Privacy

Privacy policy (the old text said the forms collect "only what you type in", which would no longer be true):
- "What the forms collect": "Only what you type in." becomes "What you type in.", plus a new paragraph
  (`#campaign-tags`) on the five tags, `fbclid` ignored, the visible note, session storage, 7 days.
- "What we use it for": one sentence: campaign tags tell us which ads and links bring enquiries.
- "Analytics and cookies": GA4 records page addresses "with any campaign tags in their address"; the tags kept
  for the form don't depend on the analytics choice.
- "Last updated 29 November 2026". Change the date if the deploy happens on a later day.

## Results

Local production build (`NEXT_PUBLIC_ANALYTICS_HOSTS=localhost`, `next start`). FormSubmit stubbed, every Google
Analytics hit intercepted: no email sent, nothing reached GA4.

| Suite | Result |
|---|---|
| `attribution.test.mjs` (allow-list, plain text, 100 cap, email drop, storage, expiry, storage blocked) | 14/14 |
| `attribution-qa.cjs` (scenarios below; `attribution/attribution-qa-results.json`) | 37/37 |
| `analytics-qa.cjs` (existing GA4 suite, unchanged) | 33/33 |
| `site-qa.cjs`, analytics declined | 28 page loads, no overflow, axe 0, 0 broken links, prices OK, every `?service=` preselect and option OK, validation OK, demo 30/30, keyboard OK, sitemap 12. One 500 response on the concept page `/portfolio/fade-and-co`, not reproduced in 3 reloads; that page has no form |
| `check-prices.mjs`, lint, type check, build | pass; all 21 routes still static |

| Analytics choice | No tags | Meta URL (+ a made-up `fbclid`) |
|---|---|---|
| **Allowed** | Same fields, same order. `generate_lead` once, `form_type` + `service` only. Only `_ga` cookies | The five tags sent, last; `fbclid` not sent. `generate_lead` unchanged (no tags added to GA). GA4's landing page view carries the campaign from the address. Only `_ga` cookies; phone width with Facebook's in-app browser user agent, no overflow |
| **Declined** | Same fields. No Google request, no cookies | Tags kept from the home page to /contact through links and after a full reload; sent. No Google request, no cookies at all |
| **Undecided** | (as declined) | No Google request before a choice; tags sent; Allow on /thanks counts the lead once |

Also passed: a new tab or a later visit has no tags; odd values (markup, a 300-character value, an email
address, line breaks, `utm_id`, `gclid`, `UTM_SOURCE`) cleaned or dropped; storage blocked: tags still go with
the form on the landing page and nothing breaks; JavaScript off: the plain form still posts its usual fields;
audit form unchanged; privacy text present and linked; axe 0 on /privacy and on the form with the note; no
personal data in any GA hit or any address; no console errors. `lead-e2e.cjs --dry-run` through the Meta-style
URL and through the home page: tags on the form, `generate_lead` with `form_type` and `service` only.
Screenshots: `attribution/meta-url-contact-390.png`, `contact-form-with-tags-1440.png`,
`tags-after-navigation-1440.png`, `privacy-campaign-tags-1440.png`.

## Form delivery and spam

- **Payload** (stubbed send, `attribution-qa.cjs`): same FormSubmit address, same hidden fields (`_captcha`,
  `_subject`, `_template`, `_next`, empty `_honey` honeypot), the tags appended last. None of them starts with
  `_`, FormSubmit's prefix for its own settings, so FormSubmit shows them as ordinary rows, like the hidden
  `service` field already does in the 28 November TEST email.
- **Inbox**: that last real TEST enquiry (28 Nov 04:39 UTC) is in the Inbox, marked Important, not Spam.
- **A real send before deploy isn't possible**: FormSubmit is activated for www.capitalsites.ca only. A send from
  a local build would get FormSubmit's "activate form" email instead of the enquiry. So the real check is one
  owner-approved TEST send after the deploy, through the Meta URL (steps below).

## Limitations

- **Meta URL**: tested with a placeholder (`/contact?service=fix&utm_source=facebook&utm_medium=paid_social&…`)
  until the owner sends the real destination URL; re-run `attribution-qa.cjs` with it (third argument).
- GA4 credits a visit to the campaign only if the visitor allows analytics on the page they land on (it reads
  the tags from the address). Allowing later, or declining, means GA4 doesn't show the campaign: that's the
  opt-in model. The enquiry email is the reliable record of which ad brought a lead.
- Tags belong to one tab. A visitor who comes back later in a new tab, without the ad link, arrives untagged.
- The audit form doesn't carry tags (out of scope). Adding it is a small change if an ad points there.
- Local tests ran on `next start`, not Netlify's emulator. The change is client-side only, so hosting doesn't
  affect it. On production today, the tagged link answers 200 on www, and `capitalsites.ca` / `http://`
  redirect (301) to www with every tag intact.
- If the visitor allows analytics, GA4 also receives the full page address, including `fbclid`. Optional, free:
  GA4 Admin → Data streams → the web stream → Redact data → turn on query parameter redaction and add `fbclid`.

## Approval and deploy (owner)

**1. Approve.** Reply with:
- the Meta ad's destination, exactly as in Ads Manager: the *Website URL* and the *URL parameters* boxes
  (ad level, Destination section). Suggested parameters if not set yet:
  `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`;
- "wording OK" for the note and the privacy text above, or the changes you want;
- yes or no to **one** TEST enquiry to the business inbox after the deploy.

Claude then re-runs `attribution-qa.cjs` with the real URL before anything ships.

**2. Deploy** (one production deploy, 15 credits; also ships the local docs commit 07e04dc). If the
netlify.app → www redirect is also waiting, put both in this one push. Easiest: tell Claude
"approved, deploy lead-attribution". Or in Terminal, from the website folder:

```bash
cd ~/Desktop/CapitalSites/CSWebsite
git switch netlify-migration-prep
git merge --no-edit lead-attribution
git push origin netlify-migration-prep
```

Then open https://app.netlify.com/projects/capitalsites-websites/deploys and wait until the top deploy says
**Published** (about 2 minutes). Never merge into `main`.

**3. Check** (about 5 minutes, Claude does 1 and 2):
1. Dry run on production, nothing sent:
   `node scripts/qa/lead-e2e.cjs https://www.capitalsites.ca "<Meta URL, {{…}} filled in>" --dry-run`
2. With your yes, the same without `--dry-run`: one TEST enquiry, analytics hits intercepted.
3. You, in Gmail: "New Project Inquiry - CapitalSites" is in the **Inbox**, and its last rows are
   `utm_source` … `utm_term`. If it's in Spam: open it, click **Report not spam**, and tell Claude.

To undo: revert the merge and push again (another 15 credits).
