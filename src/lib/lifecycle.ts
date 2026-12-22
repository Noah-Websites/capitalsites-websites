/**
 * Release controls for the AI products.
 *
 * The registry (src/data/registry/products.json) says what state each product is in. This file decides what the
 * website may say and offer in that state. It fails closed: anything missing, unknown, contradictory or not
 * approved is treated as "in-development", which allows no price, no pilot, no validated claim and no order.
 *
 * Owners: Product Development writes `technical`, Product Strategy writes `commercial`, and only the founder's
 * recorded approval in `release` can open a pilot or a release. No state can take a payment: every call to action
 * is an enquiry that a person answers.
 *
 * No imports, so the check scripts can load it directly with Node.
 */

export const PRODUCT_NAMES = {
  "ai-administrative-assistant": "AI Administrative Assistant",
  "ai-lead-manager": "AI Lead Manager",
  "ai-receptionist": "AI Receptionist",
  "ai-customer-support": "AI Customer Support",
  "ai-document-processor": "AI Document Processor",
  "ai-sales-assistant": "AI Sales Assistant",
  "ai-business-analyst": "AI Business Analyst",
  "ai-workforce": "AI Workforce",
} as const;
export type ProductId = keyof typeof PRODUCT_NAMES;
export const PRODUCT_IDS = Object.keys(PRODUCT_NAMES) as ProductId[];

export const LIFECYCLES = [
  "in-development",
  "internal-validation",
  "pilot-authorized",
  "commercially-released",
  "temporarily-suspended",
] as const;
export type Lifecycle = (typeof LIFECYCLES)[number];
/** Used whenever the registry can't be trusted. */
export const FALLBACK: Lifecycle = "in-development";

export type Policy = {
  label: string;
  /** Shown beside the product, wherever it appears. */
  statement: string;
  /** Where capabilities are described: planned, or what it does. */
  capabilitiesTitle: string;
  mayShowPrice: boolean;
  mayShowValidated: boolean;
  /** Every action is an enquiry. There is deliberately no "buy" or "book" kind. */
  cta: { kind: "register-interest" | "ask-about-pilot" | "ask-for-quote" | "general-enquiry"; label: string };
};

export const POLICY: Record<Lifecycle, Policy> = {
  "in-development": {
    label: "In development",
    statement: "We're building this now. It isn't for sale, it has no price and we haven't set a date.",
    capabilitiesTitle: "What we're building it to do",
    mayShowPrice: false,
    mayShowValidated: false,
    cta: { kind: "register-interest", label: "Register interest" },
  },
  "internal-validation": {
    label: "Internal validation",
    statement: "It's built and we're testing it ourselves. It isn't for sale, it has no price and we haven't set a date.",
    capabilitiesTitle: "What we're testing it to do",
    mayShowPrice: false,
    mayShowValidated: true,
    cta: { kind: "register-interest", label: "Register interest" },
  },
  "pilot-authorized": {
    label: "Pilot",
    statement: "A small number of businesses can ask to join a pilot. Terms are agreed in writing first, and it isn't on general sale.",
    capabilitiesTitle: "What the pilot covers",
    mayShowPrice: false,
    mayShowValidated: true,
    cta: { kind: "ask-about-pilot", label: "Ask about the pilot" },
  },
  "commercially-released": {
    label: "Available",
    statement: "Available now. We confirm the scope and price in writing before any work starts.",
    capabilitiesTitle: "What it does",
    mayShowPrice: true,
    mayShowValidated: true,
    cta: { kind: "ask-for-quote", label: "Ask for a quote" },
  },
  "temporarily-suspended": {
    label: "Paused",
    statement: "This product is paused, and we aren't taking new requests for it.",
    capabilitiesTitle: "What it was designed to do",
    mayShowPrice: false,
    mayShowValidated: false,
    cta: { kind: "general-enquiry", label: "Talk to us about custom AI" },
  },
};

export type DemoKind = "none" | "illustrative" | "functional";
export type ResolvedProduct = {
  id: ProductId;
  name: string;
  state: Lifecycle;
  policy: Policy;
  /** Only capabilities with an evidence reference, and only in a state that may show them. */
  validated: string[];
  priceCad: number | null;
  demo: DemoKind;
  /** Why the registry entry was restricted, for the check script. Never shown on the site. */
  problems: string[];
};

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const text = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

/** The founder's approvals are numbered FD-..., so a note such as "pending" can't pass for one. */
const APPROVAL_REF = /^FD-[A-Za-z0-9-]{1,40}$/;
/** Test evidence is numbered too: letters, a hyphen, then the reference. */
const EVIDENCE_REF = /^[A-Z]{1,6}-[A-Za-z0-9-]{1,60}$/;
const evidence = (v: unknown): v is string => typeof v === "string" && EVIDENCE_REF.test(v);
/** The products didn't exist before this, so an earlier approval is a mistake. */
const FIRST_APPROVAL = "2026-12-01";
const MAX_PRICE = 100_000;

/** A real calendar date, not in the future. */
export function pastDate(v: unknown, today: string): boolean {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v && v <= today;
}

const today = () => new Date().toISOString().slice(0, 10);

/** What the website may treat this product as, whatever the registry claims. */
export function resolveProduct(registry: unknown, id: ProductId, now = today()): ResolvedProduct {
  const problems: string[] = [];
  const reg = obj(registry);
  const list = Array.isArray(reg.products) ? reg.products : [];
  if (reg.schemaVersion !== 1) problems.push("registry schemaVersion is not 1");
  if (!Number.isInteger(reg.revision) || (reg.revision as number) < 0) problems.push("registry has no revision number");
  const matches = list.map(obj).filter((p) => p.id === id);
  if (matches.length !== 1) problems.push(matches.length ? "listed more than once" : "not in the registry");

  const entry = matches[0] ?? {};
  const technical = obj(entry.technical);
  const commercial = obj(entry.commercial);
  const release = obj(entry.release);
  if (matches.length === 1) {
    if (entry.name !== PRODUCT_NAMES[id]) problems.push("name does not match the approved name");
    if (technical.owner !== "product-development") problems.push("technical owner is not product-development");
    if (commercial.owner !== "product-strategy") problems.push("commercial owner is not product-strategy");
    if (release.owner !== "founder") problems.push("release owner is not the founder");
  }

  const claimed = LIFECYCLES.find((l) => l === entry.lifecycle);
  const caps = Array.isArray(technical.validatedCapabilities) ? technical.validatedCapabilities.map(obj) : [];
  const evidenced = caps.filter((c) => text(c.text) && evidence(c.evidence));
  const needsApproval = claimed === "pilot-authorized" || claimed === "commercially-released";
  if (matches.length === 1 && !claimed) problems.push("unknown lifecycle value");
  const approved =
    release.approved === true &&
    pastDate(release.approvedOn, now) &&
    (release.approvedOn as string) >= FIRST_APPROVAL &&
    typeof release.reference === "string" &&
    APPROVAL_REF.test(release.reference);
  if (release.approved === true && !approved) problems.push("release approval has no valid date or reference");
  if (needsApproval && !approved) problems.push(`${claimed} without a recorded founder approval`);
  // An approval opens one state only: a pilot approval can't open a sale.
  if (needsApproval && release.approvedState !== claimed) problems.push(`the founder's approval is not for ${claimed}`);
  if (needsApproval && !evidenced.length) problems.push(`${claimed} without any tested capability`);
  const hasPrice = release.priceCad !== null && release.priceCad !== undefined;
  const validPrice = Number.isInteger(release.priceCad) && (release.priceCad as number) > 0 && (release.priceCad as number) <= MAX_PRICE;
  if (hasPrice && !validPrice) problems.push("price is not a whole dollar amount in range");
  if (hasPrice && claimed !== "commercially-released") problems.push("price recorded before a commercial release");

  // A suspension always holds, even in an entry with other faults or listed twice: it only takes things away.
  const suspended = matches.some((p) => p.lifecycle === "temporarily-suspended");
  const state: Lifecycle = suspended ? "temporarily-suspended" : problems.length || !claimed ? FALLBACK : claimed;
  const policy = POLICY[state];
  const validated = policy.mayShowValidated ? evidenced.map((c) => (c.text as string).trim()) : [];
  const d = obj(technical.demo);
  const demo: DemoKind = d.kind === "functional" && evidence(d.evidence) && state !== FALLBACK ? "functional" : d.kind === "none" ? "none" : "illustrative";
  return {
    id,
    name: PRODUCT_NAMES[id],
    state,
    policy,
    validated,
    priceCad: policy.mayShowPrice && approved && validPrice ? (release.priceCad as number) : null,
    demo,
    problems,
  };
}

export const resolveAll = (registry: unknown, now?: string) => PRODUCT_IDS.map((id) => resolveProduct(registry, id, now));
