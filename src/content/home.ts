/**
 * トップページ（LP）専用の文言。
 * 方針：読ませずに見せる。各セクションは「見出し＋1行＋絵」を基本にし、詳しい説明は /services・/works・/profile へ案内する。
 * 事実は既存の content（site.ts / services.ts / works.ts / insights.ts）の範囲に限り、新しい実績・数字・料金は作らない。
 * 短く言い換えた文言は、元の文と出典をコメントに残す。数値の正本は site.ts（proofPoints / heroStats）。
 */
import type { LpIconName } from "@/components/home/LpIcon";
import { services } from "@/content/services";

function serviceByNo(no: string) {
  const service = services.find((s) => s.no === no);
  if (!service) throw new Error(`service ${no} is not defined`);
  return service;
}

/** ヒーローで切り替えて見せるサービス名。services.ts の home.title（表示順は featuredServiceNos と同じ）。 */
export const heroServiceNames = ["03", "05", "06", "04"].map((no) => serviceByNo(no).home.title);

/**
 * ヒーローの実績帯に加える「講座4回」。
 * 出典：insights.ts E-01「講座は、交流会コミュニティ『つなぐ会』で実施しています。これまでに開催したのは、次の4回です。」
 * （2026年8月・9月・10月・12月）。講師チーム登録はここに数えない。
 */
export const heroSeminarStat = { value: "4回", label: "生成AI講座（つなぐ会）" };

/**
 * 困りごと（短い一言）。元の文は /services の「相談できること」と各サービスの課題欄にある。
 * 元の文：services.ts consultationProblems 01〜04、サービス05・06 の problem。
 */
export const homeProblems: { icon: LpIconName; tag: string; text: string }[] = [
  // tag は画面に出さない（分類のメモ）
  // 「AIを業務に使いたいが、どこから始めればよいか分からない。」
  { icon: "spark", tag: "AI活用", text: "AIを、どこから使えばいいか分からない" },
  // 「営業情報や次のアクションが、担当者の記憶に依存している。」
  { icon: "chat", tag: "営業", text: "次のアクションが、担当者の記憶頼み" },
  // 「採用フローや評価基準が、担当者ごとにばらついている。」
  { icon: "users", tag: "採用", text: "評価基準が、担当者ごとにばらばら" },
  // 「手作業では限界だが、大規模開発までは必要ない。」
  { icon: "tool", tag: "手作業", text: "手作業は限界。でも大規模開発は不要" },
  // 「研修を受けても、自分の業務への当てはめ方が分からない。」
  { icon: "book", tag: "研修", text: "研修を、自分の業務に当てはめられない" },
  // 「会社のホームページがない、または情報が古いままになっている。」
  { icon: "monitor", tag: "HP", text: "ホームページがない・情報が古い" },
];

/**
 * サービスの商品カード。カードはアイコンと名前だけ。詳細パネルには home.example・進め方・成果物の例を置く。
 * steps（進め方）は、各サービスの support 文に書かれている手順を、言い換えずに短く区切ったもの。
 */
export type HomeProduct = {
  no: string;
  icon: LpIconName;
  steps: string[];
};

export const homeProducts: HomeProduct[] = [
  // 03：home.support「繰り返している作業を洗い出し、AIに任せる部分と人が確認する部分を分けて、作業の手順メモにまとめます。」
  { no: "03", icon: "spark", steps: ["作業を洗い出す", "AIと人の分担を決める", "手順メモにまとめる"] },
  // 05：support「事前に課題を伺って内容を組み立てます」「講座・研修を実施します」
  { no: "05", icon: "book", steps: ["事前に課題を伺う", "内容を組み立てる", "講座・研修を実施"] },
  // 06：support「ヒアリングをもとに…制作・リニューアルを行います」、after「軽微な修正や運用の相談に対応します」
  { no: "06", icon: "monitor", steps: ["ヒアリング", "制作・リニューアル", "公開後の相談"] },
  // 04：support「課題と必要機能を整理し…小さく形にします」、home.support「実際に使ってから、本格的に作るかどうかを判断できます」
  { no: "04", icon: "tool", steps: ["必要機能を整理", "小さく試作", "使ってから判断"] },
];

export function getHomeProducts() {
  return homeProducts.map((product) => ({ ...product, service: serviceByNo(product.no) }));
}

/**
 * 強み（記号と短い見出し）。出典：site.ts heroBadges・description・businessProfile、about.paragraphs[0]。
 * 「選ばれている」など、依頼実績を思わせる表現は使わない。
 */
export const homeStrengths: { icon: LpIconName; title: string }[] = [
  { icon: "compass", title: "営業・採用の現場を知っている" },
  // site.description「課題整理から設計、実装、運用まで一貫して取り組んでいます。」、businessProfile「個人で活動しています」
  { icon: "layers", title: "課題整理から公開まで一人で対応" },
  // heroBadges「既存ツールの活用も可」
  { icon: "tool", title: "既存ツールの活用も可" },
  // heroBadges「制作後の相談も対応」
  { icon: "refresh", title: "制作後の相談も対応" },
];

/**
 * 進め方の3ステップ（contactSteps の title）に添える短い数字・条件。
 * 出典：contactSteps の description「原則3営業日以内に返信します」「合意いただいてから開始します」、title「初回30分の無料相談」。
 */
export const homeProcessIcons: LpIconName[] = ["mail", "chat", "calendar"];
export const homeProcessBadges = ["原則3営業日以内に返信", "30分・無料", "合意してから開始"];

/** 料金の考え方。serviceFaq（services.ts）の回答から。固定料金は書かない。 */
export const homePricing = {
  free: { label: "初回のご相談", big: "30分", unit: "無料" },
  quote: { label: "実作業", big: "お見積もり", unit: "内容に応じて" },
  // serviceFaq「どのくらいの費用がかかりますか？」の回答の最後の一文
  note: "お見積もりなしに費用が発生することはありません。",
} as const;

/** 実績・見本で紹介する制作見本（works.ts の slug）。架空の題材であり、受注実績ではない。 */
export const homeSampleSlugs = ["sample-hoshimado", "sample-northlight-digital", "sample-tomoshibi"];
