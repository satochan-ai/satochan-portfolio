import { HomeFlow } from "@/components/home/HomeFlow";
import { HomeHero } from "@/components/home/HomeHero";
import {
  HomeBusinessInfo,
  HomeFaq,
  HomeFinal,
  HomeProblems,
  HomeProcess,
  HomeStrengths,
} from "@/components/home/HomeSections";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeShowcase } from "@/components/home/HomeShowcase";
import { LpHeader } from "@/components/home/LpHeader";
import { LpMotion } from "@/components/home/LpMotion";
import { homeFlowWorkSlug, homeSampleNotice, homeShowcaseSlugs } from "@/content/home";
import { getSiteUrl, site } from "@/content/site";
import { works } from "@/content/works";
import { toJsonLd } from "@/lib/insights";

/** 実績・制作見本の横スクロールに出す項目。画像がある制作物だけ。slug が sample- で始まるものは架空の制作見本 */
function getShowcaseSlides() {
  return homeShowcaseSlugs.flatMap((slug) => {
    const work = works.find((item) => item.slug === slug);
    if (!work?.image) return [];
    return [
      {
        slug: work.slug,
        title: work.title,
        category: work.category ?? "",
        image: work.image,
        imageAlt: work.imageAlt ?? "",
        status: work.statusLabelJa,
        sample: work.slug.startsWith("sample-"),
      },
    ];
  });
}

function getFlowWork() {
  const work = works.find((item) => item.slug === homeFlowWorkSlug);
  if (!work?.image) return null;
  return { title: work.title, image: work.image, imageAlt: work.imageAlt ?? "", status: work.statusLabelJa };
}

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
        LP 構成：「仕事が止まる場所から、動き出すまでをスクロールで見せる」
        ヘッダー（TOP専用）→ 1 ヒーロー → 2 困りごと → 3 解決の流れ（固定パネル）→ 4 できること（商品パッケージ）
        → 5 強み → 6 実績・制作見本 → 7 進め方と料金 → 8 FAQ → 9 最終CTA → 事業者情報
        動きは LpMotion がまとめて管理する（動きを減らす設定・停止ボタンでは静止表示）。
      */}
      <LpMotion>
        <LpHeader />
        <HomeHero />
        <HomeProblems />
        <HomeFlow work={getFlowWork()} />
        <HomeServices />
        <HomeStrengths />
        <HomeShowcase slides={getShowcaseSlides()} sampleNotice={homeSampleNotice} />
        <HomeProcess />
        <HomeFaq />
        <HomeFinal />
        <HomeBusinessInfo />
      </LpMotion>
    </>
  );
}
