import registry from "@/data/registry/products.json";
import { PRODUCT_IDS, resolveProduct, type ProductId, type ResolvedProduct } from "@/lib/lifecycle";

/**
 * What the website says about each AI product. Status, price and validated claims are never written here: they come
 * from the registry through src/lib/lifecycle.ts. The wording below describes what is being built.
 */
export type ProductCopy = {
  /** The outcome, as the page headline. */
  headline: string;
  lead: string;
  /** One line for lists. */
  short: string;
  /** Signs that a business has this problem. */
  signs: string[];
  /** Planned capabilities. */
  planned: { title: string; text: string }[];
  /** What it could change, without numbers. */
  benefits: string[];
  /** Related problem page under /custom-ai. */
  related: "capture-every-enquiry" | "reduce-admin-work" | "connect-your-software";
};

const copy: Record<ProductId, ProductCopy> = {
  "ai-administrative-assistant": {
    headline: "Turn scattered notes into a list you can work from.",
    lead: "The AI Administrative Assistant is meant to read your messages and notes, pull out what needs doing, and draft the replies.",
    short: "Turns messages and notes into a prioritized task list, with reply drafts.",
    signs: [
      "You find a promise you made in a message from last week.",
      "Meeting notes get typed up in the evening, or never.",
      "Everyone asks you what's next because only you know.",
    ],
    planned: [
      { title: "Find the tasks", text: "Pull out each thing to do from a message or a note, and put the urgent ones first." },
      { title: "Show the source", text: "Keep the original words beside every task, so you can see where it came from." },
      { title: "Draft the reply", text: "Write a first version for you to change, approve or throw away." },
    ],
    benefits: ["Fewer forgotten promises", "Less evening typing", "A list other people can work from"],
    related: "reduce-admin-work",
  },
  "ai-lead-manager": {
    headline: "Know which enquiry to answer first.",
    lead: "The AI Lead Manager is meant to record each enquiry, score it by rules you set, and have a reply ready for you to approve.",
    short: "Records enquiries, ranks them by your rules and drafts the follow-up.",
    signs: [
      "Enquiries arrive by form, email and social media, and nobody sees them all.",
      "You answer in the order they arrive, not the order that matters.",
      "Follow-ups depend on someone remembering.",
    ],
    planned: [
      { title: "Record every enquiry", text: "Keep the details of each request in one list." },
      { title: "Rank by your rules", text: "Score each one on what matters to you, such as the job, the area and the date. You can see why it got its score." },
      { title: "Draft and remind", text: "Prepare the follow-up and remind you when one is due." },
    ],
    benefits: ["Good enquiries get an answer sooner", "Fewer requests that slip through", "Less time spent deciding who's next"],
    related: "capture-every-enquiry",
  },
  "ai-receptionist": {
    headline: "Answer routine questions while you're busy working.",
    lead: "The AI Receptionist is meant to help with written enquiries: drafting approved answers, taking down appointment requests and passing the rest to the right person.",
    short: "Drafts answers to written questions and passes requests to your team.",
    signs: [
      "People ask the same five questions every week.",
      "Evening and weekend messages wait until someone is back.",
      "Requests for a visit arrive without the details you need.",
    ],
    planned: [
      { title: "Use approved answers", text: "Reply only with answers you've written or approved." },
      { title: "Take appointment requests", text: "Collect the details and pass them on. Your team chooses and confirms the time." },
      { title: "Pass on the rest", text: "Send anything urgent, unusual or sensitive to a person." },
    ],
    benefits: ["Fewer interruptions during the day", "Requests that arrive with the details", "The same answer every time"],
    related: "capture-every-enquiry",
  },
  "ai-customer-support": {
    headline: "Sort the support pile before anyone opens it.",
    lead: "The AI Customer Support product is meant to sort incoming requests, put the pressing ones first and draft replies from your approved answers.",
    short: "Sorts support requests, sets priority and drafts replies from approved answers.",
    signs: [
      "An urgent complaint sits behind ten simple questions.",
      "Two people answer the same customer differently.",
      "Someone spends the first hour of each day just sorting.",
    ],
    planned: [
      { title: "Sort and prioritize", text: "Work out what each request is about and how soon it needs an answer." },
      { title: "Draft from your answers", text: "Write a reply using only what you've approved." },
      { title: "Know when to stop", text: "Give refunds, legal questions, safety concerns and privacy requests straight to a person." },
    ],
    benefits: ["Pressing requests get seen first", "More consistent replies", "Less sorting by hand"],
    related: "capture-every-enquiry",
  },
  "ai-document-processor": {
    headline: "Stop typing the same invoice twice.",
    lead: "The AI Document Processor is meant to read supplier invoices, receipts and purchase orders, check the arithmetic and hand you an entry to approve. It works with text only for now: no PDFs, scans or photos.",
    short: "Reads invoices, receipts and purchase orders supplied as text, and checks the arithmetic.",
    signs: [
      "Someone retypes supplier invoices into your accounting software.",
      "Mistakes turn up at month end.",
      "Nobody can say which documents have been entered.",
    ],
    planned: [
      { title: "Read the fields", text: "Pick out the supplier, dates, line items, tax and total." },
      { title: "Check the sums", text: "Add up the lines and compare them with the total by rule." },
      { title: "Flag the doubtful ones", text: "Send anything missing or unclear to a person instead of guessing." },
    ],
    benefits: ["Less retyping", "Arithmetic mistakes caught early", "A clear record of what's been checked"],
    related: "reduce-admin-work",
  },
  "ai-sales-assistant": {
    headline: "Go from meeting notes to a proposal you can check.",
    lead: "The AI Sales Assistant is meant to prepare meeting briefs and proposal drafts, with totals calculated from your approved price list.",
    short: "Prepares meeting briefs and proposal drafts from your notes and price list.",
    signs: [
      "Proposals wait for a quiet evening.",
      "Totals are worked out by hand, or copied from an old quote.",
      "You walk into meetings without rereading the last conversation.",
    ],
    planned: [
      { title: "Brief you", text: "Summarize what you already know before a meeting, from the material you give it." },
      { title: "Draft the proposal", text: "Turn your notes into a first version in your format." },
      { title: "Calculate from your prices", text: "Work out totals by rule from your price list, and mark anything that isn't on it." },
    ],
    benefits: ["Proposals that go out sooner", "Totals you can trace to your price list", "Better-prepared meetings"],
    related: "reduce-admin-work",
  },
  "ai-business-analyst": {
    headline: "Get your numbers explained in plain words.",
    lead: "The AI Business Analyst is meant to calculate key figures from a spreadsheet export, then explain what changed.",
    short: "Calculates key figures from a spreadsheet and explains what changed.",
    signs: [
      "The spreadsheet is up to date, and nobody reads it.",
      "Monthly reports take a day to put together.",
      "You make decisions on a feeling because the figures aren't ready.",
    ],
    planned: [
      { title: "Calculate by rule", text: "Work out each figure with fixed formulas, so you can check it." },
      { title: "Explain the change", text: "Write a short summary that uses only the calculated figures." },
      { title: "Admit what's missing", text: "Say so when the data doesn't explain something." },
    ],
    benefits: ["Reports people actually read", "Figures you can trace", "Better questions to ask your team"],
    related: "connect-your-software",
  },
  "ai-workforce": {
    headline: "AI Workforce is an internal prototype.",
    lead: "It isn't available to customers. We're using it to test two separate roles: one prepares a customer reply, and the other reviews it before a person sees it.",
    short: "Not available. An internal prototype: one role prepares a customer reply, another reviews it.",
    signs: [
      "The person who writes the reply is also the only one who checks it.",
      "Promises slip into messages that nobody approved.",
      "A second look would help, but nobody has the time.",
    ],
    planned: [
      { title: "Prepare", text: "The first role drafts a reply from your approved information." },
      { title: "Review", text: "The second role checks the draft against your rules. It can reject it, but it can't edit it." },
      { title: "Hand it to you", text: "A person approves the result. Neither role can send anything." },
    ],
    benefits: ["A second check on every draft", "Fewer promises nobody approved", "A clear record of who did what"],
    related: "reduce-admin-work",
  },
};

type RegistryText = { intendedCustomer: string; problem: string; limitations: string[] };
const texts = new Map(registry.products.map((p) => [p.id, p as RegistryText]));

export type Product = ResolvedProduct & ProductCopy & RegistryText & { path: string; blurb: string };

export const products: Product[] = PRODUCT_IDS.map((id) => {
  const t = texts.get(id);
  return {
    ...resolveProduct(registry, id),
    ...copy[id],
    intendedCustomer: t?.intendedCustomer ?? "",
    problem: t?.problem ?? "",
    limitations: t?.limitations ?? [],
    path: `/products/${id}`,
    blurb: copy[id].short,
  };
});

export const getProduct = (id: string) => products.find((p) => p.id === id);

/** One honest line about the whole catalogue, from the statuses themselves. */
export function catalogueStatus(): string {
  const released = products.filter((p) => p.state === "commercially-released").length;
  if (products.every((p) => p.state === "in-development"))
    return "All eight are in development. None is for sale yet, none has a price, and we'll say so here when that changes.";
  if (!released) return "None of these is on general sale yet. Each one shows where it stands today.";
  return "Each product shows where it stands today. Only those marked Available are on sale.";
}
