#!/usr/bin/env node
/**
 * Takes a newer version of the shared product registry into the website, or explains why it can't.
 * Copies only known, publishable fields. Without --write it changes nothing.
 *
 *   node scripts/sync-registry.mjs <registry.json> [--write]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { PRODUCT_IDS, resolveAll } from "../src/lib/lifecycle.ts";

const TARGET = new URL("../src/data/registry/products.json", import.meta.url);

/** Only these fields ever reach the public repository. */
export function publicCopy(src) {
  const s = (v) => (typeof v === "string" ? v : null);
  const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
  return {
    schemaVersion: src.schemaVersion,
    revision: src.revision,
    updated: s(src.updated),
    products: (Array.isArray(src.products) ? src.products : []).map((p) => p ?? {}).map((p) => ({
      id: s(p.id),
      name: s(p.name),
      lifecycle: s(p.lifecycle),
      intendedCustomer: s(p.intendedCustomer),
      problem: s(p.problem),
      limitations: list(p.limitations),
      technical: {
        owner: s(p.technical?.owner),
        validatedCapabilities: (Array.isArray(p.technical?.validatedCapabilities) ? p.technical.validatedCapabilities : []).map((c) => ({
          text: s(c?.text),
          evidence: s(c?.evidence),
        })),
        demo: { kind: s(p.technical?.demo?.kind), evidence: s(p.technical?.demo?.evidence) },
      },
      commercial: {
        owner: s(p.commercial?.owner),
        recommendation: s(p.commercial?.recommendation),
        approvedPublicClaims: list(p.commercial?.approvedPublicClaims),
      },
      release: {
        owner: s(p.release?.owner),
        approved: p.release?.approved === true,
        approvedState: s(p.release?.approvedState),
        approvedOn: s(p.release?.approvedOn),
        reference: s(p.release?.reference),
        priceCad: p.release?.priceCad ?? null,
      },
    })),
  };
}

const LEAK = /\/Users\/|[A-Za-z]:\\|sk-[a-z0-9]|api[_-]?key|password|localhost|@[a-z0-9-]+\.[a-z]{2,}/i;

/** Every reason this version must not be taken. An empty list means it's fine. */
export function refusals(current, next) {
  const out = [];
  if (!Number.isInteger(next.revision)) out.push("the new registry has no revision number");
  else if (next.revision < current.revision) out.push(`revision ${next.revision} is older than the website's ${current.revision}`);
  else if (next.revision === current.revision && JSON.stringify(next) !== JSON.stringify(current))
    out.push(`the content changed but the revision is still ${next.revision}`);
  const ids = next.products.map((p) => p.id);
  for (const id of PRODUCT_IDS) if (!ids.includes(id)) out.push(`${id} is missing`);
  for (const id of ids) if (!PRODUCT_IDS.includes(id)) out.push(`${id} is not one of the approved products`);
  for (const r of resolveAll(next)) for (const p of r.problems) out.push(`${r.id}: ${p}`);
  const leak = JSON.stringify(next).match(LEAK);
  if (leak) out.push(`text that must not be public: "${leak[0]}"`);
  return [...new Set(out)];
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const file = process.argv[2];
  if (!file) {
    console.error("Usage: node scripts/sync-registry.mjs <registry.json> [--write]");
    process.exit(2);
  }
  const current = JSON.parse(readFileSync(TARGET, "utf8"));
  const next = publicCopy(JSON.parse(readFileSync(file, "utf8")));
  const no = refusals(current, next);
  if (no.length) {
    console.error(`REFUSED:\n${no.map((r) => `  ${r}`).join("\n")}`);
    process.exit(1);
  }
  const before = resolveAll(current);
  const changes = resolveAll(next).filter((r, i) => r.state !== before[i].state);
  console.log(`Revision ${current.revision} -> ${next.revision}`);
  console.log(changes.length ? changes.map((r) => `  ${r.name}: now ${r.policy.label}`).join("\n") : "  No status changes.");
  if (process.argv.includes("--write")) {
    writeFileSync(TARGET, `${JSON.stringify(next, null, 2)}\n`);
    console.log("Written. Now run the registry tests and the build.");
  } else console.log("Nothing written. Add --write to take it.");
}
