import type { ScenarioId } from "@/data/demos";

/**
 * What we say we could build for contractors. Every line is "could be built", never "works today": nothing here has
 * been tested at a customer, and no connection to contractor software has been tested. Questions are asked, not
 * asserted, until real conversations support them.
 */
export type Workflow = {
  id: string;
  name: string;
  /** Asked of the visitor. */
  question: string;
  could: string;
  /** What a person still does. */
  person: string;
  /** Says honestly whether the job needs AI at all. */
  kind: "AI reads and drafts" | "Fixed rules, no AI needed" | "Mostly fixed rules";
  scenario?: ScenarioId;
  /** A made-up result, drawn as a sheet: what the office would get, and what still waits for a person. */
  sheet: { title: string; text?: string; rows?: [string, string][]; waiting: string };
};

export const workflows: Workflow[] = [
  {
    id: "service-notes",
    name: "Job notes into customer summaries",
    question: "Does someone rewrite the crew's notes before the customer sees them?",
    could: "The typed notes become a draft summary in plain language. It uses only what the notes say, so it adds no diagnosis, price or safety statement.",
    person: "Someone in your office reads it, edits it and sends it.",
    sheet: { title: "Draft summary", text: "Today we cleaned the burners and changed your filter. We recommend replacing the humidifier pad, which has scale on it. The blower was louder than last year, and we'd like to check it again in spring.", waiting: "Read it before it goes out" },
    kind: "AI reads and drafts",
  },
  {
    id: "recommended-work",
    name: "Recommended work into a quote list",
    question: "When someone on site notes extra work a customer needs, who makes sure it gets quoted?",
    could: "Recommended work found in typed notes goes on one list, with the original words from the notes beside each item.",
    person: "You check the list against the notes and decide what to quote.",
    sheet: { title: "To quote", rows: [["Tran, Tuesday", "Chimney flashing: “lifting on one side, should be replaced”"], ["Bouchard, Monday", "Gutter: “pulling away at the back corner, needs new brackets”"]], waiting: "Decide what to quote" },
    kind: "AI reads and drafts",
  },
  {
    id: "service-requests",
    name: "Emailed requests into draft job records",
    question: "Do requests arrive as long emails that someone has to retype?",
    could: "The name, address, job details and preferred times are picked out into a draft record. Anything missing becomes a question ready to send.",
    person: "The office checks the draft. Emergencies and safety concerns always go straight to a person.",
    sheet: { title: "Draft job", rows: [["Customer", "Priya"], ["Job", "Quote for new deck boards and railing"], ["When", "Weekdays after 3 p.m."], ["Address", "Email says 18 Alder Street, your list says 81"]], waiting: "Which address?" },
    kind: "AI reads and drafts",
  },
  {
    id: "supplier-bills",
    name: "Supplier bills compared with orders",
    question: "Does anyone compare a supplier's bill with what you ordered?",
    could: "The total on the bill is compared with the total on the order. A bill that's higher goes on a list with both numbers side by side. It doesn't check each line, and tax or freight can explain a difference.",
    person: "Someone who knows the job accepts it or asks the supplier. The system never pays anything.",
    sheet: { title: "Bill 4471, order PO-208", rows: [["Order, with HST", "348.04"], ["Bill, with HST", "390.98"], ["Difference", "42.94"]], waiting: "Accept it or ask the supplier" },
    kind: "Mostly fixed rules",
  },
  {
    id: "warranty-dates",
    name: "Warranty dates and claims on one list",
    question: "Could you say today which installations still need a warranty registration?",
    could: "Installation dates and the manufacturer's deadline are turned into one list, with missing serial numbers marked. A list of replaced parts with no claim could be built the same way.",
    person: "Your team registers the equipment and files the claims. The list doesn't decide anything.",
    sheet: { title: "To register", rows: [["Okafor, furnace", "By January 11"], ["Installed", "November 12"], ["Serial number", "Missing"]], waiting: "Find the serial number" },
    kind: "Fixed rules, no AI needed",
  },
  {
    id: "maintenance-visits",
    name: "Maintenance visits nobody has booked",
    question: "Before the season starts, do you know which maintenance customers have no visit booked?",
    could: "Your maintenance list is compared with your calendar, and the customers without a visit are listed.",
    person: "You decide who to contact and when. Some contractor software already does this, so we check yours first.",
    sheet: { title: "No visit booked", rows: [["Bouchard", "Backup generator, last visit November 2025"], ["Singh", "Backup generator, last visit October 2025"], ["Marsh", "Backup generator, last visit December 2025"]], waiting: "Choose who to call" },
    kind: "Fixed rules, no AI needed",
  },
];
export const getWorkflow = (id: string) => workflows.find((w) => w.id === id)!;

/** The project journey. A real sequence, so it's numbered on the page. */
export const journey: { title: string; text: string; you: string }[] = [
  {
    title: "Consultation",
    text: "A free first call of 20 to 30 minutes. You walk us through one office job: who does it, how often, and where it goes wrong. If your current software can already do it, or automation is the wrong answer, we say so.",
    you: "A plain recommendation",
  },
  {
    title: "Requirements",
    text: "We write down what the system will do, what it won't do, which information it needs and who approves what. You get a fixed scope and a quote.",
    you: "A written scope and quote",
  },
  {
    title: "Build",
    text: "We build it in small steps, in accounts you own, and show you working pieces along the way.",
    you: "Something to try, early",
  },
  {
    title: "Testing",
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
  { title: "A person approves what matters", text: "Anything that reaches a customer, costs money or can't be undone waits for someone you name." },
  { title: "Only the information the job needs", text: "We agree what the system may read before we build it, and leave the rest out." },
  { title: "Your accounts, your records", text: "Systems are set up in accounts you own. If we stop working together, you keep them." },
  { title: "Rules before AI", text: "Totals, dates and prices are worked out by fixed rules. AI is used for language, not arithmetic." },
  { title: "Limits in writing", text: "The scope says what the system must never do, and we test for it." },
  { title: "Running costs up front", text: "AI services charge for use. We estimate that cost before you decide and explain what could change it." },
];

/**
 * What stays with people, and the lower-risk admin beside it that we may be able to help with. The second column is
 * never a promise: each case is checked for its data and its risks first.
 */
export const staysWithPeople: { never: string; maybe: string }[] = [
  { never: "Deciding whether a site, a home or equipment is safe", maybe: "Listing which inspections and certificates are due, from dates you enter" },
  { never: "Final prices and promises to customers", maybe: "Gathering the job details someone needs before they price it" },
  { never: "Moving money or running payroll", maybe: "Gathering bills or timesheets for the person who handles payment" },
  { never: "Decisions about hiring, credit or a person's job", maybe: "Putting applications in one place, unranked, for a person to read" },
];

export type QA = { q: string; a: string };

/** The questions page. Pages quote from this list by id, so an answer exists once. */
export const faq: { title: string; items: (QA & { id: string })[] }[] = [
  {
    title: "Starting",
    items: [
      { id: "consultation", q: "What happens in the free consultation?", a: "It's a call of 20 to 30 minutes. You describe one office job, and we tell you whether automation fits, whether software you already have could do it, and what we'd build first. We aim to answer your enquiry within two business days." },
      { id: "cost", q: "What does custom automation cost?", a: "It depends mostly on four things: how many programs are involved, how different one case is from the next, how much testing it needs, and what the AI service charges to run. One job in one inbox is at the small end. We don't publish a price because we'd be guessing. After the consultation you get a written scope and a quote, including an estimate of running costs. Nothing starts until you agree." },
      { id: "discovery", q: "Is there ever a cost before the project starts?", a: "Sometimes. A complex project may need paid technical discovery before we can quote it properly. If yours does, we explain why and agree on the price in writing first." },
      { id: "time", q: "How long does it take?", a: "You get a schedule with the scope, once we know what's involved. We'd rather build one small thing that works than plan a large one." },
      { id: "size", q: "Is my company too small for this?", a: "Maybe. If a job takes less than an hour a week, automation probably won't pay for itself, and we'll tell you. Our admin cost calculator helps you check before you call." },
    ],
  },
  {
    title: "Your software",
    items: [
      { id: "replace", q: "Do we have to replace our contractor software?", a: "No. We start from what you use now, and look at what it already does before we suggest building anything." },
      { id: "connect", q: "Can you connect to Jobber, Housecall Pro, ServiceTitan or QuickBooks?", a: "We haven't tested a connection to any of them yet, and we aren't a partner of any of those companies. What's possible depends on the program and your plan. We check that before we quote. If a direct connection isn't possible, an exported file is sometimes enough." },
      { id: "passwords", q: "Do you need our passwords?", a: "Never through this website. During a project you invite us with the least access that works, and remove it when we're done." },
    ],
  },
  {
    title: "Control and mistakes",
    items: [
      { id: "wrong", q: "What if it gets something wrong?", a: "It will sometimes. That's why doubtful results go to a person, sums are done by fixed rules, and we agree before launch how accurate it has to be." },
      { id: "sends", q: "Will it send messages to customers by itself?", a: "No. It prepares drafts, and a person in your office reads and sends them." },
      { id: "data", q: "Is our information used to train someone's AI?", a: "That depends on the AI service and the plan you choose. We explain the terms of the one we recommend, in writing, before you decide." },
      { id: "phone", q: "Can it answer our phone?", a: "We don't offer phone or voice systems. Ask the company behind your contractor software whether it does." },
      { id: "technical", q: "Will it make technical or safety decisions?", a: "No. Diagnosis, structural, gas, refrigerant and electrical decisions stay with your qualified and licensed people. A system can prepare the paperwork around them." },
    ],
  },
  {
    title: "About us",
    items: [
      { id: "customers", q: "Which contractors have you worked with?", a: "None yet. We're a new company and have no customer stories to show. The examples on this site are made up and labelled that way. You'd see your own system working on test examples before it touches real work." },
      { id: "product", q: "Do you sell a ready-made AI product?", a: "No. We have prototypes that we use to learn, but nothing you can buy off the shelf. What we offer is work built around one job in your company." },
      { id: "who", q: "Who would we work with?", a: "Noah, who founded CapitalSites, plans and builds each project and stays your contact throughout." },
      { id: "trades", q: "Which trades do you work with?", a: "Any trade can ask: renovation, roofing, electrical, plumbing, HVAC, landscaping or another. We don't have a contractor customer in any of them yet. What matters most is whether the office job repeats, so that's where the first call starts." },
      { id: "area", q: "Where do you work?", a: "Remotely, with contractors in Ontario and the rest of Canada." },
    ],
  },
];
export const answers = (...ids: string[]): QA[] => ids.map((id) => faq.flatMap((g) => g.items).find((x) => x.id === id)!);
