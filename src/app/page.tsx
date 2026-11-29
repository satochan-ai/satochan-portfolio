import { Hero, HeroBadges } from "@/components/sections/Hero";
import {
  HomePageLinks,
  ServicesSummary,
  WorksSummary,
} from "@/components/sections/HomeSummary";
import { Proof } from "@/components/sections/Proof";

export default function Home() {
  return (
    <>
      {/* 要約版：何者か → 実績の数字 → サービス要約 → 制作実績の要約 → 各ページへの導線 */}
      <Hero />
      <HeroBadges />
      <Proof />
      <ServicesSummary />
      <WorksSummary />
      <HomePageLinks />
    </>
  );
}
