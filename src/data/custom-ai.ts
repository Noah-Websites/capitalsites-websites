import type { ProductId } from "@/lib/lifecycle";
import type { ScenarioId } from "@/data/demos";

/** The six kinds of work under Custom AI Solutions, each led by the problem it answers. */
export const capabilities: { id: string; name: string; problem: string; text: string; example: string }[] = [
  {
    id: "agents",
    name: "Custom AI agents",
    problem: "Someone reads every message just to decide what to do with it.",
    text: "An agent reads what comes in, picks out what matters, prepares the next step and stops for a person where it should.",
    example: "Read quote requests, list what's missing and draft the reply.",
  },
  {
    id: "automation",
    name: "Business workflow automation",
    problem: "The same steps happen in the same order, by hand, every day.",
    text: "We map the steps, automate the predictable ones with plain rules and use AI only where judgment about language is needed.",
    example: "New customer signed: create the folder, the checklist and the first invoice draft.",
  },
  {
    id: "integrations",
    name: "Software integrations",
    problem: "Your tools don't talk to each other, so people do it for them.",
    text: "We connect the software you already use, so information is entered once. We quote paid work only for connections we've tested.",
    example: "An accepted quote becomes a job and a calendar entry.",
  },
  {
    id: "applications",
    name: "AI applications",
    problem: "No product does quite what your business needs.",
    text: "A small internal tool built around one job, with a screen your team can use without training in AI.",
    example: "Search your own procedures and get an answer with the page it came from.",
  },
  {
    id: "multi-agent",
    name: "Multi-agent business systems",
    problem: "One job passes through several hands before it's finished.",
    text: "Separate agents with separate duties: one prepares, one checks, and a person approves. We suggest this only when one agent isn't enough.",
    example: "Draft a proposal, check it against your price list, then hand it to you.",
  },
  {
    id: "company-specific",
    name: "Company-specific AI",
    problem: "General AI tools don't know your prices, policies or way of working.",
    text: "We set up AI around your own approved information, in accounts you own, with clear limits on what it can see and do.",
    example: "Answers based on your service list, not on the internet.",
  },
];

/** The project journey. A real sequence, so it's numbered on the page. */
export const journey: { title: string; text: string; you: string }[] = [
  {
    title: "Consultation",
    text: "A free first call of 20 to 30 minutes. We talk through the job that takes too much time, how it's done today and what a good result looks like. If AI is the wrong answer, we say so.",
    you: "A plain recommendation",
  },
  {
    title: "Requirements",
    text: "We write down what the system will do, what it won't do, which data it needs and who approves what. You get a fixed scope and a quote.",
    you: "A written scope and quote",
  },
  {
    title: "Implementation",
    text: "We build it in small steps, in accounts you own, and show you working pieces along the way.",
    you: "Something to try, early",
  },
  {
    title: "Validation",
    text: "We test it with you on realistic examples, including the awkward ones. It goes live only when you've accepted the result.",
    you: "Test results you can read",
  },
  {
    title: "Support",
    text: "We hand it over with instructions and agree in writing who looks after it, what's covered and how to switch it off. Ongoing support is priced on what your system needs to keep running.",
    you: "Instructions and an off switch",
  },
];

/** How control and data are handled. Every line is something we do on each project, not a certification. */
export const safeguards: { title: string; text: string }[] = [
  { title: "A person approves what matters", text: "Anything that reaches a customer, costs money or can't be undone waits for someone you name, unless you've approved that exact message in advance." },
  { title: "Only the data the job needs", text: "We agree what the system may read before we build it, and leave the rest out." },
  { title: "Your accounts, your data", text: "Systems are set up in accounts you own. If we stop working together, you keep them." },
  { title: "Rules before AI", text: "Totals, dates and prices are worked out by fixed rules. AI is used for language, not arithmetic." },
  { title: "Limits in writing", text: "The scope says what the system must never do, and we test for it." },
  { title: "Running costs up front", text: "AI services charge for use. We estimate that cost before you decide and explain what could change it." },
];

/**
 * What stays with people, and the lower-risk admin beside it that we may be able to help with. The second column is
 * never a promise: each case is checked for its data and its risks first.
 */
export const staysWithPeople: { never: string; maybe: string }[] = [
  { never: "Moving money or running payroll", maybe: "Gathering invoices or timesheets for the person who handles payment" },
  { never: "Medical decisions, or work with medical records", maybe: "Drafting general office-hours and booking messages for staff to check" },
  { never: "Decisions where a mistake could injure someone", maybe: "Reminding your team when an inspection or certificate is due" },
  { never: "Decisions about a person's job, credit or eligibility", maybe: "Putting applications in one place, unranked, for a person to read" },
];

export type ProblemPage = {
  slug: "capture-every-enquiry" | "reduce-admin-work" | "connect-your-software";
  name: string;
  blurb: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** What it looks like today beside what we could build. */
  shifts: { today: string; build: string }[];
  scenario: ScenarioId;
  demoTitle: string;
  start: { title: string; text: string };
  /** When not to spend money on this. */
  notYet: string;
  questions: { q: string; a: string }[];
  products: ProductId[];
};

export const problemPages: ProblemPage[] = [
  {
    slug: "capture-every-enquiry",
    name: "Capture and follow up every enquiry",
    blurb: "For requests that arrive while you're working and go cold before you reply.",
    title: "Stop losing work between the first message and your reply.",
    metaTitle: "AI for Enquiries and Lead Follow-Up | CapitalSites",
    metaDescription:
      "Custom AI that gathers enquiries, picks out the details and drafts the follow-up for you to approve. Scoped and quoted for Canadian businesses.",
    lead: "Enquiries come in by form, email and social media, at night and on weekends. We build systems that gather them, pick out what matters and have the next step ready for you.",
    shifts: [
      { today: "Requests sit in four different inboxes.", build: "One list, with every request and its source." },
      { today: "You write back to ask for the address, the date and photos.", build: "The missing details are spotted, and the question is drafted." },
      { today: "The best enquiry waits behind the easiest one.", build: "Requests ranked by rules you set, with the reason shown." },
      { today: "Follow-up happens when someone remembers.", build: "A reminder and a draft on the day you choose." },
    ],
    scenario: "ai-lead-manager",
    demoTitle: "An enquiry at 9:14 on a Sunday night.",
    start: {
      title: "Start with one channel.",
      text: "Usually that's the website form. We get one source of enquiries working properly, see how the ranking holds up on real requests, then add the next.",
    },
    notYet: "If you get a handful of enquiries a week, a shared list and a daily check will do the job. Our free guide shows you how.",
    questions: [
      { q: "Will it reply to customers by itself?", a: "Only if you decide it should, and only for exact messages you've approved in advance. We start with drafts that a person sends." },
      { q: "Can it answer the phone?", a: "We don't offer phone or voice systems today. We work with forms, email and other written messages." },
      { q: "Will it work with the software we use?", a: "Tell us which one. We check that it can be connected before we quote, and if it can't, we say so." },
    ],
    products: ["ai-lead-manager", "ai-receptionist", "ai-customer-support"],
  },
  {
    slug: "reduce-admin-work",
    name: "Reduce administrative work",
    blurb: "For typing, sorting, checking and copying that fills the end of the day.",
    title: "Get the paperwork out of your evenings.",
    metaTitle: "AI to Reduce Admin and Data Entry | CapitalSites",
    metaDescription:
      "Custom AI and automation for repetitive admin: invoices, notes, proposals and data entry, with a person approving the result. For Canadian businesses.",
    lead: "Invoices, notes, forms and proposals follow the same steps every time. We build systems that do the repetitive part and leave you the decision.",
    shifts: [
      { today: "Supplier invoices are typed in by hand.", build: "Fields read, sums checked, doubtful ones flagged." },
      { today: "Meeting notes stay in a notebook.", build: "Tasks listed in order, with the original words beside them." },
      { today: "Each proposal starts from an old one.", build: "A draft in your format, with totals from your price list." },
      { today: "Someone checks everything, or nobody does.", build: "A person checks what's uncertain and approves the rest." },
    ],
    scenario: "ai-document-processor",
    demoTitle: "One supplier invoice, checked line by line.",
    start: {
      title: "Start with one document or one routine.",
      text: "Pick the job you dislike most that also happens every week. We test it on realistic examples before it touches real work.",
    },
    notYet: "If the job takes less than an hour a week, automation probably won't pay for itself. Use our calculator to check first.",
    questions: [
      { q: "What happens when it gets something wrong?", a: "It will sometimes. That's why uncertain results go to a person, sums are checked by rule, and we agree before launch what level of accuracy is acceptable." },
      { q: "Does our data train someone's AI?", a: "That depends on the AI service and the plan you choose. We explain the terms of the one we recommend before you decide, in writing." },
      { q: "Can it read scans and photos?", a: "Sometimes, and quality varies a lot. We test samples of your documents before promising anything." },
    ],
    products: ["ai-administrative-assistant", "ai-document-processor", "ai-sales-assistant"],
  },
  {
    slug: "connect-your-software",
    name: "Connect disconnected software",
    blurb: "For information that gets typed into two or three systems.",
    title: "Stop typing the same information twice.",
    metaTitle: "Software Integration and AI Workflows | CapitalSites",
    metaDescription:
      "Connect the software your business already uses, so information is entered once. We confirm your tools can be connected before we quote. Canada-wide.",
    lead: "Your calendar, job software, accounting and spreadsheets each hold part of the story. We connect them so people stop carrying information between screens.",
    shifts: [
      { today: "A customer's address is typed three times.", build: "Entered once and passed to the next system." },
      { today: "The spreadsheet and the calendar disagree.", build: "One source of truth, agreed in writing." },
      { today: "A connection breaks, and nobody notices for a week.", build: "An alert to you when something stops working." },
      { today: "Reports mean exporting four files.", build: "The figures gathered and calculated for you." },
    ],
    scenario: "quote-to-job",
    demoTitle: "An accepted quote becomes a job.",
    start: {
      title: "Start with one connection in one direction.",
      text: "Two tools, one trigger, tested. Small connections are easier to trust, and they show whether a bigger one is worth it.",
    },
    notYet: "If your current software already has a built-in connection, use that. We'll point you to it if we know of one.",
    questions: [
      { q: "Which software can you connect?", a: "It depends on what the software allows. Tell us the names and versions. We quote paid work only for connections we've tested, and if yours isn't one of them, we'll say so." },
      { q: "Do you need our passwords?", a: "Never through this website. During a project you invite us with the least access that works, and remove it when we're done." },
      { q: "Does every integration need AI?", a: "No. Many are better with plain rules, which are cheaper to run and easier to check." },
    ],
    products: ["ai-business-analyst", "ai-document-processor", "ai-lead-manager"],
  },
];

export const getProblem = (slug: string) => problemPages.find((p) => p.slug === slug);

/**
 * Industry pages for Custom AI. Add one only when there is evidence of demand and something specific to say:
 * its own problems, its own first project and its own limits. No page is generated from a list of industries.
 */
export type IndustryAi = {
  slug: string;
  name: string;
  blurb: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  day: { when: string; what: string; help: string }[];
  first: { title: string; text: string }[];
  caution: { title: string; text: string };
  scenario: ScenarioId;
  demoTitle: string;
  problems: ProblemPage["slug"][];
  /** The existing website-focused page for the same trade. */
  webPage?: { href: string; label: string };
};

export const industries: IndustryAi[] = [
  {
    slug: "contractors",
    name: "Contractors and home services",
    blurb: "Quotes, visits and paperwork, for people who work on site all day.",
    title: "Run the office from the job site.",
    metaTitle: "AI for Contractors and Home Services | CapitalSites",
    metaDescription:
      "Custom AI for Canadian contractors and home-service companies: enquiries, estimates, follow-up and supplier invoices, with you approving each step.",
    lead: "You can't answer messages from a roof. We build systems that prepare the quote requests, the follow-ups and the paperwork, so they're ready to review when you're back in the truck.",
    day: [
      { when: "On site", what: "Quote requests arrive without an address, photos or a date.", help: "Requests are sorted, and the missing questions are drafted." },
      { when: "In the truck", what: "You decide who to call back from memory.", help: "A short list, ranked by the kinds of job and areas you want." },
      { when: "After a visit", what: "Measurements sit in a notebook until the weekend.", help: "Your notes become an estimate draft, priced from your own list." },
      { when: "A week later", what: "The quote has gone quiet, and nobody has checked in.", help: "A reminder, with a follow-up message ready to approve." },
      { when: "Month end", what: "Supplier invoices get typed in one by one.", help: "Lines read and added up, with anything odd left for you." },
    ],
    first: [
      { title: "If you miss enquiries", text: "Start with your website form and email. One list, ranked, with drafts." },
      { title: "If quotes take too long", text: "Start with your price list. Notes in, estimate draft out." },
      { title: "If paperwork piles up", text: "Start with invoices from your two or three biggest suppliers." },
    ],
    caution: {
      title: "What we'd leave to you.",
      text: "Final prices, promises about dates, permits, safety and anything to do with gas or electrical code. A system can prepare the paperwork. It shouldn't make those decisions. Phone calls stay with you too: we don't offer phone or voice systems today.",
    },
    scenario: "ai-lead-manager",
    demoTitle: "A heat pump request, ready before Monday.",
    problems: ["capture-every-enquiry", "reduce-admin-work", "connect-your-software"],
    webPage: { href: "/solutions/contractors", label: "Website and booking help for contractors" },
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
