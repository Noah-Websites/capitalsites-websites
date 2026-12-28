import type { ServiceSlug } from "@/data/offers";

/**
 * Pages added by the organic search work (Dec 2026). One list feeds the sitemap, the resource centre, the
 * breadcrumbs and the footer, so a page can't be published and then forgotten by one of them.
 *
 * `updated` is the date shown on guides and used as the sitemap's lastmod. Set it to the release date when the
 * branch is deployed, and after that only when the page's content really changes.
 */
export const CONTENT_DATE = "2026-12-16";

/** Date of the contractor release. Set it to the release date when the branch is deployed. */
export const RELEASE_DATE = "2026-12-23";

/** Pages reworded for contractors in every trade. Set it to the release date when the branch is deployed. */
export const ALL_TRADES_DATE = "2026-12-28";

export type PageEntry = {
  path: string;
  /** Short name for breadcrumbs, menus and cards. */
  name: string;
  /** One line for cards. */
  blurb: string;
  priority: number;
  /** First published, when that differs from `updated`. */
  published?: string;
  updated: string;
};

/* ---------- Automation for contractors ---------- */

export const hvacPage: PageEntry = {
  path: "/hvac-automation",
  name: "HVAC automation",
  blurb: "Office work after a service call: notes, bills, warranty dates and maintenance lists.",
  priority: 0.85,
  updated: RELEASE_DATE,
};
export const customAiHub: PageEntry = {
  path: "/custom-ai",
  name: "What we can automate",
  blurb: "Six office jobs for contractors, and what a person still decides.",
  priority: 0.95,
  updated: ALL_TRADES_DATE,
};
export const howWeWork: PageEntry = {
  path: "/custom-ai/how-we-work",
  name: "How it works",
  blurb: "From the free first call to support, with the safeguards along the way.",
  priority: 0.8,
  updated: RELEASE_DATE,
};
export const softwarePage: PageEntry = {
  path: "/custom-ai/connect-your-software",
  name: "Your current software",
  blurb: "Why we look at what you already pay for before we build anything.",
  priority: 0.8,
  updated: RELEASE_DATE,
};
export const faqPage: PageEntry = {
  path: "/faq",
  name: "Questions",
  blurb: "Cost, software, mistakes, and what we haven't done yet.",
  priority: 0.7,
  updated: ALL_TRADES_DATE,
};
export const aboutPage: PageEntry = { path: "/about", name: "About", blurb: "Who we are and how we work.", priority: 0.7, updated: ALL_TRADES_DATE };

/** The website division. Its address stays /services, so existing links and quotes keep working. */
export const webHub: PageEntry = {
  path: "/services",
  name: "Website services",
  blurb: "Website repair, websites and online booking.",
  priority: 0.6,
  updated: RELEASE_DATE,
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

export const assessmentPage: PageEntry = {
  path: "/assessment",
  name: "Free technology assessment",
  blurb: "Nine questions, up to three things to fix first.",
  priority: 0.8,
  updated: CONTENT_DATE,
};

export const resourcesHub: PageEntry = {
  path: "/resources",
  name: "Guides",
  blurb: "Guides and calculators you can use without hiring anyone.",
  priority: 0.7,
  updated: RELEASE_DATE,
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

/** Guides written for contractors. */
export const contractorGuides = {
  // Written for every trade since December 28, 2026. The address stays, so existing links keep working.
  choose: {
    path: "/resources/hvac-office-work-to-automate",
    name: "Which office work is worth automating?",
    blurb: "A way to choose one job, and a list of the ones to leave alone.",
    priority: 0.8,
    published: RELEASE_DATE,
    updated: ALL_TRADES_DATE,
  },
  software: {
    path: "/resources/contractor-software-or-custom-automation",
    name: "Contractor software or custom automation?",
    blurb: "What Jobber, Housecall Pro and ServiceTitan already do, checked against their own pages.",
    priority: 0.8,
    updated: RELEASE_DATE,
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
  hvacPage,
  howWeWork,
  softwarePage,
  faqPage,
  ...Object.values(servicePages),
  assessmentPage,
  resourcesHub,
  ...Object.values(contractorGuides),
  ...Object.values(calculatorPages),
  ...Object.values(guidePages),
];
