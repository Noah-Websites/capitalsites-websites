// Release controls: node --test scripts/qa/registry.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FALLBACK, LIFECYCLES, POLICY, PRODUCT_IDS, PRODUCT_NAMES, resolveAll, resolveProduct } from "../../src/lib/lifecycle.ts";
import { contactOptions, resolveContactSlug } from "../../src/data/offers.ts";
import { publicCopy, refusals } from "../sync-registry.mjs";

const real = JSON.parse(readFileSync(new URL("../../src/data/registry/products.json", import.meta.url), "utf8"));
const NOW = "2026-12-21";
const ID = "ai-lead-manager";
const edit = (fn) => {
  const r = structuredClone(real);
  fn(r.products.find((p) => p.id === ID), r);
  return r;
};
const approve = (p, state = "commercially-released") => {
  Object.assign(p.release, { approved: true, approvedState: state, approvedOn: "2026-12-20", reference: "FD-1" });
  p.technical.validatedCapabilities = [{ text: "Scores by rule", evidence: "E-1" }];
};
const one = (r) => resolveProduct(r, ID, NOW);

test("the committed registry is valid", () => {
  for (const r of resolveAll(real)) assert.deepEqual(r.problems, [], r.id);
});

test("broken registries fall back to the restrictive state", () => {
  for (const bad of [null, undefined, 7, "x", [], {}, { products: "no" }, { schemaVersion: 1, revision: 1, products: [] }])
    for (const r of resolveAll(bad, NOW)) {
      assert.equal(r.state, FALLBACK);
      assert.equal(r.priceCad, null);
      assert.ok(r.problems.length);
    }
});

test("an unknown, missing or differently written state falls back", () => {
  for (const v of ["released", "Commercially-Released", "", null, undefined, true, 3])
    assert.equal(one(edit((p) => { approve(p); p.lifecycle = v; })).state, FALLBACK);
});

test("a pilot or release needs the founder's approval, a real past date and a reference", () => {
  const broken = [
    () => {},
    (p) => { approve(p); p.release.approved = "true"; },
    (p) => { approve(p); p.release.approvedOn = null; },
    (p) => { approve(p); p.release.approvedOn = "2026-02-30"; },
    (p) => { approve(p); p.release.approvedOn = "2027-01-01"; },
    (p) => { approve(p); p.release.reference = " "; },
    (p) => { approve(p); p.release.owner = "product-development"; },
    (p) => { approve(p); p.release.reference = "\u200b"; },
    (p) => { approve(p); p.release.reference = "NOT APPROVED - pending"; },
    (p) => { approve(p); p.release.approvedOn = "1900-01-01"; },
    (p) => { approve(p); p.technical.validatedCapabilities = []; },
    (p) => { approve(p); p.technical.validatedCapabilities = [{ text: "x", evidence: "none" }]; },
  ];
  for (const lifecycle of ["pilot-authorized", "commercially-released"])
    for (const b of broken)
      assert.equal(one(edit((p) => { b(p); if (p.release.approvedState) p.release.approvedState = lifecycle; p.lifecycle = lifecycle; })).state, FALLBACK);
  assert.equal(one(edit((p) => { approve(p, "pilot-authorized"); p.lifecycle = "pilot-authorized"; })).state, "pilot-authorized");
  assert.equal(one(edit((p) => { approve(p); p.lifecycle = "commercially-released"; })).state, "commercially-released");
});

test("an approval opens only the state it names", () => {
  assert.equal(one(edit((p) => { approve(p, "pilot-authorized"); p.lifecycle = "commercially-released"; })).state, FALLBACK);
  assert.equal(one(edit((p) => { approve(p, undefined); delete p.release.approvedState; p.lifecycle = "commercially-released"; })).state, FALLBACK);
});

test("a price shows only for an approved release", () => {
  const priced = (lifecycle) => one(edit((p) => { approve(p); p.lifecycle = lifecycle; p.release.priceCad = 500; }));
  assert.equal(priced("commercially-released").priceCad, 500);
  for (const l of LIFECYCLES.filter((l) => l !== "commercially-released")) assert.equal(priced(l).priceCad, null, l);
  for (const v of [0, -5, 9.5, "500", NaN, 1e21]) {
    const r = one(edit((p) => { approve(p); p.lifecycle = "commercially-released"; p.release.priceCad = v; }));
    assert.equal(r.priceCad, null);
    assert.equal(r.state, FALLBACK);
  }
});

test("validated capabilities need evidence and a state that may show them", () => {
  const caps = [{ text: "Scores by rule", evidence: "E-1" }, { text: "No evidence" }, { evidence: "E-2" }];
  assert.deepEqual(one(edit((p) => { p.technical.validatedCapabilities = caps; })).validated, []);
  assert.deepEqual(one(edit((p) => { p.lifecycle = "internal-validation"; p.technical.validatedCapabilities = caps; })).validated, ["Scores by rule"]);
});

test("a demo is called functional only with evidence, after development", () => {
  const demo = (lifecycle, evidence) => one(edit((p) => { p.lifecycle = lifecycle; p.technical.demo = { kind: "functional", evidence }; })).demo;
  assert.equal(demo("in-development", "E-1"), "illustrative");
  assert.equal(demo("internal-validation", null), "illustrative");
  assert.equal(demo("internal-validation", "E-1"), "functional");
});

test("a pause holds even in a faulty entry, and duplicates are never trusted", () => {
  assert.equal(one(edit((p) => { p.lifecycle = "temporarily-suspended"; p.release.owner = "x"; })).state, "temporarily-suspended");
  assert.equal(one(edit((p, r) => { r.products.push({ ...structuredClone(p), lifecycle: "temporarily-suspended" }); })).state, "temporarily-suspended");
  assert.equal(one(edit((p, r) => { approve(p); p.lifecycle = "commercially-released"; r.products.push(structuredClone(p)); })).state, FALLBACK);
});

test("no state offers a purchase, and unreleased states say so", () => {
  for (const l of LIFECYCLES) {
    assert.doesNotMatch(POLICY[l].cta.label, /buy|order|purchase|checkout|book|subscribe|start/i);
    if (l !== "commercially-released") {
      assert.equal(POLICY[l].mayShowPrice, false);
      assert.notEqual(POLICY[l].label, "Available");
    }
  }
});

test("enquiry values match the registry, and labels suit the enquiry parser", () => {
  const offered = PRODUCT_IDS.filter((id) => id !== "ai-workforce"); // not offered, so it has no option
  for (const id of offered) {
    assert.equal(resolveContactSlug(id)?.slug, id);
    assert.equal(contactOptions.find((o) => o.slug === id).label, PRODUCT_NAMES[id]);
  }
  for (const id of ["custom-ai", ...offered]) {
    const o = contactOptions.find((x) => x.slug === id);
    assert.match(o.label, /^[A-Za-z ]{1,40}$/);
    assert.equal(o.offer, undefined, "an unreleased product has no offer, so no price");
  }
});

test("a made-up ?service= value picks nothing", () => {
  for (const v of ["constructor", "__proto__", "toString", "bogus", "", null]) assert.equal(resolveContactSlug(v), null, String(v));
});

test("older ?service= values still work", () => {
  const want = { fix: "fix", plan: "plan", rebuild: "plan", "new-site": "plan", "website-plan": "plan", premium: "premium", booking: "booking",
    integration: "integration", "ai-assistant": "not-sure", care: "care", "estimate-requests": "estimate-requests", "quote-follow-up": "quote-follow-up", "not-sure": "not-sure" };
  for (const [k, v] of Object.entries(want)) assert.equal(resolveContactSlug(k)?.slug, v, k);
});

test("the sync refuses old, silent, incomplete, unapproved or leaking versions", () => {
  const cur = publicCopy(real);
  const next = (fn) => publicCopy(edit((p, r) => { r.revision = cur.revision + 1; fn(p, r); }));
  assert.deepEqual(refusals(cur, next(() => {})), []);
  assert.ok(refusals(cur, next((p, r) => { r.revision = cur.revision - 1; })).length);
  assert.ok(refusals(cur, next((p, r) => { r.revision = cur.revision; p.problem = "x"; })).length);
  assert.ok(refusals(cur, next((p, r) => { r.products.pop(); })).length);
  assert.ok(refusals(cur, next((p, r) => { r.products[0] = null; })).length);
  assert.ok(refusals(cur, next((p) => { p.lifecycle = "commercially-released"; })).length);
  assert.ok(refusals(cur, next((p) => { p.problem = "see /Users/someone/notes"; })).length);
  assert.equal("secret" in next((p) => { p.secret = "x"; }).products[1], false);
});
