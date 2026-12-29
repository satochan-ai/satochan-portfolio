import { caseStudies } from "@/content/caseStudies";
import { canShowDraftInsights, EMPTY_EXPORT_PLACEHOLDER_SLUG, type InsightEnv } from "@/content/insights";
import { products, productsPublished, type Product, type ProductDetail } from "@/content/products";
import { works } from "@/content/works";

/**
 * /products を表示してよい環境か。公開前は、Insights の下書きと同じ判定を使う
 * （本番では表示しない。Vercel の Preview と next dev では表示する。ローカルの build は INSIGHTS_SHOW_DRAFTS=1 で確認できる）。
 */
export function canShowProducts(env: InsightEnv = process.env): boolean {
  return productsPublished || canShowDraftInsights(env);
}

export type ProductWithDetail = Product & { detail: ProductDetail };

function hasDetail(product: Product): product is ProductWithDetail {
  return product.detail !== undefined;
}

/** 詳細ページを表示できる製品。表示できない環境では空。 */
export function getVisibleProductDetails(): ProductWithDetail[] {
  return canShowProducts() ? products.filter(hasDetail) : [];
}

/** static export は空の一覧を受け付けないため、そのときだけ実在しない slug を1件返す（Insights と同じ扱い）。 */
export function getProductStaticParams(): { slug: string }[] {
  const params = getVisibleProductDetails().map(({ slug }) => ({ slug }));
  if (params.length === 0 && process.env.CLOUDFLARE_STATIC_EXPORT === "1") {
    return [{ slug: EMPTY_EXPORT_PLACEHOLDER_SLUG }];
  }
  return params;
}

/** 製品画面。画像・代替テキスト・注記は works.ts を正本にする。 */
export function getProductScreen(detail: ProductDetail) {
  const work = works.find((item) => item.slug === detail.workSlug);
  if (!work?.image) return null;
  return { image: work.image, imageAlt: work.imageAlt ?? "", imageNote: work.imageNote };
}

/** 自動テストの件数と注記。caseStudies.ts を正本にする。 */
export function getProductTestResults(detail: ProductDetail) {
  const impact = caseStudies.find((item) => item.id === detail.caseStudyId)?.impact;
  if (!impact?.metricsNote || impact.metrics.length === 0) return null;
  return { metrics: impact.metrics, note: impact.metricsNote };
}
