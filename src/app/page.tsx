import { HomeHero } from "@/components/home/HomeHero";
import {
  HomeCta,
  HomeFaq,
  HomePricing,
  HomeProblems,
  HomeProcess,
  HomeShowcase,
  HomeStrengths,
} from "@/components/home/HomeSections";
import { HomeServices } from "@/components/home/HomeServices";
import { LpMotion } from "@/components/home/LpMotion";
import { BusinessProfileSummary } from "@/components/sections/BusinessProfile";
import { InsightsTeaser } from "@/components/sections/HomeSummary";
import { ProfileVideo } from "@/components/sections/ProfileVideo";
import { getHomeProducts } from "@/content/home";
import { getSiteUrl, site } from "@/content/site";
import { toJsonLd } from "@/lib/insights";

export default function Home() {
  // 本番URLが解決できないときは出力しない（架空URLを作らない）
  const siteUrl = getSiteUrl();
  const websiteJsonLd = siteUrl
    ? { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: `${siteUrl}/`, inLanguage: "ja" }
    : null;

  return (
    <>
      {websiteJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(websiteJsonLd) }} />
      )}
      {/*
        LP 構成（商品説明の流れ）：
        1 ヒーロー → 2 困りごと → 3 できること → 4 強み → 5 進め方 → 6 料金の考え方
        → 7 実績・見本（＋紹介動画） → Insights 案内 → 事業者情報 → 8 よくある質問 → 9 CTA 帯
        動きは LpMotion がまとめて管理する（動きを減らす設定・停止ボタンでは静止表示）。
      */}
      <LpMotion>
        <HomeHero />
        <HomeProblems />
        <HomeServices products={getHomeProducts()} />
        <HomeStrengths />
        <HomeProcess />
        <HomePricing />
        <HomeShowcase />
        <ProfileVideo />
        <InsightsTeaser />
        <BusinessProfileSummary />
        <HomeFaq />
        <HomeCta />
      </LpMotion>
    </>
  );
}
