# Product registry (website copy)

`products.json` is the website's reviewed copy of the shared product registry. This repository is public, so the copy
holds only text that may be published: no internal notes, paths, costs or test details.

| Part | Owner |
| --- | --- |
| `technical` | Product Development |
| `commercial` | Product Strategy |
| `release` (approval, price) | The founder, and nobody else |
| How each state looks and what it may offer (`src/lib/lifecycle.ts`) | Website |

**Changing a status.** Never edit `products.json` by hand. The owner updates the shared registry and raises its
`revision`. Then:

```
node scripts/sync-registry.mjs <path to the shared registry.json>          # shows what would change
node scripts/sync-registry.mjs <path to the shared registry.json> --write  # takes the new copy
node --test scripts/qa/registry.test.mjs
npm run build && node scripts/check-registry.mjs
```

The sync refuses an older revision, a changed file with the same revision, a missing or renamed product, and any
release without the founder's recorded approval. It copies only known fields.

**Where the site shows this.** Since the site serves contractors, products have no pages and aren't in the enquiry
form's list. Old product links go to `/custom-ai`, and an old enquiry link still shows the product's status.

**To open a pilot or a release,** the founder's entry in `release` needs `approved: true`, `approvedState` equal to the
product's `lifecycle` (a pilot approval can't open a sale), `approvedOn`, and a `reference` that starts with `FD-`. At least
one capability in `technical` must have an evidence reference such as `PD-20261221-name`.

**If something is wrong,** the site falls back to "In development" for that product: no price, no pilot, no validated
claims, and an enquiry as the only action. A paused product stays paused.
