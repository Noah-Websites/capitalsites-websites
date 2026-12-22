# AI-first website: status and release guide

Branch `ai-first-2026-12`, started from the live commit `0896976`. **Local staging only. Not deployed, not pushed.** Publishing needs the founder's approval.

## Structure

| Area | Pages |
|---|---|
| Home | `/` |
| Custom AI Solutions | `/custom-ai`, `/custom-ai/how-we-work`, `/custom-ai/capture-every-enquiry`, `/custom-ai/reduce-admin-work`, `/custom-ai/connect-your-software`, `/custom-ai/industries/contractors` |
| AI Products | `/products` and one page for each of the eight products |
| Web Solutions | `/services` and its three pages, `/pricing`, `/portfolio`, `/demo`, `/audit`, four concept sites in `/demos/*` |
| Industries and guides | `/solutions` and its three pages, `/assessment`, `/resources` and its seven pages |
| Company | `/about`, `/contact`, `/privacy`, `/thanks` |

No address was removed or renamed, so no new redirects are needed. The existing ones in `next.config.ts` are unchanged.

## Where things are changed

| To change | Edit |
|---|---|
| A product's status, price or tested abilities | `src/data/registry/products.json`, following its README |
| What a status allows | `src/lib/lifecycle.ts` |
| Product wording | `src/data/products.ts` |
| Capabilities, project steps, safeguards, problem and industry pages | `src/data/custom-ai.ts` |
| Examples on the red stage | `src/data/demos.ts` |
| Website prices, terms, availability, enquiry options | `src/data/offers.ts` |

**A new industry page** is one entry in `industries`. Add it only with evidence of demand and its own problems, first project and limits.
**A new demonstration** replaces or joins a scenario. It may be called a working demonstration only when the registry says so.

## Preview

```bash
npm ci && npm run build && npx next start -p 3120
```

Then open http://localhost:3120. Analytics load only on the live domain. The enquiry form is real: don't press Send in a preview.

## Checks

```bash
npx tsc --noEmit && npm run lint
```
```bash
npm run build && node scripts/check-site.mjs && node scripts/check-prices.mjs && node scripts/check-registry.mjs
```
```bash
node --test scripts/qa/registry.test.mjs scripts/qa/enquiry-contract.test.mjs scripts/qa/attribution.test.mjs scripts/qa/calculators.test.mjs
```

## Before publishing

1. The founder approves the site and its wording.
2. The enquiry inbox handles the AI enquiry options (custom AI and seven products). Installed and checked on December 21, 2026. If that change is ever undone, take the AI options off the form first.
3. `bash scripts/qa/release-check.sh` has passed on the final commit: it builds a clean copy, runs the browser tests in Chrome, Firefox and WebKit, then Lighthouse (targets: performance 90, the rest 95). Only `RESULT: PASSED` counts. `INCOMPLETE` means something wasn't tested, usually because Firefox or WebKit isn't installed. Also try Safari with VoiceOver by hand.
4. The registry matches the latest approved product status.
5. `AI_DATE` in `src/data/pages.ts` and the date on `/privacy` are the release date.

## Publish

1. Note the current live deploy in Netlify. It's the rollback. On December 21, 2026 it was `6b231449c7d44f1398233399`, commit `0896976`.
2. Merge this branch into `netlify-migration-prep`, the live branch, and push it. That starts the deploy. Never push to `main`: it updates the old backup host.
3. Check the home page, one product page, `/services`, `/pricing`, `/contact?service=fix`, `/contact?service=custom-ai`, an old address (`/silentstack`), the sitemap and the consent banner.
4. Resubmit the sitemap in Search Console.

## Roll back

In Netlify, open **Deploys**, choose the previous live deploy and select **Publish deploy**. It takes effect without a build. Then revert the merge on the live branch so the next push doesn't bring it back.

To pause one product without a rollback, take a registry copy with its `lifecycle` set to `temporarily-suspended` (see the registry README), then build, check and publish.
