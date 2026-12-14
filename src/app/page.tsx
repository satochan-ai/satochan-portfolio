import { BusinessProfileSummary } from "@/components/sections/BusinessProfile";
import { Hero, HeroBadges } from "@/components/sections/Hero";
import {
  ConsultationFlow,
  CoreValues,
  HomePageLinks,
  InsightsTeaser,
  ServicesSummary,
  WorksSummary,
} from "@/components/sections/HomeSummary";
import { ProfileVideo } from "@/components/sections/ProfileVideo";
import { BusinessImpactHighlights, Proof } from "@/components/sections/Proof";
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
        構成順：ヒーロー → サービス概要 → 実績ハイライト → Insights → プロフィール（要約）→ 相談の流れ → CTA
        - ヒーロー：Hero / HeroBadges
        - サービス概要：ServicesSummary（03→05→06→04 と SES営業・採用の相談への導線）
        - 実績ハイライト：Proof / CoreValues / BusinessImpactHighlights / WorksSummary / ProfileVideo
        - Insights：InsightsTeaser
        - プロフィール（要約）：BusinessProfileSummary
        - 相談の流れ：ConsultationFlow
        - CTA：HomePageLinks
      */}
      <Hero />
      <HeroBadges />
      <ServicesSummary />
      <Proof />
      <CoreValues />
      <BusinessImpactHighlights />
      <WorksSummary />
      <ProfileVideo />
      <InsightsTeaser />
      <BusinessProfileSummary />
      <ConsultationFlow />
      <HomePageLinks />
    </>
  );
}
