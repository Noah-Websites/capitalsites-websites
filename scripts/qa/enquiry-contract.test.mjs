/** The enquiry form's agreement with the inbox that reads it. Changing any of this needs both sides to agree first. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { aiEnquiries, contactOptions, listedOptions, resolveContactSlug, serviceList, TRADES, withdrawnServices } from "../../src/data/offers.ts";
import { PRODUCT_IDS, PRODUCT_NAMES } from "../../src/lib/lifecycle.ts";

const form = readFileSync("src/components/ContactForm.tsx", "utf8");

test("AI options use plain labels and short values", () => {
  for (const o of aiEnquiries) {
    assert.match(o.label, /^[A-Za-z ]{1,40}$/, o.label);
    assert.match(o.slug, /^[A-Za-z _-]{1,40}$/, o.slug);
  }
});

test("every product we offer has one option, named as the product", () => {
  const offered = PRODUCT_IDS.filter((id) => id !== "ai-workforce");
  for (const id of offered) assert.equal(aiEnquiries.find((o) => o.slug === id)?.label, PRODUCT_NAMES[id]);
  assert.equal(aiEnquiries.length, offered.length + 1);
});

test("no product is in the public list, but an old link still picks and submits it", () => {
  assert.ok(listedOptions.some((o) => o.slug === "custom-ai"));
  for (const id of PRODUCT_IDS) {
    assert.ok(!listedOptions.some((o) => o.slug === id), id);
    if (id !== "ai-workforce") assert.equal(resolveContactSlug(id).slug, id);
  }
  // Every AI product, and Software Integration.
  assert.equal(listedOptions.length, contactOptions.length - (aiEnquiries.length - 1) - 1);
});

test("the contractor questions are sent only when answered, on one line, without the inbox's separator", () => {
  assert.ok(form.includes('name={phone.trim() ? "phone" : undefined}'));
  assert.ok(form.includes('name={trade ? "industry" : undefined}'));
  assert.ok(form.includes('name={software.trim() ? "current_software" : undefined}'));
  assert.ok(form.includes('replaceAll("|", "/")'));
  assert.ok(form.indexOf("{customAi && (") < form.indexOf('"phone" : undefined'));
  assert.ok(form.indexOf('"phone" : undefined') < form.indexOf('"industry"'));
  assert.ok(form.indexOf('name="message"') < form.indexOf('"industry"'));
  assert.ok(form.indexOf('"current_software"') < form.indexOf("ATTRIBUTION_KEYS.map"));
  for (const x of TRADES) assert.match(x, /^[A-Za-z ]{1,40}$/);
});

test("withdrawn and unavailable services can't be picked, and their old links still work", () => {
  for (const s of ["ai-assistant", "ai-workforce"]) assert.ok(!contactOptions.some((o) => o.slug === s), s);
  assert.equal(resolveContactSlug("ai-assistant").slug, "not-sure");
  assert.equal(resolveContactSlug("ai-workforce").slug, "custom-ai");
  assert.equal(resolveContactSlug("integration").slug, "integration");
  assert.ok(!listedOptions.some((o) => o.slug === "integration"));
  assert.equal(contactOptions.find((o) => o.slug === "integration").label, "Software Integration (discovery enquiry)");
  for (const w of withdrawnServices) assert.ok(!serviceList.includes(w), w.name);
});

test("visitors never see the old booking date, though the inbox still gets the value it knows", () => {
  for (const o of contactOptions) assert.doesNotMatch(o.display ?? o.label, /December|Dec 23/);
});

test("website options keep their values", () => {
  const slugs = contactOptions.map((o) => o.slug);
  for (const s of ["fix", "plan", "premium", "booking", "estimate-requests", "not-sure"]) assert.ok(slugs.includes(s), s);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(new Set(contactOptions.map((o) => o.label)).size, contactOptions.length);
});

test("website products submit exactly what the live form submits", () => {
  const live = { fix: "Website Fix", plan: "Website Plan", premium: "Premium Website", booking: "Online Booking (setups from December 23)" };
  for (const [slug, label] of Object.entries(live)) assert.equal(contactOptions.find((o) => o.slug === slug)?.label, label);
});

test("fields, order and destination are unchanged", () => {
  const names = [...form.matchAll(/\bname="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names, ["_captcha", "_subject", "_template", "_next", "_honey", "service", "package", "name", "business_name", "email", "current_website", "message"]);
  assert.ok(form.includes('FORM_ACTION = "https://formsubmit.co/capitalsitesottawa@gmail.com"'));
  assert.ok(form.indexOf("ATTRIBUTION_KEYS.map") > form.indexOf('name="message"'));
});

test("the form never asks for sensitive data", () => {
  assert.doesNotMatch(form, /type="(password|file)"/);
});

test("every enquiry form uses the shared form, which adds no field of its own", () => {
  const shared = readFileSync("src/components/LeadForm.tsx", "utf8");
  assert.doesNotMatch(shared, /<input|<textarea|<select|createElement/);
  for (const f of ["src/components/ContactForm.tsx", "src/components/Assessment.tsx", "src/app/audit/page.tsx"]) {
    const s = readFileSync(f, "utf8");
    assert.match(s, /<LeadForm\b/, f);
    assert.match(s, /<SendButton>/, f);
    assert.doesNotMatch(s, /<form[^>]*method="POST"/, f);
  }
});

test("audit and assessment fields and their order are unchanged", () => {
  const names = (f) => [...readFileSync(f, "utf8").matchAll(/\bname="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names("src/app/audit/page.tsx"), ["_captcha", "_subject", "_template", "_next", "_honey", "name", "email", "website_url"]);
  assert.deepEqual(names("src/components/Assessment.tsx"), ["_captcha", "_subject", "_template", "_next", "_honey", "service", "message", "name", "business_name", "email", "phone", "current_website", "industry", "location", "self_check"]);
});
