# Website: structure and release guide

Redesigned December 28, 2026: seven pages, one idea per screen. Publishing always needs the founder's approval of one exact commit.

## Pages

| Page | Address |
|---|---|
| Home, Services, How it works, About, Contact | `/`, `/services`, `/how-it-works`, `/about`, `/contact` |
| Websites (footer only) | `/websites` |
| Privacy | `/privacy` |
| Contractor guides and calculators (footer only) | four guides and two calculators under `/resources/` |
| After a form is sent | `/thanks` |

Every earlier address redirects: see `next.config.ts`. The browser tests check each one.

## Where things are changed

| To change | Edit |
|---|---|
| Prices, terms, what the form lists | `src/data/offers.ts` |
| The example, the six jobs, the steps, the questions | `src/data/automation.ts` |
| Noah's photo, background and booking page | `src/data/founder.json` |
| Page names, menus, sitemap | `src/data/pages.ts` |
| What an AI product link may say | `src/data/registry/products.json`, following its README |

Offers marked `unlisted` are no longer sold to new customers. Their old links still open the form and submit the value the enquiry inbox knows, and existing quotes stand.

## Preview

```bash
npm run build && npx next start -p 3120
```

The enquiry form is real: don't press Send in a preview.

## Checks

`bash scripts/qa/release-check.sh` on committed work: build, site checks, unit tests, browser tests in Chrome, Firefox and WebKit, then Lighthouse on phone and desktop. Only `RESULT: PASSED` counts. The older scripts in `scripts/qa` that it doesn't run describe the site before the redesign.

## Publish and roll back

1. Set `REDESIGN_DATE` in `src/data/pages.ts` and the date on `/privacy` to the release date.
2. Note the current live deploy in Netlify. It's the rollback.
3. Push the approved commit to `netlify-migration-prep`, the live branch. Never push to `main`.
4. Check every page, the old addresses and `/contact?service=fix`, then resubmit the sitemap.

To roll back: Netlify, **Deploys**, the previous live deploy, **Publish deploy**. No build is needed.
