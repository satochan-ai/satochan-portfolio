// Insights の下書き公開制御を、環境変数の組み合わせで検証する。
// 実行: node --test scripts/insights-visibility.test.mjs（Node.js の型除去で .ts をそのまま読み込む）

import assert from "node:assert/strict";
import test from "node:test";

import {
  EMPTY_EXPORT_PLACEHOLDER_SLUG,
  canShowDraftInsights,
  getInsightStaticParams,
  getPublishedInsights,
  getVisibleInsights,
  insights,
} from "../src/content/insights.ts";

const ENV = {
  vercelProduction: { VERCEL: "1", VERCEL_ENV: "production", NODE_ENV: "production" },
  vercelProductionWithFlag: {
    VERCEL: "1",
    VERCEL_ENV: "production",
    NODE_ENV: "production",
    INSIGHTS_SHOW_DRAFTS: "1",
  },
  vercelPreview: { VERCEL: "1", VERCEL_ENV: "preview", NODE_ENV: "production" },
  vercelUnknownEnv: { VERCEL: "1", NODE_ENV: "production", INSIGHTS_SHOW_DRAFTS: "1" },
  cloudflareExport: { CLOUDFLARE_STATIC_EXPORT: "1", NODE_ENV: "production" },
  cloudflareExportWithFlag: {
    CLOUDFLARE_STATIC_EXPORT: "1",
    NODE_ENV: "production",
    INSIGHTS_SHOW_DRAFTS: "1",
  },
  cloudflarePagesCi: { CF_PAGES: "1", NODE_ENV: "production", INSIGHTS_SHOW_DRAFTS: "1" },
  localDev: { NODE_ENV: "development" },
  localProductionBuild: { NODE_ENV: "production" },
  localProductionBuildWithFlag: { NODE_ENV: "production", INSIGHTS_SHOW_DRAFTS: "1" },
  empty: {},
};

const expected = {
  vercelProduction: false,
  vercelProductionWithFlag: false,
  vercelPreview: true,
  vercelUnknownEnv: false,
  cloudflareExport: false,
  cloudflareExportWithFlag: false,
  cloudflarePagesCi: false,
  localDev: true,
  localProductionBuild: false,
  localProductionBuildWithFlag: true,
  empty: false,
};

/**
 * 公開済みの記事がちょうど1件の状態を、実データの公開状態に依存せずに作る
 * （1件目だけ公開、残りは明示的に下書きにする）。
 */
function withOnePublished() {
  return insights.map((insight, index) =>
    index === 0
      ? { ...insight, status: "published", publishedAt: "2026-12-20" }
      : { ...insight, status: "draft", publishedAt: null },
  );
}

test("下書きを表示してよい環境の判定", () => {
  for (const [name, env] of Object.entries(ENV)) {
    assert.equal(canShowDraftInsights(env), expected[name], name);
  }
});

test("本番系の環境では、表示できる記事に下書きが含まれない", () => {
  for (const name of [
    "vercelProduction",
    "vercelProductionWithFlag",
    "vercelUnknownEnv",
    "cloudflareExport",
    "cloudflareExportWithFlag",
    "cloudflarePagesCi",
    "localProductionBuild",
  ]) {
    const visible = getVisibleInsights(ENV[name]);
    assert.ok(visible.every((insight) => insight.status === "published"), name);
  }
});

test("Preview とローカル開発では、下書きを含む全記事を元の順で表示できる", () => {
  for (const name of ["vercelPreview", "localDev"]) {
    assert.deepEqual(
      getVisibleInsights(ENV[name]).map((insight) => insight.id),
      insights.map((insight) => insight.id),
      name,
    );
  }
});

test("sitemap の対象は公開済みの記事だけ（環境に関係しない）", () => {
  assert.ok(getPublishedInsights().every((insight) => insight.status === "published" && insight.publishedAt));
  const list = withOnePublished();
  assert.deepEqual(
    getPublishedInsights(list).map((insight) => insight.id),
    [list[0].id],
  );
});

test("公開済みの記事には実際の公開日（YYYY-MM-DD）がある", () => {
  for (const insight of insights.filter((item) => item.status === "published")) {
    assert.match(String(insight.publishedAt), /^\d{4}-\d{2}-\d{2}$/, insight.id);
  }
});

test("generateStaticParams：公開記事0件の本番系", () => {
  const draftsOnly = insights.map((insight) => ({ ...insight, status: "draft", publishedAt: null }));
  // Cloudflare の static export だけ、空配列を避けるための仮 slug を1件返す
  assert.deepEqual(getInsightStaticParams(ENV.cloudflareExport, draftsOnly), [
    { slug: EMPTY_EXPORT_PLACEHOLDER_SLUG },
  ]);
  assert.deepEqual(getInsightStaticParams(ENV.cloudflareExportWithFlag, draftsOnly), [
    { slug: EMPTY_EXPORT_PLACEHOLDER_SLUG },
  ]);
  // Vercel Production では何も生成しない（仮 slug も作らない）
  assert.deepEqual(getInsightStaticParams(ENV.vercelProduction, draftsOnly), []);
});

test("generateStaticParams：公開記事が1件以上あれば仮 slug を作らない", () => {
  const list = withOnePublished();
  for (const name of ["cloudflareExport", "vercelProduction"]) {
    assert.deepEqual(getInsightStaticParams(ENV[name], list), [{ slug: list[0].slug }], name);
  }
});

test("generateStaticParams：Preview では全記事を生成し、仮 slug を作らない", () => {
  const params = getInsightStaticParams(ENV.vercelPreview);
  assert.equal(params.length, insights.length);
  assert.ok(params.every((param) => param.slug !== EMPTY_EXPORT_PLACEHOLDER_SLUG));
});

test("仮 slug は実在する記事の slug と重ならない", () => {
  assert.ok(insights.every((insight) => insight.slug !== EMPTY_EXPORT_PLACEHOLDER_SLUG));
});
