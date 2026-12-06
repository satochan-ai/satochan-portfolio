import type { MetadataRoute } from "next";

import { getPublishedInsights } from "@/content/insights";
import { getSiteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  // 本番URLが未確定の間は URL を出力しない。架空ドメインは入れない。
  if (!siteUrl) {
    return [];
  }

  // 公開済み（status: published かつ公開日あり）の記事だけを載せる。下書きは載せない。
  const publishedInsights = getPublishedInsights();
  const insightEntries: MetadataRoute.Sitemap =
    publishedInsights.length > 0
      ? [
          {
            url: `${siteUrl}/insights`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
          },
          ...publishedInsights.map((insight) => ({
            url: `${siteUrl}/insights/${insight.slug}`,
            lastModified: new Date(insight.updatedAt ?? insight.publishedAt ?? Date.now()),
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/works`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/profile`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...insightEntries,
  ];
}
