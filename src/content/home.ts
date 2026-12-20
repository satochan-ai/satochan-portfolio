/**
 * トップページ（LP）専用の文言。
 * 軸：「仕事が止まる場所から、動き出すまでをスクロールで見せる」。
 * 事実は既存の content（site.ts / services.ts / works.ts）の範囲に限り、新しい実績・数字・料金・事例・顧客の声は作らない。
 * 指示書（2026-12-20）の確定文案はそのまま使い、それ以外は既存の文言から取って出典をコメントに残す。
 * 数値の正本は site.ts（proofPoints / heroStats）。
 */
import { services } from "@/content/services";

function serviceByNo(no: string) {
  const service = services.find((s) => s.no === no);
  if (!service) throw new Error(`service ${no} is not defined`);
  return service;
}

/** ヒーロー。見出しは指示書の確定文案。1行ずつマスク表示するため、行ごとに分けて持つ。 */
export const homeHero = {
  headlineLines: ["営業・採用の“止まる場所”を、", "AIと仕組みで動かす。"],
  // 指示書の説明文（事実：SES営業16年・採用約10年＝site.ts proofPoints、提供領域＝services.ts）
  lead: "SES営業16年・採用約10年。営業・採用の現場で止まる仕事を整理し、AI活用、生成AI講座、HP・小規模業務ツールまで、使える形にします。",
  primaryCta: "初回30分、無料で相談する",
  secondaryCta: "できることを見る",
  /** 背面の巨大な輪郭文字（装飾） */
  backdrop: "現場 × AI",
};

/** ヘッダー。氏名は site.ts businessProfile「事業者」と同じ。 */
export const homeHeaderCta = "初回30分無料相談";

/**
 * 困りごと（付箋のような短文カード）。指示書の例文。人物名・会社名・引用形式は付けない。
 * 対応する既存の課題：services.ts の consultationProblems・各サービスの problem。
 */
export const homeProblems = [
  "提案・フォローが担当者の記憶頼み",
  "候補者と求人の情報が散らばっている",
  "AIを入れたいが、何から始めるか決まらない",
  "HPはあるが、何を直せばよいか分からない",
  "転記と手作業に時間が取られている",
  "講座を受けても、現場の業務に落ちない",
];
export const homeProblemsClosing = "整理すれば、仕組みにできます";

/**
 * 解決の流れ（固定パネルの4段階）。見出し＋1行。
 * 1行の出典：services.ts 03 support「業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます」、
 * 04 support「課題と必要機能を整理し…小さく形にします」、04 after「必要な機能だけを小さく試し、本格的に作るべきか判断できる」。
 */
export const homeFlowSteps = [
  { title: "困りごと", line: "情報や手順が、人と場所に散らばっています。" },
  { title: "課題を整理", line: "業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます。" },
  { title: "AI・ツールで試作", line: "必要な機能に絞って、小さく形にします。" },
  { title: "現場で使える形へ", line: "実際に使ってから、本格的に作るかどうかを判断できます。" },
];

/** 解決の流れの「試作」画面に使う実在の制作物（works.ts の slug。運用中） */
export const homeFlowWorkSlug = "ses-meetup-site";

/**
 * できること（商品パッケージ）。名前は指示書の表記、「こんな方に」は services.ts の home.example、
 * できることは各サービスの examples / support / deliverables の語句から3点。
 */
export const homePackages = [
  {
    no: "03",
    name: "AI活用・業務改善支援",
    points: ["業務の棚卸し", "AI活用候補の整理", "小さく試せる運用への落とし込み"],
  },
  {
    no: "05",
    name: "生成AI講座・研修",
    points: ["入門編：基本と安全に使うための注意点", "実践編：参加者自身の業務への当てはめ", "事前に課題を伺って内容を組み立て"],
  },
  {
    no: "06",
    name: "HP制作・リニューアル",
    points: ["ヒアリングをもとに制作・リニューアル", "申込フォーム・更新しやすい構成の相談", "公開後の軽微な修正・運用の相談"],
  },
  {
    no: "04",
    name: "小規模業務ツール制作",
    points: ["申込フォームと管理表の連携", "簡易ダッシュボード", "必要な機能に絞って試作し、使ってから判断"],
  },
].map((item) => ({ ...item, service: serviceByNo(item.no) }));

/**
 * 強み。指示書の3項目、1行はそれぞれ site.ts about・services.ts 03 support・04 after から。
 */
export const homeStrengths = [
  { title: "現場を知っている", line: "SES営業16年・採用業務約10年の実務経験があります。" },
  { title: "課題を定義できる", line: "業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます。" },
  { title: "試作して確かめられる", line: "必要な機能だけを小さく試し、本格的に作るべきか判断できます。" },
];
/** 強みの背景を流れる文字（装飾） */
export const homeMarqueeWords = ["SES営業", "採用", "AI活用", "業務改善"];

/** 実績・制作見本の横スクロール。実在の制作物（運用中・デモ・試作）→ 架空の制作見本 の順。 */
export const homeShowcaseSlugs = [
  "ses-meetup-site",
  "recruitment-insight",
  "matchpilot",
  "sample-hoshimado",
  "sample-northlight-digital",
  "sample-tomoshibi",
];
/** 制作見本に常時表示する断り書き（指示書の文言） */
export const homeSampleNotice = "制作見本／架空の事例です。受注実績ではありません";

/**
 * 進め方と料金。出典：site.ts contactSteps（原則3営業日以内に返信／合意いただいてから開始）、
 * serviceFaq（一律の金額は設けていない）。金額は作らない。
 */
export const homePricing = {
  label: "初回30分",
  price: "¥0",
  quote: "内容を確認し、費用と進め方をご提示します",
};
export const homeProcessBadges = ["原則3営業日以内に返信", "30分・無料", "合意してから開始"];

/**
 * FAQ（各2行まで）。回答は既存の文言から：
 * 1 CTA帯「…といった段階でも構いません」、heroBadges「課題整理から対応」
 * 2 services.ts 03 home.support「既存のツールや運用の見直しで足りる場合は、新しいツールは作りません」
 * 3・4・5 serviceFaq の回答
 */
export const homeFaq = [
  {
    question: "何も決まっていない段階でも相談できますか？",
    answer: "はい。「何をAI化すべきか分からない」といった段階でも構いません。課題の整理から対応します。",
  },
  {
    question: "既存のツールを使えますか？",
    answer: "はい。既存のツールや運用の見直しで足りる場合は、新しいツールは作りません。",
  },
  {
    question: "制作後の相談はできますか？",
    answer: "使い方のご相談や軽微な修正には対応します。継続的な運用・保守や大きな改修は、内容に応じて別途ご相談ください。",
  },
  {
    question: "料金はどう決まりますか？",
    answer: "内容によって変わるため、一律の金額は設けていません。始める前にお見積もりをご提示し、お見積もりなしに費用は発生しません。",
  },
  {
    question: "相談だけでも大丈夫ですか？",
    answer: "はい。初回30分のご相談は無料です。困っていることと、対応できそうな範囲を確認します。",
  },
];

/** 最終CTA（指示書の確定文案） */
export const homeFinal = {
  headline: "まずは30分、現場の話を聞かせてください",
  cta: "初回30分、無料で相談する",
};
