import type { MetadataRoute } from "next";

import { getPublishedInsights } from "@/content/insights";
import { getSiteUrl } from "@/content/site";

export const dynamic = "force-static";

// 記事以外のページの最終更新日。ページに表示する内容を変えたときに、その日付へ更新する（ビルド時刻は使わない）。
const pageUpdatedAt = {
  home: "2026-12-20",
  services: "2026-12-12",
  works: "2026-12-16",
  profile: "2026-12-20",
  contact: "2026-12-14",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  // 本番URLが未確定の間は URL を出力しない。架空ドメインは入れない。
  if (!siteUrl) {
    return [];
  }

  // 公開済み（status: published かつ公開日あり）の記事だけを載せる。下書きは載せない。
  const publishedInsights = getPublishedInsights();
  const insightUpdatedAt = publishedInsights.map((insight) => insight.updatedAt ?? insight.publishedAt ?? "");
  const insightEntries: MetadataRoute.Sitemap =
    publishedInsights.length > 0
      ? [
          {
            url: `${siteUrl}/insights`,
            // 一覧は、掲載している記事の中で最も新しい更新日
            lastModified: new Date([...insightUpdatedAt].sort().at(-1)!),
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
      lastModified: new Date(pageUpdatedAt.home),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      lastModified: new Date(pageUpdatedAt.services),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/works`,
      lastModified: new Date(pageUpdatedAt.works),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/profile`,
      lastModified: new Date(pageUpdatedAt.profile),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(pageUpdatedAt.contact),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...insightEntries,
  ];
}
