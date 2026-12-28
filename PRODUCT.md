# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and office managers of contracting companies in Ontario and the rest of Canada. Any trade (owner, 2026-12-28); HVAC keeps its own page. They aren't technical. They ask what it does, what it costs, who controls it, whether it works with what they have and what happens when it's wrong. A few visitors still need a website, which we still sell.

## Product Purpose

CapitalSites builds custom AI automation for contractors (owner's direction, 2026-12-23): find one office job that costs a company time, then build around it.

1. **Custom automation for contractors** (the business): scoped and quoted per project, starting with a free 20 to 30 minute consultation.
2. **Website services**: repair, websites, booking and related setups. Prices, terms and availability live in `src/data/offers.ts`. Kept and honoured, never the headline.
3. **AI prototypes**: not for sale, not listed, no pages. Their status lives in `src/data/registry/products.json`.

Slogan: "Better systems. Better business." The business is Noah Potter solo; credibility outranks volume.

## Positioning

Name the job the owner wants gone, show what could be prepared, and name the person who decides. Order of advice: the software they already pay for, then the gap it leaves, then custom work. Say "could be built", never "works today". Don't claim a tested connection, a partnership, a customer or a saving. Ask about problems; don't assert what contractors say. Technical and safety decisions always stay with licensed people. Say "AI" only where text is read or written; otherwise "automation" or "fixed rules".

## Operating Context

- Lead flow: the contact form with `?service=<slug>` preselects (FormSubmit → capitalsitesottawa@gmail.com, with a hidden `service` slug for counting enquiries per product), the free website audit, or the free contractor call on Calendly (`booking` in `src/data/founder.json`, linked from About and beside the custom AI enquiry). `/contact?service=fix` is used in live outreach emails and the Instagram bio link and must keep working.
- Delivery: Noah designs, builds, and launches in 7 days (rebuild), 10–14 days (new site), 14–21 days (Premium e-commerce). All work solo; no subcontractors.
- Stack delivered to clients is typically Next.js / static or a comparable modern framework hosted on Vercel; this is implementation, not product-facing.
- No payment processing on the marketing site itself. All sales motion is: audit or consult → human conversation → agreement signed off-site.
- The three portfolio pages (Fade & Co., Ember Kitchen, Maison Noir) are concept redesigns, not real clients — labeled as such on each page.
- `/demo` is the Maple Home Services (fictional) operations demo: client-only, all state in memory, no network, labelled fictional everywhere. Its logic is `src/lib/ops-core.js`, kept byte-for-byte as supplied.

## Capabilities and Constraints

- Offers, prices, payment structure and availability: `src/data/offers.ts` is the only source. No price is hard-coded elsewhere; `scripts/check-prices.mjs` enforces it. Unsettled terms read "Terms confirmed in your written scope before any work starts."
- Forms submit via FormSubmit.co to `capitalsitesottawa@gmail.com`. Do not change action URLs, field names, or hidden fields without agreeing it with whoever reads the inbox. `industry` and `current_software` are sent only with a custom AI enquiry, and only when filled in.
- Calendly link: `https://calendly.com/capitalsitesottawa/free-contractor-consultation`, kept in `src/data/founder.json`. The 15-minute website call is no longer offered (owner, 2026-12-28); `scripts/check-site.mjs` refuses a link to it.
- No third-party payment, checkout, or analytics scripts added without explicit request.
- Stack: Next.js 15 App Router, React 19, Tailwind CSS v4 (@theme), Framer Motion, next/image with Unsplash remotePatterns, Vercel auto-deploy on push to main.
- The free website audit is called "free." The website itself is never described as "free."

## Brand Commitments

- Name: CapitalSites. The "Capital" is a holdover from Ottawa-origin branding; kept as the brand's given name, never treated as a geographic claim.
- Positioning (owner, 2026-12-23): AI automation for contractors; since 2026-12-28 Canadian contractors in every trade, not HVAC first. It replaces "a Canadian AI technology and automation company" (2026-12-21). Never name a specific city or province as the studio's base; no street address anywhere. No flag, maple leaf, "Canada" wordmark or government-style imagery, and nothing implying government affiliation. Exception: the owner's logo includes a Peace Tower-style tower, which the owner approved keeping (2026-11-26).
- The "ottawa" in capitalsitesottawa@gmail.com and the Calendly URL is a live-inbox constraint, not positioning; do not change those addresses.
- Voice: direct, operator-to-operator, zero agency jargon. Plain and specific about what a setup does, customer-side. Never promise more customers, revenue, rankings or response-time improvements. Not "we craft digital experiences," not "AI-powered."
- Honesty rule: no invented clients, testimonials, reviews, stats, case studies, or results. Numbers on the site must be true (plan price, response time, upfront cost = $0, "1 person building").
- Noah Potter is the human face of the business; the site is not pretending to be a team.
- Standing visual preference (owner, 2026-11-25): the site should look and feel like Apple.com — modern, premium, big confident type, full-bleed tiles — with exciting, vivid colour (the owner liked the red/navy energy of the original dark site). A plain or muted look was explicitly rejected. Palette update (owner, 2026-11-26): one deep maple-red accent (#C8102E) on white, off-white and near-black, used for primary buttons, link hover, key highlights and the one red stage on a page. Since 2026-12-21 the nav bar and home hero are white, and the red stage follows the hero; navy retired.

## Evidence on Hand

- Three concept redesigns live at `/portfolio/fade-and-co`, `/portfolio/ember-kitchen`, `/portfolio/maison-noir`. Each is clearly labeled as a concept demo, not a real client.
- The Maple Home Services operations demo at `/demo` (fictional; synthetic example.com data).
- Noah's bio and (optional) portrait at `/noah.jpg`.
- No real client testimonials, press mentions, revenue figures, conversion lifts, or case studies. Future work must not fabricate any.
- Geography: Canada-wide, remote. The three concept demos are set in fictional businesses in Calgary (Fade & Co.), Halifax (Ember Kitchen) and Ottawa (Maison Noir, kept in Ottawa at the owner's request); those locations describe the fictional clients, not the studio.
- No customers yet: no testimonials, case studies, client logos, review counts, awards or "trusted by" claims on CapitalSites' own pages.

## Product Principles

1. **Credibility before conversion.** The site's job is to make an unknown solo operator feel safe. Every page is read through "would I trust this with my business."
2. **Honest numbers only.** If we can't prove it, it isn't on the page. Every price comes from offers.ts.
3. **Show it working.** The fictional demo proves the system; nothing claims results we don't have.
4. **You own it.** Accounts and data stay with the customer; say so wherever a setup is described.
5. **Owner-operator reading level.** Clarity beats cleverness; the mobile scan beats the desktop grid.
6. **Solo studio, not fake agency.** Noah is one person. Scale implied by the design should match.

## Accessibility & Inclusion

WCAG AA color contrast on body and interactive text. Forms keyboard-operable with visible focus. All interactive elements reachable without pointer. Mobile-first: all primary CTAs must be reachable and legible at 375px without horizontal scroll.
