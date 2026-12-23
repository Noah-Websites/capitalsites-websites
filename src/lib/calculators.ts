/**
 * The maths behind the two free calculators (/resources/admin-cost-calculator and
 * /resources/missed-enquiry-calculator). Pure functions: nothing here reads the page, stores or sends anything.
 *
 * Rules:
 * - Every number comes from the visitor. There are no hidden rates, industry averages or suggested savings.
 * - Results are estimates of the visitor's own assumptions, never a promise. A payback time is given only when
 *   the monthly benefit is larger than the monthly cost.
 * - Half of the assumed improvement is always shown next to the full figure, because the assumption is the
 *   weakest number in the sum.
 *
 * Tests: node --test scripts/qa/calculators.test.mjs
 */

export type Parsed = { ok: true; value: number } | { ok: false; reason: "empty" | "invalid" | "negative" | "too-big" };

/** Reads a typed number: thousands commas, a decimal comma (7,5), a leading dollar sign and a trailing % all work. Blank, words, negatives and values over max don't. */
export function parseNumber(raw: string, max = Number.MAX_SAFE_INTEGER): Parsed {
  const t = raw.trim();
  if (!t) return { ok: false, reason: "empty" };
  let cleaned = t.replace(/\s/g, "").replace(/^(-?)\$/, (_m, sign: string) => sign).replace(/%$/, "");
  if (/^-?\d{1,3}(,\d{3})+(\.\d*)?$/.test(cleaned)) cleaned = cleaned.replace(/,/g, "");
  else if (/^-?\d*,\d{1,2}$/.test(cleaned)) cleaned = cleaned.replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return { ok: false, reason: "invalid" };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { ok: false, reason: "invalid" };
  if (value < 0) return { ok: false, reason: "negative" };
  if (value > max) return { ok: false, reason: "too-big" };
  return { ok: true, value };
}

export type Payoff = {
  /** Benefit before costs, per month. */
  gross: number;
  /** Benefit after the monthly cost, per month. Can be negative. */
  net: number;
  /** Months to earn back the one-time cost. null when there is no positive net benefit. 0 when nothing was paid. */
  paybackMonths: number | null;
  /** First twelve months: net benefit minus the one-time cost. Can be negative. */
  firstYear: number;
};

export function payoff(gross: number, setupCost: number, monthlyCost: number): Payoff {
  const net = gross - monthlyCost;
  return {
    gross,
    net,
    paybackMonths: net > 0 ? setupCost / net : null,
    firstYear: net * 12 - setupCost,
  };
}

export type Improvement = { percent: number; setupCost: number; monthlyCost: number };
export type Scenarios = { half: Payoff; full: Payoff };

function scenarios(monthlyBase: number, i: Improvement | null): Scenarios | null {
  if (!i) return null;
  const at = (pct: number) => payoff((monthlyBase * pct) / 100, i.setupCost, i.monthlyCost);
  return { half: at(i.percent / 2), full: at(i.percent) };
}

export type AdminInput = {
  /** Hours a week on each kind of admin. */
  hoursPerWeek: number[];
  /** What an hour of that person's time is worth, in dollars. */
  hourValue: number;
  weeksPerYear: number;
  /** Share of the admin time the visitor thinks they could save, and what that would cost. null to skip. */
  improvement: Improvement | null;
};

export function adminCost({ hoursPerWeek, hourValue, weeksPerYear, improvement }: AdminInput) {
  const weekly = hoursPerWeek.reduce((a, b) => a + b, 0);
  const hoursPerYear = weekly * weeksPerYear;
  const costPerYear = hoursPerYear * hourValue;
  const costPerMonth = costPerYear / 12;
  return { hoursPerWeek: weekly, hoursPerYear, costPerYear, costPerMonth, scenarios: scenarios(costPerMonth, improvement) };
}

export type MissedInput = {
  enquiriesPerMonth: number;
  /** % of enquiries that get no reply, or a reply too late to matter. */
  missedPercent: number;
  /** % of answered enquiries that become paid jobs. */
  winPercent: number;
  jobValue: number;
  /** % of the job's price left after materials, labour and other direct costs. */
  marginPercent: number;
  /** Share of the missed enquiries the visitor thinks they could answer in time, and what that would cost. null to skip. */
  improvement: Improvement | null;
};

export function missedEnquiries({ enquiriesPerMonth, missedPercent, winPercent, jobValue, marginPercent, improvement }: MissedInput) {
  const missed = (enquiriesPerMonth * missedPercent) / 100;
  const jobs = (missed * winPercent) / 100;
  const salesPerMonth = jobs * jobValue;
  const contributionPerMonth = (salesPerMonth * marginPercent) / 100;
  return { missed, jobs, salesPerMonth, contributionPerMonth, scenarios: scenarios(contributionPerMonth, improvement) };
}

/* ---------- display ---------- */

/** Whole dollars, with a proper minus sign for losses. */
export function dollars(n: number): string {
  const r = Math.round(n);
  const abs = Math.abs(r).toLocaleString("en-CA");
  return `${r < 0 ? "−" : ""}$${abs}`;
}

/** One decimal under 10, whole numbers above. */
export function amount(n: number): string {
  const v = Math.abs(n) < 10 ? Math.round(n * 10) / 10 : Math.round(n);
  return v.toLocaleString("en-CA");
}

export function paybackText(p: Payoff, setupCost: number): string {
  if (p.paybackMonths === null) return "Doesn't pay for itself on these numbers";
  if (setupCost === 0) return "No one-time cost to earn back";
  if (p.paybackMonths < 1) return "Less than a month";
  const m = Math.ceil(p.paybackMonths * 10) / 10;
  if (m > 120) return "More than 10 years";
  return `About ${amount(m)} ${m === 1 ? "month" : "months"}`;
}
