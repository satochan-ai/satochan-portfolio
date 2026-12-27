import { serviceAreaGroups } from "@/content/services";

export const site = {
  name: "SATOCHAN Works",
  tagline: "営業・採用の業務改善 / AI活用",
  description:
    "SES営業・採用の現場経験をもとに、AI活用、業務改善、Web・業務ツール開発まで。課題整理から設計、実装、運用まで一貫して取り組んでいます。",
  hero: {
    // 改行は表示上の区切りのみ（文言は「現場の困りごとを、AIと仕組みで解決する。」）。
    headline: "現場の困りごとを、\nAIと仕組みで解決する。",
    sub: "営業・採用の現場経験をもとに、業務改善、生成AIの活用支援、研修、Web・業務ツールの制作まで。課題の整理から一緒に考えます。",
  },
} as const;

/** 6サービスの名称（正本は services.ts の serviceAreaGroups）。事業者情報とお問い合わせで共通に使う。 */
export const serviceTitles = serviceAreaGroups.flatMap((group) => group.services.map((service) => service.title));

export const about = {
  paragraphs: [
    "SES営業16年、採用業務約10年の経験があります。提案・商談や採用実務に加え、営業体制の立ち上げ、若手営業の教育、営業活動の可視化と改善、営業・採用業務の仕組み化に取り組んできました。",
    "最近は勤務先で、受託開発営業と自社パッケージ営業にも取り組み始めています。異業種企業との接点づくりや業務課題のヒアリング、開発相談の整理に加え、パッケージの案内や活用方法の検討を進めています。",
    "個人では、生成AIを活用した業務改善とWeb・業務ツール制作を続けています。Claude Code・CodexによるAI駆動開発や、生成AI活用講座・登壇にも取り組んでいます。",
  ],
  career: [
    { period: "中心経験", title: "SES営業16年 / 採用業務約10年", body: "営業体制づくり・若手教育・営業活動の可視化と改善・業務の仕組み化" },
    { period: "最近", title: "受託開発営業 / 自社パッケージ営業", body: "新たに取り組む領域として、異業種企業へのヒアリング・関係構築" },
    { period: "個人活動", title: "AI活用 / ツール制作 / 教育", body: "生成AIによる業務改善、AI駆動開発、講座・登壇" },
  ],
} as const;

/**
 * 本番URLは未確定。架空のドメインはハードコードしない。
 * - ローカル / URL未設定: null を返し、canonical・sitemap を出力しない
 * - Vercel: VERCEL_PROJECT_PRODUCTION_URL から自動解決
 * - 独自ドメイン確定後: NEXT_PUBLIC_SITE_URL を設定すれば全体へ反映される
 */
export function getSiteUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost}`;
  }

  return null;
}

export type NavItem = {
  href: string;
  label: string;
};

/** 並び：サービス／実績／（Insights）／プロフィール／お問い合わせ。Insights は Header で /works の後ろに入れる。 */
export const navItems: NavItem[] = [
  { href: "/services", label: "サービス" },
  { href: "/works", label: "実績" },
  { href: "/profile", label: "プロフィール" },
  { href: "/contact", label: "お問い合わせ" },
];

export type BusinessProfileRow = {
  label: string;
  value: string;
  href?: string;
};

/**
 * 事業者情報（/profile 冒頭とトップの要約で共通）。
 * 屋号・会社組織を思わせる表記は使わない。所在地は市区町村まで、メールアドレスは公開せずフォームへ案内する。
 * 「個人事業主」の表記は、事業開始・届出の状況を本人確認できるまで使わない。
 */
export const businessProfile: BusinessProfileRow[] = [
  { label: "事業者", value: "本田 暁" },
  { label: "所在地", value: "埼玉県さいたま市" },
  {
    label: "事業内容",
    value: serviceTitles.join("、"),
  },
  { label: "連絡方法", value: "お問い合わせフォーム", href: "/contact" },
  { label: "活動形態", value: "個人で活動しています" },
];

/** /profile 冒頭で氏名の下に表示する立ち位置（承認済みの文案）。 */
export const profileStatement =
  "SES営業16年・採用約10年の現場経験をもとに、営業組織づくりとAI活用による業務改善に取り組んでいます。";

/**
 * /profile の「現在の取り組み」。Speaking の直後、Skills の前に表示する。
 * 文言は承認済みの文案をそのまま掲載する。数値（16年）は本ファイルの proofPoints と同じ事実。
 */
export const currentActivities: { label: string; body: string }[] = [
  {
    label: "AIのスキル整備",
    body: "業務手順や判断基準を、AIが再現できる「スキル」の形に整理しています。資料作成の型や図解の点検基準など、日常の業務で実際に使うものを中心に、作成と検証を続けています。",
  },
  {
    label: "SES営業の体系化",
    body: "16年の実践をもとに、営業の判断基準や人材育成の考え方を体系化する取り組みを進めています。現場で使える形にすることを目指しています。",
  },
];

/** /profile の「5つの領域」。本ファイルと works.ts・Speaking にある事実の範囲でまとめる。 */
export const profileAreas = [
  { title: "営業マネジメント", body: "営業基盤のない状態からの立ち上げ、若手営業の教育、営業活動の可視化と改善。" },
  { title: "採用マネジメント", body: "採用業務約10年。営業・採用業務の仕組み化に取り組んできました。" },
  { title: "AI活用・開発", body: "生成AIによる業務改善と、Claude Code・CodexによるAI駆動開発。" },
  { title: "教育・講師", body: "SES営業教育（社外向け勉強会）と生成AI講座。" },
  { title: "事業推進", body: "受託開発営業・自社パッケージ営業（最近の取り組み）と、SES・IT営業交流会の企画・主催。" },
];

/** ヘッダーに常時表示する相談ボタン。 */
export const headerCta: NavItem = { href: "/contact", label: "ご相談はこちら" };

/** ヒーロー直下に表示する安心材料。 */
export const heroBadges = [
  "課題整理から対応",
  "既存ツールの活用も可",
  "制作後の相談も対応",
];

/** トップの「提供できる3つの価値」。能力の3領域から、それぞれの実績ページへ案内する。 */
export const coreValues = [
  {
    title: "営業・組織構築",
    body: "営業戦略の立案から、組織の立ち上げ、営業教育、業務の標準化まで。",
    href: "/profile#business-impact",
  },
  {
    title: "人事・採用",
    body: "採用戦略の設計、採用プロセスの改善、面接と教育の支援。",
    href: "/profile",
  },
  {
    title: "AI活用・業務改善",
    body: "課題の整理から、AI導入、自動化、仕組みの構築と運用まで。",
    href: "/works",
  },
];

export type ProofPoint = {
  value: string;
  unit?: string;
  label: string;
  note?: string;
  /** 数字の前提を明示する小さな注記 */
  footnote?: string;
};

/**
 * 事実ベースの数字のみ。推測値・誇張値は載せない。
 * 「AI活用ミニ講座 登壇」「Web・業務ツール 実運用」は Speaking / Selected Works で
 * より具体的に証明済みのため、Career Evidence（数字の実績）に絞る。
 */
export const proofPoints: ProofPoint[] = [
  {
    value: "16",
    unit: "年",
    label: "SES営業",
    note: "顧客需要・提案・接点・フォローの流れを理解する土台",
  },
  {
    value: "10",
    unit: "年",
    label: "採用（約）",
    note: "候補者・求人・評価・選考進捗の流れを理解する土台",
  },
  {
    value: "1,500",
    unit: "+",
    label: "営業・商談接点",
    note: "企業・技術者との打ち合わせ・商談の累計",
    footnote: "長期間保存している営業・打ち合わせ記録をもとにした概算です。",
  },
];

/**
 * トップの実績サマリー（Proof）で、数値の実績の下に添える登録実績。
 * 研修の実施実績ではないため、proofPoints の数値や登壇回数には加算しない。
 */
export const proofRegistrations: string[] = [
  "企業向けAI研修講師チーム登録（2026年12月）",
];

/**
 * 交流会の開催実績（本人確認済みの確定値。基準日: 2026年12月）。
 * /profile・/works の交流会申込サイトと、TOP の実績欄（2026-12-20 の指示で追加）に表示する。
 * 過去時点の記録（Insights記事など）は当時の実績として維持するため、ここへ合わせて書き換えない。
 */
const meetupCount = 9;
const meetupParticipants = 306;
const meetupAsOf = "2026年12月";

export const meetupRecord = {
  /** 開催回数・延べ参加者数・基準月（TOP の実績欄はここから組み立てる） */
  count: meetupCount,
  participants: meetupParticipants,
  asOf: meetupAsOf,
  /** /profile に置く統一表記 */
  profileText: `SES・IT営業交流会を企画・主催。${meetupAsOf}までに全${meetupCount}回開催し、延べ${meetupParticipants}名が参加。`,
  /** /works の交流会申込サイトに添える短い表記 */
  worksText: `全${meetupCount}回開催し、延べ${meetupParticipants}名が参加（${meetupAsOf}時点）`,
} as const;

/**
 * ファーストビューの実績表示。数値は上の proofPoints と同じ事実。
 * footnoteLabel がある項目は概算のため、proofPoints の注記（トップの #proof-note）へ案内する。
 */
export const heroStats: { value: string; label: string; footnoteLabel?: string }[] = [
  { value: "16年", label: "SES営業" },
  { value: "約10年", label: "採用業務" },
  { value: "1,500+", label: "営業・商談接点", footnoteLabel: "※1" },
];

export type BusinessImpactMetric = {
  value: string;
  label: string;
  description: string;
};

/** 個人の活動量だけでなく、立ち上げ・仕組み化まで担った範囲を示す。確定していない数字（社数の集計等）は含めない。 */
export const businessImpactMetrics: BusinessImpactMetric[] = [
  {
    value: "0→1",
    label: "営業立ち上げ",
    description: "営業基盤がない状態から、BPネットワークと提案導線を構築",
  },
  {
    value: "月50〜60社規模",
    label: "打ち合わせ創出",
    description: "新規商談・情報収集を継続的に創出",
  },
  {
    value: "若手教育 / 活動の可視化",
    label: "営業運用の仕組み化",
    description: "教育・進捗管理まで横断して担当",
  },
];

export type ContactChannel = {
  label: string;
  /** 正式な連絡先が確定するまでは null。架空の連絡先は置かない。 */
  href: string | null;
  /** 表示するアカウント名やアドレス */
  value: string | null;
};

/**
 * href / value が揃っているものだけ UI に表示される。
 * 公開先が確認できていない連絡手段（メール・X など）は、
 * 確定するまで追加しない。推測でURLを作らないこと。
 */
export const contactChannels: ContactChannel[] = [
  {
    label: "GitHub",
    href: "https://github.com/satochan-ai",
    value: "satochan-ai",
  },
];

export const contactTopics = serviceTitles;

export const contactSteps = [
  {
    title: "フォームからご相談",
    description: "困っていることや、作りたいものを簡単にご記入ください。原則3営業日以内に返信します。",
  },
  {
    title: "初回30分の無料相談",
    description: "現状とご希望をうかがい、対応できる範囲を確認します。",
  },
  {
    title: "お見積もり・開始",
    description: "実作業が必要な場合は、内容・費用・進め方をご提示し、合意いただいてから開始します。",
  },
];

export type AiWorkflowActor = "human" | "ai" | "both";

export type AiWorkflowLayer = {
  no: string;
  label: string;
  jp: string;
  actor: AiWorkflowActor;
  /** 層の担当内容を一文で要約する。詳細なツールの役割は折りたたみ側に置く。 */
  summary: string;
  /** その層で主に使うAIツール。利用実態を確認できたものだけを載せる。 */
  tools?: string[];
  /** 戻り工程の説明。矢印は装飾のため、戻り先は必ず文章でも示す。 */
  returnNote?: string;
};

/**
 * Human-led AI Workflow の5層。現在のAI活用方法を一般化した概念図で、
 * 各工程が自動で連携・実行される仕組みを示すものではない。
 */
export const aiWorkflowLayers: AiWorkflowLayer[] = [
  {
    no: "01",
    label: "人の責任者",
    jp: "課題設定・意思決定",
    actor: "human",
    summary: "目的・要件・優先順位・最終責任",
  },
  {
    no: "02",
    label: "AI戦略パートナー",
    jp: "調査・設計・計画",
    actor: "ai",
    summary: "課題整理・要件定義支援・作業指示",
    tools: ["ChatGPT"],
  },
  {
    no: "03",
    label: "AI開発エージェント",
    jp: "制作・実装・検証",
    actor: "ai",
    summary: "技術設計・実装・テスト・動作検証",
    tools: ["Claude Code", "Codex"],
  },
  {
    no: "04",
    label: "品質保証",
    jp: "品質管理",
    actor: "both",
    summary: "事実確認・レビュー・テスト・修正・停止",
    returnNote: "問題があれば必要な工程へ戻る",
  },
  {
    no: "05",
    label: "人の最終承認",
    jp: "最終承認・運用・改善",
    actor: "human",
    summary: "成果物の確認・公開判断・継続改善",
    returnNote: "運用後の課題は01の課題設定へ戻る",
  },
];

/**
 * 掲載するAIツールと役割（折りたたみ内に表示）。開発記録・運用で確認できた範囲に限る。
 * Claude（チャット版）・Gemini・Antigravity は、この図解での役割を確認できるまで載せない。
 * 本番公開そのものはVercel等が行うため、AIが単独で本番公開する表現にしない。
 */
export const aiWorkflowTools = [
  { name: "ChatGPT", role: "課題整理・要件定義支援・作業指示・レビュー支援" },
  { name: "Claude Code", role: "技術設計・実装・テスト・リリース作業" },
  { name: "Codex", role: "実装・テスト・コードレビュー・検証" },
];

/** AIモデルではない補助ツール。公開済みの説明範囲を超える内容（内部構成・構想）は載せない。 */
export const aiWorkflowSupports = [
  { name: "Obsidian", role: "記録・ナレッジ管理", href: "/works#case-obsidian-ai" },
  {
    name: "AI Development Hub",
    role: "複数AIの開発状況・進捗確認",
    href: "/works#work-ai-development-hub",
  },
];

export const aiWorkflowNotes = [
  "ツールは作業内容や難易度に応じて使い分けています。",
  "現在のAI活用方法を一般化した概念図です。すべてのAIが同時に稼働し、各工程が自動で連携していることを示すものではありません。",
];

/**
 * 品質管理の実践例（2026年11月24〜25日のポートフォリオ更新）。
 * AI Development Hub が自動で検出・停止・再開した事例ではない。
 * 事実確認時と再開時の担当AIを記録で特定できないため「開発担当AI」と表記する。
 */
export const qualityCheckCase = {
  title: "事実と指示に矛盾があれば止める。未確認事項は明示し、人が判断する。",
  body: "ポートフォリオの更新時に、本番反映済みという指示と開発記録の食い違いをAIが検出したため、実装を保留しました。リリース確認後に作業を再開し、テスト・レビュー・人間による承認を経て公開しました。",
  roles: [
    { actor: "人間", role: "掲載判断・最終承認" },
    { actor: "ChatGPT", role: "掲載設計・作業指示・レビュー支援" },
    { actor: "開発担当AI", role: "事実確認・実装・テスト" },
  ],
  link: { label: "関連する事例：SES営業交流会 申込サイト", href: "/works#case-ses-meetup" },
};

/**
 * 実践の進め方（本人承認済みの文案。文面を変えない）。
 * 締めの「15件」は、2026-12-09 に提示された追加改良候補15項目の一覧と、
 * 参謀の追加分析（portfolio-next-phase-analysis-2026-12-09.md 第3節）の個別評価表で照合済みとの指示書の記載による。
 * AI組織の内部構造・内部指示書の詳細・構想は載せない。
 */
export const aiWorkflowPractice = {
  title: "実践の進め方",
  lead: "このポートフォリオ自体も、この進め方で改善を続けています。",
  steps: [
    {
      label: "案を出す",
      body: "AIが課題と改善案を提示します。案はそのまま採用せず、比較の材料として扱います。",
    },
    {
      label: "現状を調べ、案を絞る",
      body: "本番サイトと記録を確認し、既存の内容との重複、公開してよい範囲、時期を照らして取捨選択します。",
    },
    {
      label: "人が決める",
      body: "進める項目と見送る項目を人が判断し、見送る場合は理由を残します。",
    },
    {
      label: "指示書で渡す",
      body: "範囲・手順・禁止事項を明記した指示書を作り、担当AIが実装します。",
    },
    {
      label: "検収して公開する",
      body: "差分と表示を確認し、合格したものだけを公開します。問題があれば止めて直します。",
    },
  ],
  closing:
    "2026年12月の改良では、追加の改善案が15件挙がりました。既存の内容との重複、公開してよい範囲、時期の3点で取捨選択し、実施する項目を絞りました。見送った項目にも、理由を付けて記録しています。",
};
