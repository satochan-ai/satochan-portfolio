import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import { InsightList, type InsightListItem } from "@/components/insights/InsightList";
import {
  getPublishedInsights,
  getVisibleInsights,
  insightCategoryLabels,
  insightCategoryOrder,
  insightsIntro,
} from "@/content/insights";
import { getSiteUrl, site } from "@/content/site";
import { formatInsightDate, toJsonLd } from "@/lib/insights";
import { socialMetadata } from "@/lib/social-metadata";

const title = "Insights（実務から考えたこと）｜SATOCHAN Works";
const description = insightsIntro.description;

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  // 公開済みの記事がない間（Preview で下書きだけを表示している間）は、検索エンジンに登録させない。
  const hasPublished = getPublishedInsights().length > 0;
  return {
    title: { absolute: title },
    description,
    // canonical は公開済みの記事があるときだけ。ない間はルートの canonical（"/"）を引き継がないよう null にする。
    alternates: { canonical: siteUrl && hasPublished ? "/insights" : null },
    ...(hasPublished ? {} : { robots: { index: false, follow: false } }),
    ...(await socialMetadata(parent, { title, description, path: hasPublished ? "/insights" : undefined })),
  };
}

export default function InsightsPage() {
  const visible = getVisibleInsights();
  if (visible.length === 0) {
    notFound();
  }

  const items: InsightListItem[] = visible.map((insight) => ({
    slug: insight.slug,
    title: insight.title,
    category: insight.category,
    categoryLabel: insightCategoryLabels[insight.category],
    summary: insight.summary,
    publishedAt: insight.publishedAt,
    publishedLabel: formatInsightDate(insight.publishedAt),
    isDraft: insight.status === "draft",
  }));
  const categories = insightCategoryOrder
    .filter((category) => visible.some((insight) => insight.category === category))
    .map((category) => ({ value: category, label: insightCategoryLabels[category] }));

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = siteUrl
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${siteUrl}/insights` },
        ],
      }
    : null;

  return (
    <section aria-labelledby="insights-title" className="border-t border-line/70 bg-bg py-20 sm:py-28">
      {breadcrumbJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd) }} />
      )}
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="text-eyebrow font-medium uppercase text-accent">{insightsIntro.eyebrow}</p>
        <h1 id="insights-title" className="mt-5 max-w-[19ch] text-display font-bold [text-wrap:balance] [word-break:auto-phrase]">
          {insightsIntro.title}
        </h1>
        <p className="mt-7 max-w-prose text-base leading-loose text-muted sm:text-lg">{insightsIntro.description}</p>

        <div className="mt-12 sm:mt-16">
          <InsightList items={items} categories={categories} />
        </div>
      </div>
    </section>
  );
}
