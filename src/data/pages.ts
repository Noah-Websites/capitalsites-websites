/**
 * The site's pages. One list feeds the menus, the footer and the sitemap, so a page can't be published and then
 * forgotten by one of them. `updated` is the sitemap's lastmod and the date shown on guides: set REDESIGN_DATE to the
 * release date when the branch is deployed, and after that change a date only when that page's content really changes.
 */
export const CONTENT_DATE = "2026-12-16";
export const REDESIGN_DATE = "2026-12-28";

export type PageEntry = {
  path: string;
  /** Short name for menus. */
  name: string;
  /** One line, where the page is suggested. */
  blurb: string;
  priority: number;
  /** First published, when that differs from `updated`. */
  published?: string;
  updated: string;
};

const page = (path: string, name: string, blurb: string, priority: number): PageEntry => ({ path, name, blurb, priority, updated: REDESIGN_DATE });

export const homePage = page("/", "Home", "Extra work spotted on site becomes a quote.", 1);
export const servicesPage = page("/services", "Services", "Six office jobs we can take on for contractors.", 0.95);
export const howPage = page("/how-it-works", "How it works", "Three steps, and answers to common questions.", 0.9);
export const aboutPage = page("/about", "About", "Who you'll work with.", 0.7);
export const contactPage = page("/contact", "Contact", "Book a free call or send a message.", 0.8);
export const websitesPage = page("/websites", "Websites", "One problem fixed, or a website looked after every month.", 0.5);
export const privacyPage = page("/privacy", "Privacy", "What happens to what you send us.", 0.3);

/** Free guides and calculators for contractors. Linked from the footer and from each other, nowhere else. */
export const guides = {
  // Written for every trade. The address stays, so existing links keep working.
  choose: {
    path: "/resources/hvac-office-work-to-automate",
    name: "Which office work is worth automating?",
    blurb: "A way to choose one job, and a list of the ones to leave alone.",
    priority: 0.6,
    published: "2026-12-23",
    updated: REDESIGN_DATE,
  },
  software: {
    path: "/resources/contractor-software-or-custom-automation",
    name: "Contractor software or custom automation?",
    blurb: "What Jobber, Housecall Pro and ServiceTitan already do, from their own pages.",
    priority: 0.6,
    published: "2026-12-23",
    updated: REDESIGN_DATE,
  },
  quotes: {
    path: "/resources/how-to-follow-up-on-a-quote",
    name: "How to follow up on a quote",
    blurb: "When to check in, what to say, and when to stop.",
    priority: 0.5,
    updated: CONTENT_DATE,
  },
  enquiries: {
    path: "/resources/stop-missing-customer-enquiries",
    name: "How to stop missing customer enquiries",
    blurb: "One list, one first reply and one daily check. No new software.",
    priority: 0.5,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

export const calculators = {
  admin: {
    path: "/resources/admin-cost-calculator",
    name: "Admin cost calculator",
    blurb: "What the hours you spend on paperwork and messages cost in a year.",
    priority: 0.5,
    updated: CONTENT_DATE,
  },
  missed: {
    path: "/resources/missed-enquiry-calculator",
    name: "Missed enquiry calculator",
    blurb: "What unanswered calls, forms and messages could be costing you.",
    priority: 0.5,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

/** Every public page, for the sitemap. */
export const allPages: PageEntry[] = [homePage, servicesPage, howPage, aboutPage, contactPage, websitesPage, privacyPage, ...Object.values(guides), ...Object.values(calculators)];
