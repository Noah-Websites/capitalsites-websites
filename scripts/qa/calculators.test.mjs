/** Unit tests for the calculators' maths and the self-check. Run: node --test scripts/qa/calculators.test.mjs (Node 22.18+) */
import test from "node:test";
import assert from "node:assert/strict";
import { adminCost, amount, dollars, missedEnquiries, parseNumber, paybackText, payoff } from "../../src/lib/calculators.ts";
import { QUESTIONS, findings, summaryText } from "../../src/lib/self-check.ts";

test("parseNumber accepts the ways people type numbers", () => {
  for (const [raw, v] of [["1,200", 1200], ["$45", 45], ["30 %", 30], [" 2.5 ", 2.5], [".5", 0.5], ["0", 0], ["7,5", 7.5], ["$32,50", 32.5], ["1,234,567.5", 1234567.5], ["1 200", 1200]])
    assert.deepEqual(parseNumber(raw), { ok: true, value: v }, raw);
});
test("parseNumber rejects blanks, words, negatives and values over the limit", () => {
  assert.equal(parseNumber("").reason, "empty");
  assert.equal(parseNumber("   ").reason, "empty");
  for (const bad of ["abc", "1.2.3", "12x", "1e5", "--1", "$", "%", "NaN", "Infinity", "7,", "1,2,3", "12,34,567", "7,5.5", "1234,5678"]) assert.equal(parseNumber(bad).reason, "invalid", bad);
  assert.equal(parseNumber("-5").reason, "negative");
  assert.equal(parseNumber("-$5").reason, "negative");
  assert.equal(parseNumber("101", 100).reason, "too-big");
  assert.equal(parseNumber("100", 100).ok, true);
});

test("admin cost: worked by hand", () => {
  // 10 h/week x 48 weeks = 480 h/year; x 40 = 19,200/year = 1,600/month. Save 25% = 400/month, less 50 = 350.
  const r = adminCost({ hoursPerWeek: [4, 3, 2, 1], hourValue: 40, weeksPerYear: 48, improvement: { percent: 25, setupCost: 700, monthlyCost: 50 } });
  assert.equal(r.hoursPerWeek, 10);
  assert.equal(r.hoursPerYear, 480);
  assert.equal(r.costPerYear, 19200);
  assert.equal(r.costPerMonth, 1600);
  assert.equal(r.scenarios.full.net, 350);
  assert.equal(r.scenarios.full.paybackMonths, 2);
  assert.equal(r.scenarios.full.firstYear, 3500);
  assert.equal(r.scenarios.half.net, 150);
});
test("missed enquiries: worked by hand", () => {
  // 40 x 25% = 10 missed; x 30% = 3 jobs; x 500 = 1,500 in sales; x 40% = 600 contribution. Rescue 50% = 300/month.
  const r = missedEnquiries({ enquiriesPerMonth: 40, missedPercent: 25, winPercent: 30, jobValue: 500, marginPercent: 40, improvement: { percent: 50, setupCost: 300, monthlyCost: 0 } });
  assert.equal(r.missed, 10);
  assert.equal(r.jobs, 3);
  assert.equal(r.salesPerMonth, 1500);
  assert.equal(r.contributionPerMonth, 600);
  assert.equal(r.scenarios.full.net, 300);
  assert.equal(r.scenarios.full.paybackMonths, 1);
  assert.equal(r.scenarios.half.paybackMonths, 2);
});
test("no improvement entered means no payoff is claimed", () => {
  assert.equal(adminCost({ hoursPerWeek: [1], hourValue: 1, weeksPerYear: 1, improvement: null }).scenarios, null);
});
test("zeros stay zero and never divide by zero", () => {
  const r = missedEnquiries({ enquiriesPerMonth: 0, missedPercent: 0, winPercent: 0, jobValue: 0, marginPercent: 0, improvement: { percent: 0, setupCost: 0, monthlyCost: 0 } });
  assert.equal(r.contributionPerMonth, 0);
  assert.equal(r.scenarios.full.paybackMonths, null);
});
test("payback only when the net benefit is positive", () => {
  assert.equal(payoff(100, 500, 100).paybackMonths, null);
  assert.equal(payoff(50, 500, 100).paybackMonths, null);
  assert.equal(payoff(50, 500, 100).firstYear, -1100);
  assert.match(paybackText(payoff(50, 500, 100), 500), /Doesn't pay for itself/);
  assert.match(paybackText(payoff(100, 0, 0), 0), /No one-time cost/);
  assert.equal(paybackText(payoff(1000, 100, 0), 100), "Less than a month");
  assert.equal(paybackText(payoff(1, 10000, 0), 10000), "More than 10 years");
});
test("display", () => {
  assert.equal(dollars(1234.5), "$1,235");
  assert.equal(dollars(-1100), "−$1,100");
  assert.equal(dollars(-0.2), "$0");
  assert.equal(amount(2.34), "2.3");
  assert.equal(amount(23.4), "23");
});

test("self-check: all yes finds nothing", () => {
  const a = Object.fromEntries(QUESTIONS.map((q) => [q.id, "yes"]));
  assert.deepEqual(findings(a), []);
});
test("self-check: at most three, 'no' ahead of 'not sure', in question order", () => {
  const all = (v) => Object.fromEntries(QUESTIONS.map((q) => [q.id, v]));
  assert.deepEqual(findings(all("no")).map((q) => q.id), QUESTIONS.slice(0, 3).map((q) => q.id));
  const last = QUESTIONS.at(-1).id;
  assert.equal(findings({ ...all("unsure"), [last]: "no" })[0].id, last);
  assert.deepEqual(findings({}), []);
});
test("self-check summary lists only answered questions", () => {
  const t = summaryText({ [QUESTIONS[0].id]: "no" });
  assert.ok(t.includes(QUESTIONS[0].question) && t.includes("No"));
  assert.equal(t.split("\n").length, 1);
});
