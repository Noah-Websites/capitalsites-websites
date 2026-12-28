/**
 * CapitalSites offers: the single source of truth.
 *
 * Every price, product name, payment term and availability label on the site, in page
 * metadata and in the contact form is rendered from this file. Never hard-code a price
 * anywhere else; `scripts/check-prices.mjs` fails the build check if one appears.
 * All amounts are in Canadian dollars.
 */

/**
 * available: buy now. pilot: founding pilot applications. reservations: reserve a
 * setup, subject to successful testing. discovery: discovery enquiries; paid work only for validated
 * connections. validation: enquiries open while the service is validated. coming-soon: waitlist.
 * Only "available" takes payment.
 */
export type Availability = "available" | "pilot" | "reservations" | "discovery" | "validation" | "coming-soon";
export type GroupId = "websites" | "operations" | "care";
/** The eight products. */
export type OfferSlug =
  | "fix"
  | "plan"
  | "premium"
  | "estimate-requests"
  | "quote-follow-up"
  | "booking"
  | "integration"
  | "care";
/** Services shown as part of a product, with their own enquiry path (none today; see `withdrawnServices`). */
export type SubServiceSlug = "ai-assistant";
export type ServiceSlug = OfferSlug | SubServiceSlug;
/** Enquiries about AI work. These have no offer and no price: see `aiEnquiries`. */
export type AiEnquirySlug =
  | "custom-ai"
  | "ai-administrative-assistant"
  | "ai-lead-manager"
  | "ai-receptionist"
  | "ai-customer-support"
  | "ai-document-processor"
  | "ai-sales-assistant"
  | "ai-business-analyst"
  | "ai-workforce";
export type ContactSlug = ServiceSlug | AiEnquirySlug | "not-sure";

type Price =
  | { kind: "one-time"; amount: number }
  | { kind: "plan"; upfront: number; monthly: number; months: number; after: number }
  | { kind: "build-plus-monthly"; build: number; monthly: number }
  | { kind: "monthly"; monthly: number }
  | { kind: "from"; amount: number; discovery: number };

export type Offer = {
  slug: ServiceSlug;
  name: string;
  group: GroupId;
  /** Set on a service shown as part of a product rather than as a product of its own. */
  partOf?: OfferSlug;
  availability: Availability;
  /** No longer offered to new customers. Kept for old links and existing quotes: on no page, in no list, shown without a price. */
  unlisted?: true;
  /** Replaces the status badge's wording where "Available" alone would say too much, e.g. setups from a date. */
  badge?: string;
  /** What the form shows for this offer, when that differs from the value it submits (contactLabel). */
  contactDisplay?: string;
  /** One line, customer-side. */
  summary: string;
  /** Plain, specific description of what it does. */
  description: string;
  /** What you get. */
  includes: string[];
  /** What the monthly fee covers (website plans). */
  monthlyIncludes?: string[];
  price: Price;
  /** Payment structure, shown on Pricing. */
  payment: string;
  /** Label in the contact form's "What do you need?" list. */
  contactLabel: string;
  /** Button label wherever the offer is listed. */
  cta: string;
  /** Message placeholder on the contact form. */
  placeholder: string;
  /** Optional add-on price (Quote Follow-up with Estimate Request Setup). */
  addOn?: { amount: number; to: OfferSlug };
};

/** "$2,500" style, CAD. */
export const cad = (n: number) => `$${n.toLocaleString("en-CA")}`;

/** Contractor automation. The founder's approved wording of December 28, 2026: show it whole, never the figure alone. */
export const AUTOMATION_FROM = 750;
export const AUTOMATION_PRICE = `From ${cad(AUTOMATION_FROM)} CAD setup.`;
export const AUTOMATION_PRICE_NOTE = "Running costs and any ongoing support are quoted before you agree.";

export const CURRENCY_NOTE = "All prices in CAD.";
export const TERMS_NOTE = "Full terms are confirmed in your written scope before any work starts.";
/** Use wherever a term is not settled yet. */
export const UNSETTLED_TERMS = "Terms confirmed in your written scope before any work starts.";

const DEFAULT_PLACEHOLDER = "Tell us about your business and what you need";
const ONE_TIME_SETUP_PAYMENT =
  "50% after the written scope is signed, 50% on successful completion. No payment is taken while this service isn't available.";
/** The same terms for a setup that is available now. */
const AVAILABLE_SETUP_PAYMENT = "50% after the written scope is signed, 50% on successful completion.";

export const offers: Offer[] = [
  {
    slug: "fix",
    name: "Website Fix",
    group: "websites",
    availability: "available",
    summary: "One broken thing on your website, fixed.",
    description:
      "One broken thing on your website fixed, like a booking button, a contact form or a phone link. Tested on a phone and a computer, with before-and-after screenshots.",
    includes: ["One agreed problem fixed", "Tested on a phone and a computer", "Before-and-after screenshots"],
    price: { kind: "one-time", amount: 149 },
    payment:
      "Pay after it's fixed and working, within 7 calendar days, by Interac e-Transfer. No charge if we can't fix it. 30-day workmanship warranty. One agreed problem per Fix.",
    contactLabel: "Website Fix",
    cta: "Fix one problem",
    placeholder: "What's the one thing that's broken? (e.g. the Book Now button goes nowhere)",
  },
  {
    slug: "plan",
    name: "Website Plan",
    group: "websites",
    availability: "available",
    summary: "A new or rebuilt website with no upfront build fee.",
    description:
      "We design and build your website, or rebuild the one you have, then host and look after it. Rebuilds launch in 7 days, new sites in 10–14 days.",
    includes: [
      "Full design and build up to 7 pages",
      "Mobile-optimized and fast-loading",
      "SEO foundation (meta tags, structured data, sitemap)",
      "Contact or booking form connected to your email",
      "Google Business Profile setup (new sites)",
      "Rebuilds launch in 7 days · new sites in 10–14 days",
    ],
    monthlyIncludes: [
      "Hosting",
      "Domain renewal",
      "Security updates",
      "Up to 30 minutes of minor content changes a month (no rollover; more is quoted)",
      "Uptime monitoring",
      "Email support",
    ],
    price: { kind: "plan", upfront: 0, monthly: 99, months: 12, after: 79 },
    payment: "", // derived below from the price, so the numbers live in one place
    contactLabel: "Website Plan",
    cta: "Start a Website Plan",
    placeholder: DEFAULT_PLACEHOLDER,
  },
  {
    slug: "premium",
    name: "Premium Website",
    group: "websites",
    availability: "available",
    unlisted: true,
    summary: "An online store or a larger site.",
    description:
      "Everything in the Website Plan, plus e-commerce or up to 15 pages. Premium builds take 14–21 days depending on the size of the catalogue.",
    includes: [
      "Everything in the Website Plan",
      "Up to 15 pages",
      "E-commerce setup (Stripe, Shopify, or WooCommerce)",
      "Inventory management",
      "Priority support",
    ],
    monthlyIncludes: ["Everything in the Website Plan's monthly service", "Product updates", "Order troubleshooting"],
    price: { kind: "build-plus-monthly", build: 2500, monthly: 129 },
    payment: "",
    contactLabel: "Premium Website",
    cta: "Ask about Premium",
    placeholder: DEFAULT_PLACEHOLDER,
  },
  {
    slug: "estimate-requests",
    name: "Estimate Request Setup",
    group: "operations",
    availability: "pilot",
    unlisted: true,
    summary: "Every estimate request in one organized list you own.",
    description:
      "A quote or estimate request form on your website that lands in one organized list you own (Google Sheets, or your job software if we've checked that it can receive them), an email alert to you for every new request, duplicate and spam filtering, and a reminder when a request hasn't been answered. Alerts aren't instant: new requests are checked about every 5 minutes, and email delivery times can vary. Works with tools you already have; no new subscription needed in most cases. We set it up, test it with you and hand it over.",
    includes: [
      "Estimate request form on your website",
      "One organized list you own, in Google Sheets or in job software we've checked",
      "An email alert for every new request (checked every 5 minutes, not instant)",
      "Duplicate and spam filtering",
      "A reminder when a request hasn't been answered",
    ],
    price: { kind: "one-time", amount: 399 },
    payment: ONE_TIME_SETUP_PAYMENT,
    contactLabel: "Estimate Request Setup (pilot application)",
    cta: "Apply for the pilot",
    placeholder: "What kind of work do you do, and how do estimate requests reach you today?",
  },
  {
    slug: "quote-follow-up",
    name: "Quote Follow-up",
    group: "operations",
    availability: "pilot",
    unlisted: true,
    summary: "No quote goes quiet.",
    description:
      "A list of every quote you've sent and its status, with reminders to you on day 3 and day 7 so no quote goes quiet. Reminders go to you, not your customers.",
    includes: ["Every quote you've sent and its status", "Reminders to you on day 3 and day 7", "Reminders go to you, not your customers"],
    price: { kind: "one-time", amount: 299 },
    addOn: { amount: 199, to: "estimate-requests" },
    payment: ONE_TIME_SETUP_PAYMENT,
    contactLabel: "Quote Follow-up (pilot application)",
    cta: "Apply for the pilot",
    placeholder: "How do you send quotes today, and how do you keep track of them?",
  },
  {
    slug: "booking",
    name: "Online Booking",
    group: "operations",
    availability: "available",
    unlisted: true,
    badge: "Enquiries open",
    summary: "Customers book a visit in your own Google Calendar.",
    description:
      "We set up booking in Google Calendar appointment schedules, in your own Google account, with your hours, travel buffer, notice period and holiday closures. A free Google account includes one booking page and confirmation emails; automatic reminders need a paid Google plan. Other booking tools on request, once we've tested them. We don't host our own booking system. Enquiries are open. We confirm a setup date with you in writing once our readiness checks are done.",
    includes: ["Booking in Google Calendar, in your own Google account", "Your hours, travel buffer, notice period and holiday closures", "No booking system hosted by us"],
    price: { kind: "one-time", amount: 299 },
    payment: AVAILABLE_SETUP_PAYMENT,
    // The value the enquiry inbox knows. Visitors see contactDisplay; the date is no longer shown anywhere.
    contactLabel: "Online Booking (setups from December 23)",
    contactDisplay: "Online Booking",
    cta: "Ask about Online Booking",
    placeholder: "Which calendar or job software do you use, and how do customers book today?",
  },
  {
    slug: "integration",
    name: "Software Integration",
    group: "operations",
    availability: "discovery",
    // Off the public pages since December 23, 2026: no connection has been tested, and custom work has no list price.
    unlisted: true,
    summary: "Stop typing the same customer twice.",
    description:
      "Connect two tools you already use so the same customer isn't typed twice. One trigger, one direction, tested, with an alert if it stops working. Narrow scope; we confirm your tools are supported before quoting.",
    includes: ["One trigger, one direction", "Tested before handover", "An alert to you if it stops working"],
    price: { kind: "from", amount: 799, discovery: 149 },
    payment: ONE_TIME_SETUP_PAYMENT,
    contactLabel: "Software Integration (discovery enquiry)",
    cta: "Ask about your tools",
    placeholder: "Which two tools would you like connected, and what should move between them?",
  },
  {
    slug: "care",
    name: "Digital Care",
    group: "care",
    availability: "coming-soon",
    unlisted: true,
    summary: "Ongoing care for the operations systems we set up.",
    description:
      "Care for the operations systems we set up: forms, request lists, reminders and integrations. Health checks, fixing broken connections and small settings changes, within limits set out in your written scope. Not unlimited, and not 24/7. Website hosting, maintenance and up to 30 minutes of minor content changes a month are already part of the Website Plan, so Digital Care doesn't repeat them.",
    includes: [
      "Health checks on your forms, lists, reminders and integrations",
      "Fixing broken connections",
      "Small settings changes, within limits set out in your scope",
    ],
    price: { kind: "monthly", monthly: 99 },
    payment: "Billed monthly in advance from the agreed start. No payment is taken while this service isn't available.",
    contactLabel: "Digital Care (waitlist)",
    cta: "Join the waitlist",
    placeholder: "Which systems would you want looked after?",
  },
];

/**
 * Withdrawn from the site by the founder on December 21, 2026, while still in validation. Kept as a record of the
 * terms that were published. Nothing here is listed, priced or offered on any page; its old enquiry link opens
 * "Not sure yet" (see SERVICE_ALIASES). It is a different service from AI Administrative Assistant, so nothing may
 * present one as the other. The enquiry inbox still recognises its old form value.
 */
export const withdrawnServices: Offer[] = [
  {
    slug: "ai-assistant",
    name: "AI Assistant Setup",
    group: "operations",
    partOf: "integration",
    availability: "validation",
    summary: "An AI assistant set up for your business, in your own account.",
    description:
      "We configure an AI assistant for your business in your own account, with customized instructions, practical workflows and an organized knowledge pack about your business, then test it with you, train you and hand it over. Nothing is sent automatically, and no customer information goes to the AI service without your authorization and agreed safeguards. You pay any AI subscription directly. We set it up on Gemini, in your own Google account. It drafts; you review and send every message. Don't paste customers' personal details into it: Google may keep chats and have them reviewed. Complex AI integrations are quoted separately.",
    includes: [
      "An AI assistant configured for your business, in your own account",
      "Customized instructions, practical workflows and an organized business knowledge pack",
      "Testing, training and handover",
    ],
    price: { kind: "one-time", amount: 399 },
    payment: ONE_TIME_SETUP_PAYMENT,
    contactLabel: "AI Assistant Setup (in validation)",
    cta: "Ask about AI Assistant Setup",
    placeholder: "What would you like an AI assistant to help with, and which AI tools do you use today?",
  },
];

/** Every service on the site, in display order. */
export const serviceList: Offer[] = offers;

/* ---------- prices ---------- */

function priceOf<K extends Price["kind"]>(slug: OfferSlug, kind: K) {
  const p = getOffer(slug).price;
  if (p.kind !== kind) throw new Error(`Offer ${slug} has price kind ${p.kind}, expected ${kind}`);
  return p as Extract<Price, { kind: K }>;
}

/** Website Plan numbers, used in copy that explains the plan. */
export function planNumbers() {
  const p = priceOf("plan", "plan");
  return {
    upfront: cad(p.upfront),
    monthly: cad(p.monthly),
    months: p.months,
    after: cad(p.after),
    firstYear: cad(p.monthly * p.months),
  };
}

/** Premium Website numbers. */
export function premiumNumbers() {
  const p = priceOf("premium", "build-plus-monthly");
  return { build: cad(p.build), monthly: cad(p.monthly) };
}

/** The big figure for a price, e.g. "$149", "$0", "From $799", "$99". */
export function priceFigure(o: Offer): string {
  const p = o.price;
  switch (p.kind) {
    case "one-time":
      return cad(p.amount);
    case "plan":
      return cad(p.upfront);
    case "build-plus-monthly":
      return cad(p.build);
    case "monthly":
      return cad(p.monthly);
    case "from":
      return `From ${cad(p.amount)}`;
  }
}

/** The line under the figure. */
export function priceNote(o: Offer): string {
  const p = o.price;
  const planned = o.availability === "available" ? "" : " Planned introductory price.";
  switch (p.kind) {
    case "one-time": {
      if (o.slug === "fix") return "one-time, paid after it's fixed and working";
      const addOn = o.addOn ? ` Or ${cad(o.addOn.amount)} as an add-on to ${getOffer(o.addOn.to).name}.` : "";
      return `one-time setup.${addOn}${planned}`;
    }
    case "plan":
      return `upfront, then ${cad(p.monthly)}/month for ${p.months} months, then ${cad(p.after)}/month`;
    case "build-plus-monthly":
      return `build, plus ${cad(p.monthly)}/month from launch`;
    case "monthly":
      return `per month.${planned}`;
    case "from":
      return `setup. Complex integrations start with a ${cad(p.discovery)} discovery (where a meaningful standalone assessment can be delivered), credited toward the setup if you proceed.${planned}`;
  }
}

/** One-line price, e.g. for tables, the contact form and metadata. */
export function priceLine(o: Offer): string {
  if (o.unlisted) return "no longer offered to new customers";
  const p = o.price;
  switch (p.kind) {
    case "one-time":
      return o.addOn
        ? `${cad(p.amount)}, or ${cad(o.addOn.amount)} as an add-on to ${getOffer(o.addOn.to).name}`
        : `${cad(p.amount)} one-time`;
    case "plan":
      return `${cad(p.upfront)} upfront, ${cad(p.monthly)}/month for ${p.months} months, then ${cad(p.after)}/month`;
    case "build-plus-monthly":
      return `${cad(p.build)} + ${cad(p.monthly)}/month`;
    case "monthly":
      return `${cad(p.monthly)}/month`;
    case "from":
      return `From ${cad(p.amount)}`;
  }
}

/** Website Plan first-year total, shown next to the plan's price. */
export function firstYearNote(): string {
  return `${planNumbers().firstYear} in the first year`;
}

/** Payment structure for each offer (Pricing page). */
export function paymentOf(o: Offer): string {
  if (o.slug === "plan") {
    const n = planNumbers();
    return `No upfront build fee. ${n.monthly}/month for ${n.months} months (${n.firstYear} in the first year), then ${n.after}/month. Billed monthly in advance from launch.`;
  }
  if (o.slug === "premium") {
    const n = premiumNumbers();
    return `50% of the build fee upfront, 50% at launch, plus ${n.monthly}/month from launch, billed monthly in advance.`;
  }
  return o.payment;
}

/** Payment structure rules shown on Pricing (no legal terms beyond these). */
export const PAYMENT_RULES = {
  oneTimeSetups:
    "50% after the written scope is signed, 50% on successful completion. These services take no payment until they're available.",
  monthly: "Billed monthly in advance from the agreed start or launch.",
};

/** Every dollar amount the site is allowed to show. Used by the price-consistency check. */
export function allPriceAmounts(): string[] {
  const out = new Set<string>([cad(AUTOMATION_FROM)]);
  for (const o of serviceList) {
    if (o.unlisted) continue;
    const p = o.price;
    if (p.kind === "one-time") out.add(cad(p.amount));
    if (p.kind === "plan") [p.upfront, p.monthly, p.after, p.monthly * p.months].forEach((n) => out.add(cad(n)));
    if (p.kind === "build-plus-monthly") [p.build, p.monthly].forEach((n) => out.add(cad(n)));
    if (p.kind === "monthly") out.add(cad(p.monthly));
    if (p.kind === "from") [p.amount, p.discovery].forEach((n) => out.add(cad(n)));
    if (o.addOn) out.add(cad(o.addOn.amount));
  }
  return [...out];
}

/* ---------- availability ---------- */

export const availabilityInfo: Record<Availability, { badge: string; status: string; note: string }> = {
  available: {
    badge: "Available",
    status: "Available",
    note: "",
  },
  pilot: {
    badge: "Pilot applications open",
    status: "Founding pilot: applications open",
    note: "We're accepting applications for up to three founding pilot customers. Installation starts only after the system passes our own testing. No payment is taken before then, and no date is promised.",
  },
  reservations: {
    badge: "Reservations open",
    status: "Reservations open, subject to successful testing",
    note: "Reserve a setup now. We confirm and schedule it only after our booking setup passes its testing. No payment is taken before then, and no date is promised.",
  },
  validation: {
    badge: "In validation",
    status: "In validation: enquiries open",
    note: "We're validating this service before taking paying customers. Enquiries are open; no payment is taken until it's validated, and no date is promised.",
  },
  discovery: {
    badge: "Quoted per project",
    status: "Quoted after a free first call",
    note: "Tell us which tools you use. We check what's possible before we quote.",
  },
  "coming-soon": {
    badge: "Coming soon",
    status: "Coming soon: join the waitlist",
    note: "No payment is taken and no date is promised.",
  },
};

/* ---------- groups ---------- */

export const groups: { id: GroupId; name: string; title: string; intro: string }[] = [
  {
    id: "websites",
    name: "Websites",
    title: "Websites.",
    intro: "A website that works on a phone and sends enquiries to your inbox.",
  },
  {
    id: "operations",
    name: "Digital Operations",
    title: "Digital Operations.",
    intro:
      "Get enquiries, estimates, bookings and the tools in between working together, in accounts you own. Online Booking is open for enquiries, and we confirm each setup date in writing. Estimate Request Setup and Quote Follow-up are open for founding pilot applications; neither takes payment before it has passed our testing, and no date is promised.",
  },
  {
    id: "care",
    name: "Digital Care",
    title: "Digital Care.",
    intro: "Ongoing care for the operations systems we set up, within limits agreed in writing. Coming soon: join the waitlist.",
  },
];

/** The products in a group (the eight products only). */
export function offersIn(group: GroupId): Offer[] {
  return offers.filter((o) => o.group === group && !o.unlisted);
}

/** The products in a group, each followed by the services shown as part of it (price tables, service cards). */
export function rowsIn(group: GroupId): Offer[] {
  return serviceList.filter((o) => o.group === group && !o.unlisted);
}

export function getOffer(slug: OfferSlug): Offer {
  const o = offers.find((x) => x.slug === slug);
  if (!o) throw new Error(`Unknown offer: ${slug}`);
  return o;
}

/** A product or a service shown as part of one. */
export function getService(slug: ServiceSlug): Offer {
  const o = serviceList.find((x) => x.slug === slug);
  if (!o) throw new Error(`Unknown service: ${slug}`);
  return o;
}

/* ---------- contact form ---------- */

export type ContactOption = {
  slug: ContactSlug;
  /** The value the form submits. The enquiry inbox reads it, so it changes only by agreement. */
  label: string;
  /** What visitors see, when it differs from the submitted value. */
  display?: string;
  offer?: Offer;
  /** Heading the option sits under in the list. */
  group: "Automation for contractors" | "Earlier enquiries" | "Websites" | "Something else";
  /** Not in the public list: nothing is for sale. An old link that names it still works and still submits its value. */
  hidden?: true;
  /** Message placeholder, for options without an offer. */
  placeholder?: string;
};

export const NOT_SURE: ContactOption = { slug: "not-sure", label: "Not sure yet", group: "Something else" };

/**
 * Enquiries about custom AI and the AI products. AI Workforce has no option because it isn't offered. The slugs match the product registry
 * (src/data/registry/products.json), and what may be said about each product comes from src/lib/lifecycle.ts.
 * Labels are letters and spaces only, because our enquiry handling reads them back from the form email.
 */
export const aiEnquiries: ContactOption[] = [
  {
    slug: "custom-ai",
    label: "Custom AI consultation",
    display: "Automation for my contracting business",
    group: "Automation for contractors",
    placeholder: "For example: every evening I rewrite the crew's notes so we can send them to customers. It's about ten jobs a day.",
  },
  ...(
    [
      ["ai-administrative-assistant", "AI Administrative Assistant"],
      ["ai-lead-manager", "AI Lead Manager"],
      ["ai-receptionist", "AI Receptionist"],
      ["ai-customer-support", "AI Customer Support"],
      ["ai-document-processor", "AI Document Processor"],
      ["ai-sales-assistant", "AI Sales Assistant"],
      ["ai-business-analyst", "AI Business Analyst"],
    ] as const
  ).map(([slug, label]) => ({
    slug,
    label,
    group: "Earlier enquiries" as const,
    hidden: true as const,
    placeholder: "How do you handle this work today, and what would you want it to do for you?",
  })),
];

/** The contact form's "What do you need?" options, in this order. */
export const contactOptions: ContactOption[] = [
  ...aiEnquiries,
  ...serviceList.map((o) => ({ slug: o.slug, label: o.contactLabel, display: o.contactDisplay, offer: o, hidden: o.unlisted, group: o.unlisted ? ("Earlier enquiries" as const) : ("Websites" as const) })),
  NOT_SURE,
];

/** What visitors can choose from. */
export const listedOptions = contactOptions.filter((o) => !o.hidden);

/** The optional questions for contractors, shown only with a custom AI enquiry. Plain words: the inbox reads them. */
export const TRADES = ["HVAC", "Plumbing", "Electrical", "Another trade", "Not a contractor"];

/**
 * Older ?service= values still in use (live outreach emails, the Instagram bio link and
 * earlier site links). They keep working and land on today's options.
 */
const SERVICE_ALIASES: Record<string, ContactSlug> = {
  rebuild: "plan",
  "new-site": "plan",
  "website-plan": "plan",
  // Withdrawn or not offered: old links still open a useful enquiry.
  "ai-assistant": "not-sure",
  "ai-workforce": "custom-ai",
};

export function resolveContactSlug(raw: string | null | undefined): { slug: ContactSlug; alias?: string } | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase();
  if (contactOptions.some((o) => o.slug === v)) return { slug: v as ContactSlug };
  if (Object.hasOwn(SERVICE_ALIASES, v)) return { slug: SERVICE_ALIASES[v], alias: v };
  return null;
}

export function getContactOption(slug: ContactSlug | "" | null | undefined): ContactOption | undefined {
  return contactOptions.find((o) => o.slug === slug);
}

export function contactHref(slug: ContactSlug): string {
  return `/contact?service=${slug}`;
}

/** Placeholder for the message box, by option (and by older alias where it said more). */
export function placeholderFor(slug: ContactSlug | "", alias?: string): string {
  if (slug === "plan" && alias === "new-site") return "Tell us about your business and what customers need to find";
  if (slug === "plan" && alias === "rebuild") return "What's your current website, and what isn't working?";
  const o = getContactOption(slug);
  return o?.offer?.placeholder ?? o?.placeholder ?? DEFAULT_PLACEHOLDER;
}

/* ---------- Website Fix terms (shown wherever the Fix is described in detail) ---------- */

export function fixTerms(): { term: string; text: string }[] {
  const amount = priceFigure(getOffer("fix"));
  return [
    {
      term: "Scope",
      text: "One customer-facing problem, agreed in writing by email, with the price, before work starts.",
    },
    { term: "Included", text: "The fix, testing on a phone and a computer, and before-and-after screenshots." },
    {
      term: "Payment",
      text: `${amount} CAD by Interac e-Transfer, due within 7 calendar days after successful delivery. If we can't fix it, there's no charge.`,
    },
    {
      term: "Warranty",
      text: "If the fix stops working within 30 days because of our work, we fix it again at no charge. It doesn't cover changes made by others, platform or hosting outages, or theme or plugin updates.",
    },
    {
      term: "Not included",
      text: "Redesigns, moving platforms or hosts, complex integrations (booking software, payments, e-commerce) and custom-coded apps. Anything else is quoted separately.",
    },
  ];
}
