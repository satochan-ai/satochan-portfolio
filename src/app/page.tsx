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

export default function Home() {
  return (
    <>
      {/*
        構成順：ヒーロー → サービス概要 → 実績ハイライト → Insights → 事業者について（要約）→ 相談の流れ → CTA
        - ヒーロー：Hero / HeroBadges
        - サービス概要：ServicesSummary（03→05→06→04 と SES営業・採用の相談への導線）
        - 実績ハイライト：Proof / CoreValues / BusinessImpactHighlights / WorksSummary / ProfileVideo
        - Insights：InsightsTeaser
        - 事業者について（要約）：BusinessProfileSummary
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
