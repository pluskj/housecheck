import type { MetadataRoute } from "next";
import { BUY_PRICES, JEONSE_PRICES, SITE_URL } from "@/lib/house";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    ...BUY_PRICES.map((p) => ({
      url: `${SITE_URL}/price/${p.slug}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...JEONSE_PRICES.map((p) => ({
      url: `${SITE_URL}/jeonse/${p.slug}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
