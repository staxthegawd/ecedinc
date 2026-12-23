import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo-schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/line-card`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/AS-Certificate-2026.pdf`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
