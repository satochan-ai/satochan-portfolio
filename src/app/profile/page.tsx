import type { Metadata, ResolvingMetadata } from "next";

import { About } from "@/components/sections/About";
import { ClaudeCodeSkills } from "@/components/sections/AiWorkflow";
import { BusinessProfile } from "@/components/sections/BusinessProfile";
import { CurrentActivities } from "@/components/sections/CurrentActivities";
import { BusinessImpact } from "@/components/sections/Proof";
import { Speaking } from "@/components/sections/Speaking";
import { Technology } from "@/components/sections/Technology";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

// URL は /profile のまま、ページの見出しを「プロフィール」にする。
const title = "プロフィール｜ポートフォリオ";
// 説明文は About セクションの導入文を流用する（新しい文言は作らない）。
const description =
  "これまでの中心的な経験、最近取り組み始めた業務、個人での活動を分けて紹介します。";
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
      <About />
      <BusinessImpact />
      <Speaking />
      <CurrentActivities />
      <ClaudeCodeSkills />
      <Technology />
    </>
  );
}
