/**
 * The self-check on /assessment: nine questions, at most three suggestions. No score, because a number would
 * claim a precision nine questions can't have. Answers stay in the page unless the visitor sends the form.
 */
export type Answer = "yes" | "no" | "unsure";
export type Answers = Partial<Record<string, Answer>>;
export const ANSWER_LABELS: Record<Answer, string> = { yes: "Yes", no: "No", unsure: "Not sure" };

export type Question = {
  id: string;
  area: "Website" | "Enquiries" | "Admin";
  question: string;
  /** Shown when the answer is "no". */
  finding: string;
  /** Shown when the answer is "not sure": the same problem, as a possibility. */
  possible: string;
  why: string;
  /** Something the visitor can do without us. */
  doFirst: string;
  link: { href: string; label: string };
};

/** Ordered by what costs a business most: enquiries that never arrive come first. */
export const QUESTIONS: Question[] = [
  {
    id: "form-tested",
    area: "Website",
    question: "Have you sent yourself a test through your website's contact form in the last month?",
    finding: "Your contact form might not be reaching you.",
    possible: "Your contact form might not be reaching you.",
    why: "A broken form often looks fine to the customer. They see a thank-you message, and you see nothing.",
    doFirst: "Send a test from your phone, using an email address that isn't the one the form sends to. Check spam as well.",
    link: { href: "/resources/contact-form-not-sending-email", label: "How to check your contact form" },
  },
  {
    id: "phone-tap",
    area: "Website",
    question: "On a phone, can a customer call you, book or ask for a quote in one tap from your home page?",
    finding: "Phone visitors have to work to reach you.",
    possible: "Phone visitors might have to work to reach you.",
    why: "Someone with a leak or a flat tire won't hunt for a phone number. They go back to the search results.",
    doFirst: "Open your site on your own phone and try to contact yourself. Count the taps.",
    link: { href: "/resources/small-business-website-checklist", label: "The 15-minute website checklist" },
  },
  {
    id: "one-place",
    area: "Enquiries",
    question: "Does every enquiry (calls, texts, emails, messages) end up in one list?",
    finding: "Enquiries live in too many places.",
    possible: "Enquiries might live in too many places.",
    why: "When requests are spread over a phone, an inbox and two apps, the one that gets forgotten is invisible.",
    doFirst: "Start one shared list today. Write down every new request the day it arrives, whatever way it came in.",
    link: { href: "/resources/stop-missing-customer-enquiries", label: "How to stop missing enquiries" },
  },
  {
    id: "reply-day",
    area: "Enquiries",
    question: "Does every new enquiry get a reply within one working day?",
    finding: "Some customers wait too long for a first reply.",
    possible: "Some customers might wait too long for a first reply.",
    why: "People often contact more than one business. A short first reply keeps you in the running while you work out the details.",
    doFirst: "Write one short reply you can send from your phone: you got it, what you need to know, and when you'll answer.",
    link: { href: "/resources/stop-missing-customer-enquiries", label: "A first reply you can copy" },
  },
  {
    id: "open-quotes",
    area: "Enquiries",
    question: "Could you name every quote that's still waiting for an answer?",
    finding: "Quotes are going quiet without anyone noticing.",
    possible: "Quotes might be going quiet without anyone noticing.",
    why: "The work of visiting and pricing is already done. A polite check-in costs a minute.",
    doFirst: "List the quotes you sent in the last 30 days and check in on each one that hasn't had an answer.",
    link: { href: "/resources/how-to-follow-up-on-a-quote", label: "How to follow up on a quote" },
  },
  {
    id: "pick-time",
    area: "Admin",
    question: "Can customers pick a time without a back-and-forth of messages?",
    finding: "Booking a visit takes too many messages.",
    possible: "Booking a visit might take too many messages.",
    why: "Every \"does Tuesday work?\" interrupts a job, and the slot isn't held until someone says yes.",
    doFirst: "Offer two specific times in your first reply instead of asking when they're free.",
    link: { href: "/resources/online-booking-with-google-calendar", label: "Online booking with Google Calendar" },
  },
  {
    id: "site-changes",
    area: "Website",
    question: "Can you get your hours, services or prices changed on your website within a few days?",
    finding: "Your website is hard to keep up to date.",
    possible: "Your website might be hard to keep up to date.",
    why: "Wrong hours or an old service list bring the wrong calls, and make a working business look closed.",
    doFirst: "Find out who holds the login for your website and your domain name. Write it down somewhere safe.",
    link: { href: "/services/small-business-websites", label: "Websites with upkeep included" },
  },
  {
    id: "type-once",
    area: "Admin",
    question: "Do you type each customer's details only once?",
    finding: "The same details are being typed more than once.",
    possible: "The same details might be typed more than once.",
    why: "Retyping takes time and creates mistakes: a wrong address, or an invoice to an old email.",
    doFirst: "Look in the settings of the tools you already use for \"integrations\" or \"connected apps\". Some can pass details to each other without extra software.",
    link: { href: "/resources/admin-cost-calculator", label: "Work out what the admin costs you" },
  },
  {
    id: "someone-else",
    area: "Admin",
    question: "If you were away for a day, could someone else find tomorrow's jobs and addresses?",
    finding: "The schedule lives in one person's head or phone.",
    possible: "The schedule might live in one person's head or phone.",
    why: "One lost phone or sick day shouldn't mean a customer waiting at home for nobody.",
    doFirst: "Put tomorrow's jobs, with addresses and phone numbers, in a calendar one other person you trust can see.",
    link: { href: "/resources/online-booking-with-google-calendar", label: "Set up a calendar that works" },
  },
];

/** Up to three suggestions: "no" answers first, then "not sure", each in the order above. */
export function findings(answers: Answers, max = 3): Question[] {
  const by = (a: Answer) => QUESTIONS.filter((q) => answers[q.id] === a);
  return [...by("no"), ...by("unsure")].slice(0, max);
}

export const answeredCount = (answers: Answers) => QUESTIONS.filter((q) => answers[q.id]).length;

/** The answers as plain text, for the visitor to read, edit or delete before sending. */
export function summaryText(answers: Answers): string {
  return QUESTIONS.filter((q) => answers[q.id])
    .map((q) => `${q.question} ${ANSWER_LABELS[answers[q.id]!]}`)
    .join("\n");
}
