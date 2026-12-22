/**
 * Demonstrations. Each scenario is a fixed, fictional example that runs in the visitor's browser: no AI is called,
 * nothing is sent and nothing costs money. Whether a demonstration may be called "functional" is decided by the
 * product registry (src/lib/lifecycle.ts), never here.
 *
 * A recorded or live demonstration can be added later by giving a scenario a `media` entry.
 */
import type { DemoKind, ProductId } from "@/lib/lifecycle";

/** Text from the source. `f` ties the words to the finding they were used for. */
export type Part = string | { t: string; f: string };

export type Scenario = {
  id: string;
  /** Short label on the switcher. */
  tab: string;
  source: { kind: string; from: string; when: string; body: Part[][] };
  found: { f: string; label: string; value: string }[];
  /** Something the system could not settle, left for the person. */
  unsure?: string;
  output: { title: string; lines: string[] };
  approve: { label: string; done: string };
  hold: { label: string; done: string };
  media?: { kind: "video" | "image"; src: string; poster?: string; alt: string; transcript?: string };
};

export const DEMO_LABEL: Record<Exclude<DemoKind, "none">, { name: string; note: string }> = {
  illustrative: {
    name: "Illustration",
    note: "A fixed example with a fictional business. No AI runs on this page and nothing is sent.",
  },
  functional: {
    name: "Working demonstration",
    note: "Recorded from the product with fictional data. It isn't a customer's system.",
  },
};

/** Examples of custom work that don't belong to a product. */
const customScenarios = {
  "quote-to-job": {
    id: "quote-to-job",
    tab: "Accepted quote",
    source: {
      kind: "Quoting software",
      from: "Quote 318, accepted",
      when: "Tuesday, 4:10 p.m.",
      body: [
        [{ t: "Customer: Amir Haddad", f: "customer" }],
        [{ t: "Work: replace a bathroom fan", f: "job" }],
        [{ t: "Visit: Thursday, 9 a.m.", f: "visit" }],
        ["Address: ", { t: "18 Alder Street", f: "address" }],
      ],
    },
    found: [
      { f: "customer", label: "Matched customer", value: "Amir Haddad, already in your job software" },
      { f: "job", label: "New job", value: "Replace a bathroom fan" },
      { f: "visit", label: "Calendar", value: "Thursday, 9 a.m., and the time is free" },
      { f: "address", label: "Doesn't match", value: "Your job software says 81 Alder Street" },
    ],
    unsure: "The two addresses differ. Someone needs to choose the right one, so nothing has been created yet.",
    output: {
      title: "Ready to create",
      lines: ["Job: replace a bathroom fan, Amir Haddad", "Calendar: Thursday, 9 a.m.", "Address: 18 Alder Street, from the quote"],
    },
    approve: { label: "Use the quote's address", done: "Approved. In a real setup, the job and the calendar entry would now be created." },
    hold: { label: "Check with Amir", done: "Held. Nothing is created until the address is settled." },
  },
} satisfies Record<string, Scenario>;

const productScenarios = {
  "ai-administrative-assistant": {
    id: "ai-administrative-assistant",
    tab: "Meeting notes",
    source: {
      kind: "Notes",
      from: "Typed after a call",
      when: "Tuesday, 11:20 a.m.",
      body: [
        [
          "Priya at Lakeview called. ",
          { t: "She needs the updated floor plan by Thursday", f: "plan" },
          ", the old one still shows the wall we moved.",
        ],
        [{ t: "Marc is waiting for the Somerset invoice", f: "invoice" }, ". He asked twice."],
        ["We're also ", { t: "low on tape, no rush", f: "tape" }, "."],
      ],
    },
    found: [
      { f: "plan", label: "First, due Thursday", value: "Send Priya the updated floor plan" },
      { f: "invoice", label: "Next, no date given", value: "Send Marc the Somerset invoice" },
      { f: "tape", label: "When you can", value: "Order tape" },
    ],
    unsure: "Marc's invoice has no due date in your notes, so none was added.",
    output: {
      title: "Draft reply to Priya",
      lines: [
        "Hi Priya,",
        "Thanks for catching the wall. I've noted that you need the updated floor plan by Thursday.",
        "I'll confirm the timing with you shortly.",
      ],
    },
    approve: { label: "Approve the draft", done: "Approved. In a real setup, you'd now send it yourself." },
    hold: { label: "Send it back", done: "Sent back. Nothing leaves until you're happy with it." },
  },
  "ai-lead-manager": {
    id: "ai-lead-manager",
    tab: "New enquiry",
    source: {
      kind: "Website enquiry",
      from: "Dana, homeowner",
      when: "Sunday, 9:14 p.m.",
      body: [
        [
          "Hi, we need a ",
          { t: "heat pump installed", f: "job" },
          " ",
          { t: "before the end of March", f: "when" },
          ". The house is in ",
          { t: "Orleans", f: "where" },
          ", two storeys.",
        ],
        [{ t: "We own it", f: "owner" }, " and already have one other quote. Evenings are best for a call."],
        ["Dana"],
      ],
    },
    found: [
      { f: "job", label: "Job", value: "Heat pump installation" },
      { f: "when", label: "Needed", value: "Before the end of March" },
      { f: "where", label: "Area", value: "Orleans, inside your service area" },
      { f: "owner", label: "Decision maker", value: "Yes, owns the house" },
    ],
    unsure: "Ranked first by your rules: in your area, with a deadline. No budget was mentioned, so it's left blank.",
    output: {
      title: "Answer this one first",
      lines: [
        "Hi Dana,",
        "Thanks for the details. We install heat pumps in Orleans. Could we call you one evening this week to arrange a visit?",
        "Maple Home Services",
      ],
    },
    approve: { label: "Approve the reply", done: "Approved. In a real setup, you'd now send it yourself." },
    hold: { label: "I'll write my own", done: "Yours to write. The enquiry stays at the top of your list." },
  },
  "ai-receptionist": {
    id: "ai-receptionist",
    tab: "Website question",
    source: {
      kind: "Website message",
      from: "Sam",
      when: "Friday, 7:40 p.m.",
      body: [
        [{ t: "Are you open on Saturday?", f: "hours" }],
        ["Also, ", { t: "can someone look at a noisy furnace next week", f: "visit" }, "? Any day but Monday."],
      ],
    },
    found: [
      { f: "hours", label: "Question with an approved answer", value: "Saturday hours: 9 to 1" },
      { f: "visit", label: "Appointment request", value: "Noisy furnace, next week, not Monday" },
    ],
    unsure: "Only your team can confirm a time, so the reply doesn't promise one.",
    output: {
      title: "Draft reply to Sam",
      lines: [
        "Hi Sam,",
        "Yes, we're open Saturday from 9 to 1.",
        "I've passed your request for a furnace visit next week, any day but Monday, to the team. They'll confirm a time with you.",
      ],
    },
    approve: { label: "Approve the reply", done: "Approved. The visit request is waiting for your team to choose a time." },
    hold: { label: "Change it", done: "Held. Nothing goes to Sam until you approve it." },
  },
  "ai-customer-support": {
    id: "ai-customer-support",
    tab: "Billing complaint",
    source: {
      kind: "Support email",
      from: "A customer",
      when: "Monday, 8:05 a.m.",
      body: [
        [
          "I was ",
          { t: "charged twice for my March service visit", f: "topic" },
          " and ",
          { t: "I'd like one payment back", f: "refund" },
          ".",
        ],
        ["The order number is ", { t: "2207", f: "order" }, ". This is the second time I've written."],
      ],
    },
    found: [
      { f: "topic", label: "About", value: "Billing, a possible double charge" },
      { f: "order", label: "Order", value: "2207" },
      { f: "refund", label: "Goes to", value: "A person, because it asks for a refund" },
    ],
    unsure: "Refunds are never answered automatically, so there's no draft reply here.",
    output: {
      title: "Summary for your team",
      lines: [
        "A customer says they were charged twice for their March service visit (order 2207) and wants one payment returned.",
        "It's their second message. Check the payments before you reply.",
      ],
    },
    approve: { label: "Assign it to me", done: "Assigned. It stays with a person until it's settled." },
    hold: { label: "Give it to someone else", done: "Waiting for a name. It stays at the top of the list." },
  },
  "ai-document-processor": {
    id: "ai-document-processor",
    tab: "Supplier invoice",
    source: {
      kind: "Supplier invoice",
      from: "Northgate Supply",
      when: "Received December 3",
      body: [
        ["Invoice ", { t: "4471", f: "number" }, ", dated December 3"],
        ["Copper pipe, 12 at 18.50: 222.00"],
        ["Fittings, 40 at 2.25: 90.00"],
        ["Subtotal 312.00, ", { t: "HST 40.56", f: "tax" }],
        [{ t: "Total 352.56 CAD", f: "total" }],
      ],
    },
    found: [
      { f: "number", label: "Invoice", value: "4471, Northgate Supply" },
      { f: "tax", label: "HST", value: "40.56, matches 13% of 312.00" },
      { f: "total", label: "Total", value: "352.56, and the lines add up" },
    ],
    unsure: "There's no purchase order number on this invoice. Someone needs to add it.",
    output: {
      title: "Entry ready to check",
      lines: ["Northgate Supply, invoice 4471", "Subtotal 312.00, HST 40.56, total 352.56 CAD", "Purchase order: needs you"],
    },
    approve: { label: "Approve without a PO", done: "Approved with the purchase order left blank. In a real setup, it would now be ready to export." },
    hold: { label: "Hold for the PO", done: "Held until someone adds the purchase order number." },
  },
  "ai-sales-assistant": {
    id: "ai-sales-assistant",
    tab: "Meeting to proposal",
    source: {
      kind: "Meeting notes",
      from: "Site visit, Birch Street Cafe",
      when: "Wednesday, 3 p.m.",
      body: [
        [
          "Owen wants ",
          { t: "quarterly maintenance", f: "visits" },
          " on ",
          { t: "three rooftop units", f: "units" },
          ", starting in April.",
        ],
        [{ t: "He asked if we can come before 8 a.m.", f: "early" }],
      ],
    },
    found: [
      { f: "units", label: "Units", value: "3 rooftop units" },
      { f: "visits", label: "Visits", value: "4 a year, 12 unit visits in all" },
      { f: "early", label: "Needs your answer", value: "Visits before 8 a.m." },
    ],
    unsure: "Early visits aren't in your price list, so they're left out of the total.",
    output: {
      title: "Draft proposal for Owen",
      lines: [
        "Quarterly maintenance for three rooftop units, from April.",
        "12 unit visits at 140.00 each, from your price list: 1,680.00 CAD before tax.",
        "Visits before 8 a.m.: to be confirmed.",
      ],
    },
    approve: { label: "Approve the draft", done: "Approved. You'd add the early visits and send it yourself." },
    hold: { label: "Send it back", done: "Sent back. Nothing goes to Owen until you approve it." },
  },
  "ai-business-analyst": {
    id: "ai-business-analyst",
    tab: "Monthly numbers",
    source: {
      kind: "Spreadsheet export",
      from: "Quotes, October and November",
      when: "Exported December 1",
      body: [
        ["October: ", { t: "42 quotes sent, 14 accepted", f: "oct" }],
        ["November: ", { t: "38 quotes sent, 19 accepted", f: "nov" }],
      ],
    },
    found: [
      { f: "oct", label: "October", value: "14 of 42 accepted: 33%" },
      { f: "nov", label: "November", value: "19 of 38 accepted: 50%" },
    ],
    unsure: "The export doesn't say why more quotes were accepted, so the summary doesn't guess.",
    output: {
      title: "Draft summary",
      lines: [
        "You sent four fewer quotes in November, but five more were accepted.",
        "Worth asking: what changed in the November quotes?",
      ],
    },
    approve: { label: "Approve the summary", done: "Approved. Your spreadsheet hasn't been changed." },
    hold: { label: "Ask for a recount", done: "Held. The figures are calculated by rule, so you can check each one." },
  },
  "ai-workforce": {
    id: "ai-workforce",
    tab: "Two-step check",
    source: {
      kind: "Customer email",
      from: "Lena",
      when: "Thursday, 1:30 p.m.",
      body: [
        [{ t: "Can we move Monday's visit to Tuesday?", f: "move" }],
        ["And ", { t: "is there a discount for seniors", f: "discount" }, "?"],
      ],
    },
    found: [
      { f: "move", label: "Passed the review", value: "The visit change goes to your team to confirm" },
      { f: "discount", label: "Rejected in the first draft", value: "It offered 10% off, which isn't in your approved answers" },
    ],
    unsure: "Whether you offer a seniors' discount is your decision.",
    output: {
      title: "Second draft, passed by the reviewer",
      lines: [
        "Hi Lena,",
        "We've asked the team about moving your visit from Monday to Tuesday, and they'll confirm it with you.",
        "I'm checking your question about a seniors' discount and will come back to you.",
      ],
    },
    approve: { label: "Approve the reply", done: "Approved by you. Neither role can approve its own work." },
    hold: { label: "Send it back", done: "Sent back to the preparer. The reviewer checks it again." },
  },
} satisfies Record<ProductId, Scenario>;

export const scenarios = { ...productScenarios, ...customScenarios };
export type ScenarioId = keyof typeof scenarios;
