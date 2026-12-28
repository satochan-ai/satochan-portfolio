import { HomeFlow } from "@/components/home/HomeFlow";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeBusinessInfo, HomeFaq, HomeFinal, HomeProblems, HomeProcess, HomeStrengths } from "@/components/home/HomeSections";
import { HomeProof, type ProofSmallCard } from "@/components/home/HomeProof";
import { HomeServices } from "@/components/home/HomeServices";
import { LpHeader } from "@/components/home/LpHeader";
import { LpMotion } from "@/components/home/LpMotion";
import { homeFlowWorkSlug, homeProof, homeProofFeaturedSlug, homeProofSmall, homeSeminarRecord } from "@/content/home";
import { getVisibleInsights } from "@/content/insights";
import { getSiteUrl, site } from "@/content/site";
import { works } from "@/content/works";
import { toJsonLd } from "@/lib/insights";

function workImage(slug: string) {
  const work = works.find((item) => item.slug === slug);
  if (!work?.image) return null;
  return { image: work.image, imageAlt: work.imageAlt ?? "" };
}

/** 実績欄の小カード。表示名・ステータス・画像は works.ts から取り、slug が sample- で始まるものは架空の制作見本 */
function getProofSmallCards(): ProofSmallCard[] {
  return homeProofSmall.flatMap((card) => {
    const work = works.find((item) => item.slug === card.slug);
    if (!work?.image) return [];
    return [
      {
        ...card,
        title: work.title,
        status: work.statusLabelJa,
        image: work.image,
        imageAlt: work.imageAlt ?? "",
        imageNote: work.imageNote,
        lead: `${work.summary.split("。")[0]}。`,
        sample: work.slug.startsWith("sample-"),
      },
    ];
  });
}

/** 講座カードのリンク先。アンケートの根拠がある記事が公開されていればそこへ、なければ /profile の登壇欄へ */
function getSeminarHref() {
  const article = getVisibleInsights().find((item) => item.slug === homeSeminarRecord.insightSlug);
  return article ? `/insights/${article.slug}` : "/profile#speaking";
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

  const proofCards = getProofSmallCards();
  const isFeatured = (card: ProofSmallCard) => card.slug === homeProofFeaturedSlug;

  return (
    <>
      {websiteJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(websiteJsonLd) }} />
      )}
      {/*
        LP 構成：「仕事が止まる場所から、動き出すまでをスクロールで見せる」
        ヘッダー（TOP専用）→ 1 ヒーロー（札が散らばる）→ 2 困りごと（札が一覧にそろう）→ 3 解決の流れ（固定パネル）→ 4 できること（3領域と、4つの活動領域の土台の図）
        → 5 強み（数字の帯）→ 6 実績（CRM → 大カード → 現場実績の帯 → 見本・試作の小カード）→ 7 進め方と料金 → 8 FAQ → 9 最終CTA → 事業者情報
        動きは LpMotion がまとめて管理する（動きを減らす設定・停止ボタンでは静止表示）。
      */}
      <LpMotion>
        <LpHeader />
        <HomeHero />
        <HomeProblems />
        <HomeFlow work={getFlowWork()} />
        <HomeServices />
        <HomeStrengths />
        <HomeProof
          meetup={workImage(homeProof.meetup.slug)}
          seminar={workImage("ai-mini-seminar")}
          seminarHref={getSeminarHref()}
          featured={proofCards.find(isFeatured) ?? null}
          small={proofCards.filter((card) => !isFeatured(card))}
        />
        <HomeProcess />
        <HomeFaq />
        <HomeFinal />
        <HomeBusinessInfo />
      </LpMotion>
    </>
  );
}
