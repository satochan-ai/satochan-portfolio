import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InsightBlocks } from "@/components/insights/InsightBlocks";
import { InsightDiagram } from "@/components/insights/InsightDiagram";
import { getVisibleInsightBySlug, getVisibleInsights, isPublishedInsight } from "@/content/insights";
import { getSiteUrl, site } from "@/content/site";
import {
  formatInsightDate,
  getRelatedInsights,
  resolveRelatedLinks,
  toJsonLd,
} from "@/lib/insights";

// generateStaticParams に含まれない slug（存在しない記事・本番での下書き）は 404 にする。
export const dynamicParams = false;

// static export（Cloudflare Backup）は空配列を受け付けないため、表示できる記事が0件のときだけ
// 実在しない slug を1件返す。ページ側では見つからないので 404 として出力され、記事は公開されない。
const EMPTY_EXPORT_PLACEHOLDER = "_none";

export function generateStaticParams() {
  const params = getVisibleInsights().map((insight) => ({ slug: insight.slug }));
  if (params.length === 0 && process.env.CLOUDFLARE_STATIC_EXPORT === "1") {
    return [{ slug: EMPTY_EXPORT_PLACEHOLDER }];
  }
  return params;
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const insight = getVisibleInsightBySlug(slug);
  if (!insight) return {};

  const siteUrl = getSiteUrl();
  const published = isPublishedInsight(insight);
  const path = `/insights/${insight.slug}`;
  return {
    title: { absolute: insight.seoTitle },
    description: insight.description,
    authors: [{ name: insight.author }],
    // 下書き（Preview での検収用）は canonical を出さず、検索エンジンに登録させない。
    ...(siteUrl && published ? { alternates: { canonical: path } } : {}),
    ...(published ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      type: "article",
      title: insight.seoTitle,
      description: insight.description,
      ...(siteUrl && published ? { url: `${siteUrl}${path}` } : {}),
      ...(insight.publishedAt ? { publishedTime: insight.publishedAt } : {}),
      ...(insight.updatedAt ? { modifiedTime: insight.updatedAt } : {}),
      authors: [insight.author],
      section: insight.category,
    },
    twitter: { title: insight.seoTitle, description: insight.description },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = getVisibleInsightBySlug(slug);
  if (!insight) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const published = isPublishedInsight(insight);
  const path = `/insights/${insight.slug}`;
  const publishedLabel = formatInsightDate(insight.publishedAt);
  const updatedLabel = insight.updatedAt !== insight.publishedAt ? formatInsightDate(insight.updatedAt) : null;
  const relatedLinks = resolveRelatedLinks(insight.related);
  const relatedInsights = getRelatedInsights(insight);

  // 日付・URL は実在する値だけを入れる（未公開の日付や架空のURLを作らない）。
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: insight.title,
    description: insight.description,
    inLanguage: "ja",
    articleSection: insight.category,
    author: { "@type": "Person", name: insight.author },
    ...(insight.publishedAt ? { datePublished: insight.publishedAt } : {}),
    ...(insight.updatedAt ? { dateModified: insight.updatedAt } : {}),
    ...(siteUrl && published ? { url: `${siteUrl}${path}`, mainEntityOfPage: `${siteUrl}${path}` } : {}),
  };
  const breadcrumbJsonLd = siteUrl
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${siteUrl}/insights` },
          { "@type": "ListItem", position: 3, name: insight.title, item: `${siteUrl}${path}` },
        ],
      }
    : null;

  return (
    <article aria-labelledby="insight-title" className="border-t border-line/70 bg-bg pb-20 pt-10 sm:pb-28 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(articleJsonLd) }} />
      {breadcrumbJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd) }} />
      )}

      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <div className="mx-auto max-w-[46rem]">
          <nav aria-label="パンくずリスト">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-fg hover:underline">
                  トップ
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/insights" className="hover:text-fg hover:underline">
                  Insights
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="min-w-0 truncate text-fg/80">
                {insight.title}
              </li>
            </ol>
          </nav>

          <header className="mt-10">
            <p className="font-mono text-xs text-accent">{insight.category}</p>
            <h1 id="insight-title" className="mt-4 text-h2 font-bold [text-wrap:balance] [word-break:auto-phrase]">
              {insight.title}
            </h1>
            <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <div className="flex gap-1.5">
                <dt>執筆</dt>
                <dd className="text-fg">{insight.author}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt>公開日</dt>
                <dd className="text-fg">
                  {insight.publishedAt && publishedLabel ? (
                    <time dateTime={insight.publishedAt}>{publishedLabel}</time>
                  ) : (
                    "未定（下書き）"
                  )}
                </dd>
              </div>
              {insight.updatedAt && updatedLabel && (
                <div className="flex gap-1.5">
                  <dt>更新日</dt>
                  <dd className="text-fg">
                    <time dateTime={insight.updatedAt}>{updatedLabel}</time>
                  </dd>
                </div>
              )}
            </dl>

            {!published && (
              <p className="mt-6 rounded-card border border-gold bg-bg px-4 py-3 text-sm leading-relaxed text-fg">
                この記事は下書きです。Preview での確認用に表示しており、本番サイトには公開していません。
              </p>
            )}

            {insight.notice && (
              <p className="mt-6 rounded-card border-l-4 border-accent bg-surface px-4 py-3 text-sm leading-relaxed text-fg">
                {insight.notice}
              </p>
            )}

            <p className="mt-8 text-base leading-loose text-fg sm:text-lg">{insight.lead}</p>
          </header>

          <nav aria-labelledby="insight-toc-title" className="mt-10 rounded-card border border-line bg-surface p-5 sm:p-6">
            <h2 id="insight-toc-title" className="text-sm font-bold text-fg">
              目次
            </h2>
            <ol className="mt-3 space-y-2 text-sm">
              {insight.sections.map((section, index) => (
                <li key={section.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)]">
                  <span className="font-mono text-xs leading-[1.6rem] text-muted">{String(index + 1).padStart(2, "0")}</span>
                  <a href={`#${section.id}`} className="leading-relaxed text-accent hover:underline [word-break:auto-phrase]">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-4">
            {insight.sections.map((section) => {
              const diagramHere = insight.diagram.sectionId === section.id;
              const diagram = <InsightDiagram diagram={insight.diagram} title={insight.title} />;
              return (
                <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-14">
                  <h2
                    id={`${section.id}-title`}
                    className="border-t border-line pt-8 text-[1.375rem] font-bold leading-snug text-fg sm:text-2xl [word-break:auto-phrase]"
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-6 text-base">
                    {diagramHere && insight.diagram.placement === "start" && diagram}
                    <InsightBlocks blocks={section.blocks} />
                    {diagramHere && insight.diagram.placement === "end" && diagram}
                  </div>
                </section>
              );
            })}
          </div>

          {relatedLinks.length > 0 && (
            <section aria-labelledby="insight-related-title" className="mt-16 border-t border-line pt-8">
              <h2 id="insight-related-title" className="text-[1.375rem] font-bold text-fg sm:text-2xl">
                関連する制作物・相談内容
              </h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {relatedLinks.map((link) => (
                  <li key={link.href}>
                    <RelatedLink {...link} />
                  </li>
                ))}
                <li>
                  <RelatedLink kindLabel="お問い合わせ" label="ご相談はこちら" href="/contact" external={false} />
                </li>
              </ul>
            </section>
          )}

          {relatedInsights.length > 0 && (
            <section aria-labelledby="insight-related-articles-title" className="mt-14">
              <h2 id="insight-related-articles-title" className="text-[1.375rem] font-bold text-fg sm:text-2xl">
                関連記事
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {relatedInsights.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/insights/${related.slug}`}
                      className="flex h-full flex-col rounded-card border border-line bg-bg p-5 transition-colors hover:border-gold"
                    >
                      <span className="font-mono text-xs text-accent">{related.category}</span>
                      <span className="mt-2 font-bold text-fg [word-break:auto-phrase]">{related.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-14">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-full border border-fg/20 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/50"
            >
              <span aria-hidden>&larr;</span> Insights の一覧へ戻る
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function RelatedLink({
  kindLabel,
  label,
  href,
  status,
  external,
}: {
  kindLabel: string;
  label: string;
  href: string;
  status?: string;
  external: boolean;
}) {
  const content = (
    <>
      <span className="w-24 shrink-0 text-xs text-muted">{kindLabel}</span>
      <span className="min-w-0 flex-1">
        <span className="font-medium text-fg group-hover:text-accent group-hover:underline [word-break:auto-phrase]">{label}</span>
        {status && <span className="ml-2 text-xs text-muted">（{status}）</span>}
        {external && <span className="sr-only">（外部サイトを新しいタブで開きます）</span>}
      </span>
      <span aria-hidden className="text-sm text-accent">
        {external ? "↗" : "→"}
      </span>
    </>
  );
  const className = "group flex items-baseline gap-3 py-4";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
