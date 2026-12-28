/**
 * What we say about contractor automation. Every line describes work we'd build for one company, never a product, a
 * past result or a software connection. All names and jobs in the examples are made up, and the pages say so.
 */

/** The home page story: one note, what goes on the list, and the decision. The marked words are the ones the list quotes. */
export const story = {
  customer: "Tran",
  day: "Tuesday",
  note: [
    { text: "Replaced kitchen shutoff valve. " },
    { text: "Water heater is rusting at the base, should be replaced.", mark: "heater" },
    { text: " Customer was happy with the work. " },
    { text: "Asked about an outdoor tap.", mark: "tap" },
  ] as { text: string; mark?: string }[],
  list: [
    { job: "Replace water heater", from: "Tran, Tuesday", quote: "rusting at the base, should be replaced", first: true },
    { job: "Add outdoor tap", from: "Tran, Tuesday", quote: "asked about an outdoor tap" },
    { job: "New gutter brackets", from: "Bouchard, Monday", quote: "pulling away at the back corner" },
  ] as { job: string; from: string; quote: string; first?: boolean }[],
};

/** Three steps, the same on Home (title and short) and on How it works (all of it). */
export const steps = [
  { title: "Talk", short: "A free 30-minute call about one office job.", more: "You show us how the job is done today. If a setting in your current software would fix it, we'll say so, and you won't need us." },
  { title: "Agree", short: "A written scope and a price.", more: "It says what the system will do, what it won't, who approves what, and what it costs to set up and run. Nothing starts until you agree." },
  { title: "Test, then use", short: "You try it before it goes live.", more: "We build it in accounts you own and test it with you on examples. It goes live when you're satisfied, with instructions and a way to switch it off." },
];

export const faq: { id: string; q: string; a: string }[] = [
  { id: "experience", q: "Have you done this before, and will it connect to my software?", a: "CapitalSites is a new company, so there's no contractor project to show you yet. We also haven't tested a connection to any contractor or accounting software yet, including Jobber, Housecall Pro, ServiceTitan and QuickBooks, and we aren't a partner of any of them. We check what your program allows before we quote. If it can't connect, an exported file is sometimes enough." },
  { id: "wrong", q: "What if it gets something wrong?", a: "It sometimes will. That's why a person approves the result, and why, in our quote example, the technician's own words sit beside each item." },
  { id: "sends", q: "Will it contact my customers?", a: "Not by itself. It prepares, and someone in your office reads and sends." },
  { id: "decides", q: "What will it never decide?", a: "Safety, diagnosis, final prices and payments. Those stay with you and your licensed people." },
  { id: "cost", q: "What does it cost?", a: "" }, // the approved sentence, from offers.ts
  { id: "discovery", q: "Could I pay anything before the project starts?", a: "Only if you agree to it first. A complex project may need paid planning before we can quote it properly. We'd explain why and settle the price in writing." },
  { id: "size", q: "Is my company too small?", a: "Maybe. If the job takes less than an hour a week, automation probably won't pay for itself, and we'll tell you." },
  { id: "data", q: "What happens to our information?", a: "We agree in writing what the system may read, and leave the rest out. You also see the AI service's terms, including whether it trains on your information, before you decide." },
];

/** The six jobs on Services. `person` is what stays with the contractor's own people. `how` says whether the job needs AI: never claim it for work done by fixed rules. */
export const services = [
  { id: "quotes", how: "AI reads the notes", title: "Extra work, quoted.", text: "Work your crew spots goes from their notes to a quote list.", person: "You decide what to quote." },
  { id: "notes", how: "AI writes the draft", title: "Notes customers can read.", text: "Short job notes become a clear summary.", person: "Your office reads and sends it." },
  { id: "requests", how: "AI reads the email", title: "Emails into job records.", text: "Name, address and job, picked out. Missing details flagged.", person: "Your office checks it." },
  { id: "bills", how: "Mostly fixed rules", title: "Bills that match orders.", text: "A bill higher than the order goes on a list.", person: "You accept it or call the supplier." },
  { id: "warranty", how: "Fixed rules, no AI", title: "Warranty dates in one list.", text: "What to register, by when, and what's missing.", person: "Your team registers it." },
  { id: "visits", how: "Fixed rules, no AI", title: "Maintenance nobody booked.", text: "Your customer list, compared with your calendar.", person: "You choose who to call." },
];
