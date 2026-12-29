/**
 * トップページ（LP）専用の文言。
 * 軸：「仕事が止まる場所から、動き出すまでをスクロールで見せる」。
 * 事実は既存の content（site.ts / services.ts / works.ts）の範囲に限り、新しい実績・数字・料金・事例・顧客の声は作らない。
 * 指示書（2026-12-20）の確定文案はそのまま使い、それ以外は既存の文言から取って出典をコメントに残す。
 * 数値の正本は site.ts（proofPoints / heroStats / meetupRecord / businessImpactMetrics）と、下の homeSeminarRecord。
 */
import { meetupRecord } from "@/content/site";

/**
 * 生成AI講座の記録。
 * - 出典：Insights「生成AI講座を、参加者の声から改善する」の公開本文（開催4回、12月15日の参加者15名・回答11件・回収率73%、
 *   分かりやすさ4.45、仕事に役立ちそう4.64）
 * - 操作実演の件数（12月15日に2件）は、2026-12-15 の講座の確定情報として指示書（2026-12-20）で本人確認済みとされたもの
 * 新しい数字は足さない。値を変えるときは出典の事実と合わせること。
 */
export const homeSeminarRecord = {
  count: 4,
  usefulScore: "4.64",
  clarityScore: "4.45",
  responses: 11,
  participants: 15,
  responseRate: "73%",
  demos: 2,
  latestDate: "2026年12月15日",
  insightSlug: "improving-ai-training-from-participant-feedback",
} as const;

/** ヒーロー。見出し・説明文・マイクロコピーは指示書（2026-12-20、LPヘッドライン改善 案1）の確定文案。行ごとに分けて持つ。 */
export const homeHero = {
  headlineLines: ["営業・採用で止まる仕事を、", "AIと仕組みで前に進める。"],
  // 事実：SES営業16年・採用約10年＝site.ts proofPoints、提供領域＝services.ts
  lead: "SES営業16年・採用約10年。現場の困りごとを整理し、AI活用・生成AI講座から、HP・小規模業務ツールまで、使える形にします。",
  primaryCta: "初回30分、無料で相談する",
  secondaryCta: "できることを見る",
  /** CTA の下に置く小さな一文 */
  microcopy: "初回30分無料／課題の整理だけでもご相談いただけます",
  /** ヒーローの補足の一文（指示書の文案。数字は meetupRecord・homeSeminarRecord から組み立てる） */
  note: `交流会${meetupRecord.count}回・延べ${meetupRecord.participants}名の運営と申込サイトの実運用、生成AI講座${homeSeminarRecord.count}回。現場で確かめた範囲から、小さく形にします。`,
};

/** TOP 専用ヘッダーの相談ボタン。 */
export const homeHeaderCta = "初回30分無料相談";

/**
 * 困りごと（付箋のような短文カード。解決の流れの前に独立したセクションとして置く）。指示書の例文。人物名・会社名・引用形式は付けない。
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
 * 解決の流れ（固定パネルの3段階）。見出し＋1行。
 * 困りごとは直前のセクションで見せるため、ここでは「整理」から始める（二重に見せない）。
 * 1行の出典：services.ts 03 support「業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます」、
 * 04 support「課題と必要機能を整理し…小さく形にします」、04 after「必要な機能だけを小さく試し、本格的に作るべきか判断できる」。
 */
export const homeFlowSteps = [
  { title: "課題を整理", line: "業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます。" },
  { title: "AI・ツールで試作", line: "必要な機能に絞って、小さく形にします。" },
  { title: "現場で使える形へ", line: "実際に使ってから、本格的に作るかどうかを判断できます。" },
];

/** 解決の流れの「試作」画面に使う実在の制作物（works.ts の slug。運用中） */
export const homeFlowWorkSlug = "ses-meetup-site";

/**
 * 4つの活動領域の入口。Products は開発中・構想で、提供中の製品はない（提供中と読める書き方にしない）。
 */
export const homeAreas: {
  name: string;
  status?: string;
  line: string;
  linkLabel: string;
  href: string;
  /** 開催実績の数字を写真と並べて大きく見せる領域だけ設定する（line → figure → figureNote の順に読む） */
  photo?: { src: string; alt: string; figure: string; figureNote: string };
}[] = [
  {
    name: "Products",
    status: "開発中・構想",
    line: "業務で使うツールの製品化を構想しています。現在、提供・販売している製品はありません。",
    linkLabel: "試作・デモを実績で見る",
    href: "/works",
  },
  {
    name: "Solutions",
    line: "営業・採用支援、AI導入・業務改善、Webサイト・LP制作のご相談に対応します。",
    linkLabel: "サービスを見る",
    href: "/services",
  },
  {
    name: "Education",
    line: "SES営業研修・人材育成と、生成AI講座・企業向けAI研修を行います。",
    linkLabel: "教育・研修を見る",
    href: "/services#education-training",
  },
  {
    name: "Community",
    line: "SES・IT営業交流会を企画・主催しています。",
    linkLabel: "交流会の実績を見る",
    href: "/works#work-ses-meetup-site",
    // 参加者の顔・名札・店内の掲示はモザイク処理済みの画像だけを置く（元画像はリポジトリに入れない）
    photo: {
      src: "/images/meetup/venue-wide.webp",
      alt: "SES・IT営業交流会の会場。参加者が立って料理を取ったり、テーブルで向かい合って話したりしている（顔はモザイク処理済み）。",
      figure: `全${meetupRecord.count}回・延べ${meetupRecord.participants}名`,
      figureNote: `（${meetupRecord.asOf}時点）。`,
    },
  },
];

/**
 * 実績欄（証明の序列）：大カード2枚 → 現場実績の帯 → 小カード3枚（見本・試作）。
 * 大カードの1行は指示書の文案。出典は works.ts（ses-meetup-site の summary）、
 * 講座は Insights 記事（12月15日の講座は説明・操作実演・ディスカッションの構成、題材は採用業務）と services.ts 05。
 * 講座の対象「営業・管理職・経営者向け」は、2026-12-15 に本人が確認した講座情報（主な参加者はSES営業、管理職、経営者）として
 * 指示書（2026-12-20 追加指示）で確定したもの。
 */
export const homeProof = {
  meetup: {
    slug: "ses-meetup-site",
    title: "SES・IT営業交流会／申込サイト",
    label: "実運用",
    figure: `全${meetupRecord.count}回・延べ${meetupRecord.participants}名`,
    figureNote: `（${meetupRecord.asOf}時点）`,
    line: "企画・主催から申込、定員、キャンセル対応までを実際に運用し、運営課題をもとに改善を続けています。",
  },
  seminar: {
    title: "生成AI講座・登壇",
    label: "講師・登壇",
    // アンケートの数字は recent の一文に入れ、数字表示は回数だけにして二重に見せない。
    // \u2060（改行しない目印）で「4.64／5」の途中で折り返さないようにする
    figure: `講座${homeSeminarRecord.count}回`,
    line: "営業・管理職・経営者向けに、安全な使い方と現場業務への当てはめを実演中心で伝えています。",
    recent: `直近の${homeSeminarRecord.latestDate}は${homeSeminarRecord.participants}名が参加し、操作実演を${homeSeminarRecord.demos}件実施。アンケートは回収率${homeSeminarRecord.responseRate}（${homeSeminarRecord.participants}名中${homeSeminarRecord.responses}名）で、『分かりやすさ』${homeSeminarRecord.clarityScore}\u2060／\u20605、『仕事に役立ちそう』${homeSeminarRecord.usefulScore}\u2060／\u20605でした。`,
    // 出典：components/sections/Speaking.tsx（/profile）「…講師チームに登録しました。現在は個別研修案件の紹介待ちです。」
    registration: "企業向けAI研修講師チーム登録済み（2026年12月、個別案件の紹介待ち）",
  },
};

/**
 * 小カード（見本・試作）。各3行は works.ts の summary から言い換えずに取った範囲で書く。
 * 制作見本は代表1件だけ置き、残りは /works へ誘導する。
 */
export const homeProofSmall = [
  {
    slug: "recruitment-insight",
    problem: "候補者・求人・企業・選考の情報が分かれ、停滞や次の対応が見えにくい",
    confirmed: "人材紹介会社へのヒアリングをもとに設計し、顧客へのデモ説明を経験",
    boundary: "受注・納品実績ではありません",
  },
  {
    slug: "matchpilot",
    problem: "SES営業で、次に誰へ連絡するかが担当者の記憶に頼っている",
    confirmed: "MVPの主要機能を開発し、架空データで動作を検証",
    boundary: "提供・販売はしておらず、導入実績と営業への効果は未検証",
  },
  {
    slug: "sample-northlight-digital",
    problem: "複数の事業を1ページで比べにくい",
    confirmed: "対象・提供内容・進め方・料金目安をタブで比べる構成を制作",
    boundary: "架空の会社の制作見本で、受注実績ではありません",
  },
];
/** 小カードのうち、画面を大きく見せる1件（works.ts の slug） */
export const homeProofFeaturedSlug = "matchpilot";
/** 制作見本に常時表示する断り書き（既存の文言） */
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
 * FAQ（各2行まで）。全件は /services#service-faq へ案内する。回答は既存の文言から：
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
