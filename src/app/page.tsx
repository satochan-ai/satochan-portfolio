import { Hero, HeroBadges } from "@/components/sections/Hero";
import {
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
      {/* 要約版：何者か → 実績の数字 → 提供できる3つの価値 → Business Impact 要点 → サービス要約 → 制作実績の要約 → Insights への案内 → 30秒動画 → 各ページへの導線 */}
      <Hero />
      <HeroBadges />
      <Proof />
      <CoreValues />
      <BusinessImpactHighlights />
      <ServicesSummary />
      <WorksSummary />
      <InsightsTeaser />
      <ProfileVideo />
      <HomePageLinks />
    </>
  );
}
