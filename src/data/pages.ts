import { industries, problemPages } from "@/data/custom-ai";
import type { ServiceSlug } from "@/data/offers";
import { products } from "@/data/products";

/**
 * Pages added by the organic search work (Dec 2026). One list feeds the sitemap, the resource centre, the
 * breadcrumbs and the footer, so a page can't be published and then forgotten by one of them.
 *
 * `updated` is the date shown on guides and used as the sitemap's lastmod. Set it to the release date when the
 * branch is deployed, and after that only when the page's content really changes.
 */
export const CONTENT_DATE = "2026-12-16";

/** Date of the AI-first restructure. Set it to the release date when the branch is deployed. */
export const AI_DATE = "2026-12-21";

export type PageEntry = {
  path: string;
  /** Short name for breadcrumbs, menus and cards. */
  name: string;
  /** One line for cards. */
  blurb: string;
  priority: number;
  updated: string;
};

/* ---------- Custom AI Solutions and AI Products ---------- */

export const customAiHub: PageEntry = {
  path: "/custom-ai",
  name: "Custom AI Solutions",
  blurb: "AI built around one job in your business, scoped and quoted in writing.",
  priority: 0.95,
  updated: AI_DATE,
};
export const aboutPage: PageEntry = { path: "/about", name: "About", blurb: "Who we are and how we work.", priority: 0.7, updated: AI_DATE };
export const howWeWork: PageEntry = {
  path: "/custom-ai/how-we-work",
  name: "How a project works",
  blurb: "From the first call to support, with the safeguards along the way.",
  priority: 0.8,
  updated: AI_DATE,
};
export const problemEntries: PageEntry[] = problemPages.map((p) => ({
  path: `/custom-ai/${p.slug}`,
  name: p.name,
  blurb: p.blurb,
  priority: 0.8,
  updated: AI_DATE,
}));
export const industryEntries: PageEntry[] = industries.map((i) => ({
  path: `/custom-ai/industries/${i.slug}`,
  name: i.name,
  blurb: i.blurb,
  priority: 0.8,
  updated: AI_DATE,
}));
export const productsHub: PageEntry = {
  path: "/products",
  name: "AI Products",
  blurb: "Eight products we're developing, and where each one stands.",
  priority: 0.9,
  updated: AI_DATE,
};
export const productEntries: PageEntry[] = products.map((p) => ({ path: p.path, name: p.name, blurb: p.blurb, priority: 0.7, updated: AI_DATE }));

/** The website division. Its address stays /services, so existing links and quotes keep working. */
export const webHub: PageEntry = {
  path: "/services",
  name: "Web Solutions",
  blurb: "Website repair, websites and online booking.",
  priority: 0.7,
  updated: AI_DATE,
};

/** Detail pages exist only for services that are available now. */
export const servicePages = {
  repair: {
    path: "/services/website-repair",
    name: "Website repair",
    blurb: "One broken form, button or link, fixed and tested.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
  websites: {
    path: "/services/small-business-websites",
    name: "Small business websites",
    blurb: "A new or rebuilt website, looked after every month.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
  booking: {
    path: "/services/online-booking",
    name: "Online booking",
    blurb: "Customers pick a time while you work.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

/** Where "how it works" goes for each offer that has its own page. */
export const detailPath: Partial<Record<ServiceSlug, string>> = {
  fix: servicePages.repair.path,
  plan: servicePages.websites.path,
  booking: servicePages.booking.path,
};

export const solutionsHub: PageEntry = {
  path: "/solutions",
  name: "Industries",
  blurb: "Common problems in service businesses, and where to start.",
  priority: 0.7,
  updated: AI_DATE,
};

export const solutionPages = {
  contractors: {
    path: "/solutions/contractors",
    name: "Contractors",
    blurb: "Requests that arrive while you're on a job, and quotes that go quiet.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
  cleaning: {
    path: "/solutions/cleaning-companies",
    name: "Cleaning companies",
    blurb: "Quotes that take five messages, and schedules that change every week.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
  automotive: {
    path: "/solutions/automotive",
    name: "Auto shops and detailers",
    blurb: "A phone that rings while you're under a car, and tire season all at once.",
    priority: 0.8,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

export const assessmentPage: PageEntry = {
  path: "/assessment",
  name: "Free technology assessment",
  blurb: "Nine questions, up to three things to fix first.",
  priority: 0.8,
  updated: CONTENT_DATE,
};

export const resourcesHub: PageEntry = {
  path: "/resources",
  name: "Resources",
  blurb: "Guides and calculators you can use without hiring anyone.",
  priority: 0.7,
  updated: CONTENT_DATE,
};

export const calculatorPages = {
  admin: {
    path: "/resources/admin-cost-calculator",
    name: "Admin cost calculator",
    blurb: "What the hours you spend on paperwork and messages cost in a year.",
    priority: 0.7,
    updated: CONTENT_DATE,
  },
  missed: {
    path: "/resources/missed-enquiry-calculator",
    name: "Missed enquiry calculator",
    blurb: "What unanswered calls, forms and messages could be costing you.",
    priority: 0.7,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

export const guidePages = {
  form: {
    path: "/resources/contact-form-not-sending-email",
    name: "Contact form not sending email? Check these first",
    blurb: "Find out in ten minutes whether your form works, and where the messages went.",
    priority: 0.6,
    updated: CONTENT_DATE,
  },
  enquiries: {
    path: "/resources/stop-missing-customer-enquiries",
    name: "How to stop missing customer enquiries",
    blurb: "One list, one first reply and one daily check. No new software.",
    priority: 0.6,
    updated: CONTENT_DATE,
  },
  quotes: {
    path: "/resources/how-to-follow-up-on-a-quote",
    name: "How to follow up on a quote",
    blurb: "When to check in, what to say, and when to stop.",
    priority: 0.6,
    updated: CONTENT_DATE,
  },
  booking: {
    path: "/resources/online-booking-with-google-calendar",
    name: "Online booking with Google Calendar",
    blurb: "Set up a booking page yourself, with the settings that matter for visits.",
    priority: 0.6,
    updated: CONTENT_DATE,
  },
  checklist: {
    path: "/resources/small-business-website-checklist",
    name: "The 15-minute website checklist",
    blurb: "Fifteen checks you can do on your own phone.",
    priority: 0.6,
    updated: CONTENT_DATE,
  },
} satisfies Record<string, PageEntry>;

/** Every public page above, for the sitemap. */
export const organicPages: PageEntry[] = [
  customAiHub,
  howWeWork,
  ...problemEntries,
  ...industryEntries,
  productsHub,
  ...productEntries,
  ...Object.values(servicePages),
  solutionsHub,
  ...Object.values(solutionPages),
  assessmentPage,
  resourcesHub,
  ...Object.values(calculatorPages),
  ...Object.values(guidePages),
];
