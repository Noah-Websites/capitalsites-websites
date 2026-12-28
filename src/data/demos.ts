/**
 * Demonstrations. Each scenario is a fixed, fictional example that runs in the visitor's browser: no AI is called,
 * nothing is sent and nothing costs money. All of them are illustrations of custom work that could be built.
 *
 * A recorded or live demonstration can be added later by giving a scenario a `media` entry.
 */
import type { DemoKind } from "@/lib/lifecycle";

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

/** Office work at fictional companies: heating (notes, warranty), plumbing (bill) and decks (request). Sums and dates are real arithmetic; people and firms are not. */
export const scenarios = {
  "service-notes": {
    id: "service-notes",
    tab: "Job notes",
    source: {
      kind: "Technician's typed notes",
      from: "Furnace maintenance, Tran",
      when: "Tuesday, 2:40 p.m.",
      body: [
        [{ t: "Cleaned burners, changed filter, 16x25x4", f: "done" }, "."],
        [{ t: "Humidifier pad scaled up, should be replaced", f: "recommend" }, ". Told her, she'll think about it."],
        [{ t: "Blower louder than last year", f: "watch" }, ", not sure why. Check again in spring."],
      ],
    },
    found: [
      { f: "done", label: "Work done", value: "Burners cleaned, filter changed" },
      { f: "recommend", label: "For your quote list", value: "Replace the humidifier pad" },
      { f: "watch", label: "Check again", value: "Blower noise, in spring" },
    ],
    unsure: "The notes don't say what's causing the noise, so the draft doesn't guess.",
    output: {
      title: "Draft summary for the customer",
      lines: [
        "Hi Ms. Tran,",
        "Today we cleaned the burners and changed your filter (16x25x4).",
        "Your humidifier pad has scale on it, and we recommend replacing it.",
        "The blower was louder than last year. We'd like to check it again in spring.",
      ],
    },
    approve: { label: "Approve the draft", done: "Approved. In a real setup, someone in your office would now send it." },
    hold: { label: "Ask the technician", done: "Held. Nothing goes to the customer until someone approves it." },
  },
  "supplier-bill": {
    id: "supplier-bill",
    tab: "Supplier bill",
    source: {
      kind: "Supplier bill",
      from: "Northgate Supply, bill 4471",
      when: "Received December 3",
      body: [
        ["Your order: ", { t: "PO-208", f: "order" }],
        ["Shut-off valve kit, 2 at 96.00: 192.00"],
        ["Copper pipe, 4 lengths at 38.50: 154.00"],
        ["Subtotal 346.00, HST 44.98"],
        [{ t: "Total 390.98 CAD", f: "difference" }],
      ],
    },
    found: [
      { f: "order", label: "Order", value: "PO-208, on your order list" },
      { f: "difference", label: "Doesn't match", value: "The order total was 348.04 with HST, so the bill is 42.94 higher" },
    ],
    unsure: "HST is in both totals. A price change or freight could explain the difference, so someone who knows the job decides.",
    output: {
      title: "Waiting for your decision",
      lines: ["Northgate Supply, bill 4471, order PO-208", "Order total 348.04, bill total 390.98, both with HST", "Difference: 42.94"],
    },
    approve: { label: "Accept the bill", done: "Accepted. In a real setup, it would now go to whoever pays your bills. The system never pays anything." },
    hold: { label: "Ask the supplier", done: "Held. The bill stays on the list until you have an answer." },
  },
  "service-request": {
    id: "service-request",
    tab: "Customer request",
    source: {
      kind: "Email",
      from: "Priya, homeowner",
      when: "Monday, 8:12 a.m.",
      body: [
        ["Hi, could you quote us for ", { t: "new deck boards and a railing", f: "job" }, "?"],
        ["We're at ", { t: "18 Alder Street", f: "address" }, ". ", { t: "Any weekday after 3 works", f: "when" }, "."],
        ["Thanks, Priya"],
      ],
    },
    found: [
      { f: "job", label: "Job", value: "Quote for new deck boards and railing" },
      { f: "when", label: "Preferred time", value: "Weekdays after 3 p.m." },
      { f: "address", label: "Doesn't match", value: "Your customer list says 81 Alder Street" },
    ],
    unsure: "The two addresses differ. Someone needs to choose, so nothing has been created.",
    output: {
      title: "Draft job record",
      lines: ["Priya, 18 Alder Street (from the email)", "Quote for new deck boards and railing", "Weekdays after 3 p.m., no visit booked yet"],
    },
    approve: { label: "Use 18 Alder Street", done: "Approved. In a real setup, the draft would now be ready for your office." },
    hold: { label: "Check with Priya", done: "Held. Nothing is created until the address is settled." },
  },
  "warranty-dates": {
    id: "warranty-dates",
    tab: "Warranty dates",
    source: {
      kind: "Installation record",
      from: "Furnace, Okafor",
      when: "Checked December 14",
      body: [
        [{ t: "Installed November 12", f: "installed" }],
        ["Manufacturer's terms you entered: ", { t: "register within 60 days", f: "deadline" }],
        ["Model: HF-80. ", { t: "Serial number: blank", f: "serial" }],
      ],
    },
    found: [
      { f: "installed", label: "Status", value: "Installed, not registered" },
      { f: "deadline", label: "Register by", value: "January 11, 28 days from now" },
      { f: "serial", label: "Missing", value: "Serial number" },
    ],
    unsure: "This one needs no AI. It's a date, a rule and a list that somebody sees.",
    output: {
      title: "On this week's list",
      lines: ["Okafor, furnace HF-80", "Ask the technician for the serial number", "Register by January 11"],
    },
    approve: { label: "Ask for the serial number", done: "Asked. In a real setup, the technician would now see the question, and the deadline stays on the list." },
    hold: { label: "Leave it on the list", done: "Kept. It stays on the list until your team registers the equipment." },
  },
} satisfies Record<string, Scenario>;
export type ScenarioId = keyof typeof scenarios;
