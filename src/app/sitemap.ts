import type { MetadataRoute } from "next";

const BASE = "https://www.capitalsites.ca";

/** lastmod is set only on pages whose content materially changed, on the date it changed. */
const pages: { path: string; priority: number; lastModified?: string }[] = [
  { path: "", priority: 1, lastModified: "2026-12-11" },
  { path: "/pricing", priority: 0.9 },
  { path: "/services", priority: 0.8, lastModified: "2026-12-11" },
  { path: "/demo", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/audit", priority: 0.7 },
  { path: "/portfolio", priority: 0.6, lastModified: "2026-12-14" },
  { path: "/demos/fade-and-co/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/ember-kitchen/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/maison-noir/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/demos/ironhill/index.html", priority: 0.4, lastModified: "2026-12-14" },
  { path: "/privacy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${BASE}${p.path}`,
    ...(p.lastModified ? { lastModified: p.lastModified } : {}),
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
