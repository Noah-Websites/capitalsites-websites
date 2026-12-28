import type { MetadataRoute } from "next";
import { allPages } from "@/data/pages";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified: p.updated,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
