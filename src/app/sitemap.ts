import type { MetadataRoute } from "next";
import { ALL_TRADES_DATE, RELEASE_DATE, organicPages } from "@/data/pages";

const BASE = "https://www.capitalsites.ca";

/** lastmod is set only on pages whose content materially changed, on the date it changed. */
const pages: { path: string; priority: number; lastModified?: string }[] = [
  { path: "", priority: 1, lastModified: ALL_TRADES_DATE },
  { path: "/pricing", priority: 0.6 },
  { path: "/services", priority: 0.6, lastModified: RELEASE_DATE },
  // Contractor, service, assessment and resource pages, from src/data/pages.ts.
  ...organicPages.map((p) => ({
    path: p.path,
    priority: p.priority,
    lastModified: p.updated,
  })),
  { path: "/demo", priority: 0.4 },
  { path: "/about", priority: 0.7, lastModified: ALL_TRADES_DATE },
  { path: "/contact", priority: 0.8, lastModified: RELEASE_DATE },
  { path: "/audit", priority: 0.5 },
  { path: "/portfolio", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/fade-and-co/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/ember-kitchen/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/maison-noir/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/ironhill/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/privacy", priority: 0.3, lastModified: RELEASE_DATE },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${BASE}${p.path}`,
    ...(p.lastModified ? { lastModified: p.lastModified } : {}),
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
