/**
 * トップページ（LP）専用の文言。
 * 事実は既存の content（site.ts / services.ts / works.ts）の範囲に限り、新しい実績・数字・料金は作らない。
 * 各項目の出典をコメントに残す。数値そのものは site.ts の proofPoints / heroStats を正本とし、ここへ転記しない。
 */
import { services } from "@/content/services";

function serviceByNo(no: string) {
  const service = services.find((s) => s.no === no);
  if (!service) throw new Error(`service ${no} is not defined`);
  return service;
}

/** ヒーローで切り替えて見せるサービス名。services.ts の home.title（表示順は featuredServiceNos と同じ）。 */
export const heroServiceNames = ["03", "05", "06", "04"].map((no) => serviceByNo(no).home.title);

/** 困りごと。services.ts の consultationProblems・各サービスの problem から、文言を変えずに抜き出す。 */
export const homeProblems: { tag: string; text: string }[] = [
  { tag: "AI活用", text: "AIを業務に使いたいが、どこから始めればよいか分からない。" },
  { tag: "営業", text: "営業情報や次のアクションが、担当者の記憶に依存している。" },
  { tag: "採用", text: "採用フローや評価基準が、担当者ごとにばらついている。" },
  { tag: "業務ツール", text: "手作業では限界だが、大規模開発までは必要ない。" },
  { tag: "研修", text: "研修を受けても、自分の業務への当てはめ方が分からない。" },
  { tag: "ホームページ", text: "会社のホームページがない、または情報が古いままになっている。" },
];

/**
 * サービスの商品カード。本文は services.ts の home / support / after / deliverables をそのまま使う。
 * steps（進め方）は、各サービスの support 文に書かれている手順を、言い換えずに短く区切ったもの。
 */
export type HomeProduct = {
  no: string;
  steps: string[];
};

export const homeProducts: HomeProduct[] = [
  // 03：home.support「繰り返している作業を洗い出し、AIに任せる部分と人が確認する部分を分けて、作業の手順メモにまとめます。」
  { no: "03", steps: ["繰り返している作業を洗い出す", "AIに任せる部分と人が確認する部分を分ける", "作業の手順メモにまとめる"] },
  // 05：support「事前に課題を伺って内容を組み立てます」「講座・研修を実施します」
  { no: "05", steps: ["事前に課題を伺う", "対象者のレベルに合わせて内容を組み立てる", "講座・研修を実施する"] },
  // 06：support「ヒアリングをもとに…制作・リニューアルを行います」、after「軽微な修正や運用の相談に対応します」
  { no: "06", steps: ["ヒアリング", "制作・リニューアル", "公開後の軽微な修正・運用の相談"] },
  // 04：support「課題と必要機能を整理し…小さく形にします」、home.support「実際に使ってから、本格的に作るかどうかを判断できます」
  { no: "04", steps: ["課題と必要機能を整理する", "必要な機能に絞って試作する", "使ってから本格的に作るか判断する"] },
];

export function getHomeProducts() {
  return homeProducts.map((product) => ({ ...product, service: serviceByNo(product.no) }));
}

/**
 * 強み。heroBadges（site.ts）と、site.description・businessProfile・services.ts の文言を出典とする。
 * 「選ばれている」など、依頼実績を思わせる表現は使わない。
 */
export const homeStrengths: { title: string; body: string }[] = [
  {
    // site.ts proofPoints の note と about.paragraphs[0]
    title: "営業・採用の現場を知っている",
    body: "SES営業16年、採用業務約10年の経験があります。提案・商談や採用実務に加え、営業体制の立ち上げ、若手営業の教育、営業・採用業務の仕組み化に取り組んできました。",
  },
  {
    // site.description「課題整理から設計、実装、運用まで一貫して取り組んでいます。」、businessProfile「個人で活動しています」
    title: "課題整理から制作・公開まで一人で対応",
    body: "課題整理から設計、実装、運用まで一貫して取り組んでいます。個人で活動しています。",
  },
  {
    // heroBadges「既存ツールの活用も可」、services 03 home.support
    title: "既存ツールの活用も可",
    body: "既存のツールや運用の見直しで足りる場合は、新しいツールは作りません。",
  },
  {
    // heroBadges「制作後の相談も対応」、serviceFaq「制作後の修正や運用も相談できますか？」の回答
    title: "制作後の相談も対応",
    body: "作ったものを実際に使っていただく前提で、使い方のご相談や軽微な修正には対応します。",
  },
];

/**
 * 料金の考え方。serviceFaq（services.ts）の「相談だけでも大丈夫ですか？」「どのくらいの費用がかかりますか？」の回答から。
 * 固定料金は書かない。
 */
export const homePricing = {
  free: {
    label: "初回30分のご相談",
    value: "無料",
    body: "困っていることと、対応できそうな範囲を確認します。無料のご相談は相談内容の確認までで、詳細な分析や成果物の作成は含みません。",
  },
  quote: {
    label: "調査・資料作成・ツール制作などの実作業",
    value: "内容に応じてお見積もり",
    body: "内容によって変わるため、一律の金額は設けていません。実作業が必要な場合は、始める前にお見積もりをご提示します。お見積もりなしに費用が発生することはありません。",
  },
} as const;

/** 実績・見本で紹介する制作見本（works.ts の slug）。架空の題材であり、受注実績ではない。 */
export const homeSampleSlugs = ["sample-hoshimado", "sample-northlight-digital", "sample-tomoshibi"];
