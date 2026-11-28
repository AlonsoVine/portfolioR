import type { MetadataRoute } from "next";

import { ROUTES } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === ROUTES.home ? 1.0 : 0.8,
  }));
}
