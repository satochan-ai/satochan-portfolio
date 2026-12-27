import type { Metadata, ResolvingMetadata } from "next";

import { About } from "@/components/sections/About";
import { ClaudeCodeSkills } from "@/components/sections/AiWorkflow";
import { BusinessProfile } from "@/components/sections/BusinessProfile";
import { CurrentActivities } from "@/components/sections/CurrentActivities";
import { ProfileAreas } from "@/components/sections/ProfileAreas";
import { BusinessImpact } from "@/components/sections/Proof";
import { Speaking } from "@/components/sections/Speaking";
import { Technology } from "@/components/sections/Technology";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

// URL は /profile のまま、ページの見出しを「プロフィール」にする。
const title = "プロフィール｜SATOCHAN Works";
// 検索結果や共有カードで経験の中身がわかる説明文。ページ本文（About の導入文）とは別の文。
const description =
  "SES営業16年・採用約10年の現場経験をもとに、営業組織づくりとAI活用による業務改善に取り組んでいます。経歴・実績・登壇記録の紹介です。";
const siteUrl = getSiteUrl();

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/profile" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/profile" })),
  };
}

export default function ProfilePage() {
  return (
    <>
      {/* 冒頭に事業者情報（h1）、その後に既存の経歴・実績を続ける。 */}
      <BusinessProfile />
      <ProfileAreas />
      <About />
      <BusinessImpact />
      <Speaking />
      <CurrentActivities />
      <ClaudeCodeSkills />
      <Technology />
    </>
  );
}
