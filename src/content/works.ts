import { meetupRecord } from "@/content/site";

export type WorkStatusKind = "live" | "development" | "speaking" | "personal";

export const portfolioVideo = {
  summary: "30秒で見る｜現場経験から、制作・公開まで",
  description:
    "SES営業・採用の現場経験をもとに、課題整理から業務設計、AIを活用したツール制作・検証・公開までを30秒で紹介します。",
  note:
    "交流会サイトは自主運営・実運用。SES案件・人材チェックLiteと求人票改善チェッカーは、公開ツール・利用者検証前です。画面は架空入力の例で、求人チェッカーには未回答項目が残っています。",
  src: "/videos/portfolio-promo-30s.mp4",
  poster: "/videos/portfolio-promo-30s-poster.webp",
  posterAlt: "satochan｜業務改善 × AI活用。課題整理から、制作・検証・公開まで。",
} as const;

/** /works の絞り込みの分類（表示順）。「すべて」は含めない。 */
export const workFilters = [
  { value: "live", label: "実運用中" },
  { value: "prototype", label: "デモ・試作" },
  { value: "ai", label: "AI業務改善" },
  { value: "sales-hr", label: "営業・採用" },
  { value: "tool", label: "公開ツール" },
  { value: "speaking", label: "講師・登壇" },
] as const;

export type WorkFilterValue = (typeof workFilters)[number]["value"];

export type Work = {
  slug: string;
  /** /works の絞り込みで該当する分類。複数指定できる。 */
  filters: WorkFilterValue[];
  title: string;
  /** 分類の表示（Webアプリ／イベント運営 など）。未設定の作品は表示しない。 */
  category?: string;
  statusLabel: string;
  /** 画面に表示する日本語の状態（運用中・デモ・試作 など）。 */
  statusLabelJa: string;
  statusKind: WorkStatusKind;
  /** カードに出す2〜3行の説明 */
  summary: string;
  /** 何の業務で使われているか。技術より先に見せる。 */
  usedFor?: string;
  /** 公開可能な機能・要素。事実のみ。 */
  highlights: string[];
  /**
   * 実装で確認できた技術のみ。推測は入れない。
   * 未確認の場合は空配列にして UI 側で非表示にする。
   */
  stack: string[];
  /** 一覧カードでは比較しやすい主要技術だけを表示する。 */
  cardStack?: string[];
  /** public/images/works/ 配下のパス。未用意の間は null。 */
  image: string | null;
  imageAlt: string | null;
  /** 画像と説明の版が違う場合など、/works と TOP の画像の下に出す補足。 */
  imageNote?: string;
  /** /works の事例カードで image の下に並べる追加の画面（16:10）。設定した作品は、image も切り取らず全体を見せる。 */
  screens?: { src: string; alt: string }[];
  /** /works の事例カードに並べる現場の写真。顔・名札・掲示をモザイク処理した画像だけを置く。 */
  photos?: { src: string; alt: string; width: number; height: number }[];
  /** 詳細な Case Study がある場合、そのアンカー */
  caseStudyHref?: string;
  /** 詳細リンクの表示名。未指定時は既定の文言を使う。 */
  caseStudyLabel?: string;
  href?: string;
  /** 公開リンクの表示名。未指定時は既定の文言を使う。 */
  hrefLabel?: string;
  /** 代表的な事例のみ設定する要約。未実測の成果数値は含めない。 */
  miniCase?: MiniCase;
  /**
   * /works の CASE 形式で上部に表示する場合の番号（"01" など）。
   * トップページの制作実績の要約にも、この番号順で表示する。
   */
  caseNo?: string;
  /** この制作物に関連して相談できる業務。納品実績ではなく、制作物と相談内容の関連付け。 */
  relatedConsultation?: string;
  /**
   * 制作でのAIの使い方。開発記録・実装・PR等で確認できた範囲だけを書く。
   * /works の一覧にだけ表示し、トップページの代表作品カードには出さない。
   * Case Study がある作品は、Case Study 側の説明に統合して重複させない。
   */
  aiUsage?: string;
};

export type MiniCase = {
  problem: string;
  approach: string;
  changedState: string;
};

/**
 * 掲載情報は公開可能な事実のみ。
 * 取引先企業名 / 担当者名 / 単価 / 契約条件 / 商流 / 営業記録原文は一切載せない。
 * stack は各リポジトリの実装で確認できたものだけを記載している。
 */
export const works: Work[] = [
  {
    slug: "ses-meetup-site",
    filters: ["live", "sales-hr"],
    caseNo: "01",
    title: "SES営業交流会 申込サイト",
    category: "Webアプリ／イベント運営",
    statusLabel: "Live / Production",
    statusLabelJa: "運用中",
    statusKind: "live",
    summary:
      "主催するSES営業交流会で実際に運用している申込・参加者管理サイト。定員管理やキャンセル対応に加え、運営課題をもとにキャンセル理由の収集機能を追加するなど、継続的に改善しています。",
    highlights: [
      "申込受付・定員管理とGoogle Spreadsheetへの連携",
      "受付メールとキャンセル後の残席復元",
      meetupRecord.worksText,
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GAS Web App",
      "Google Spreadsheet",
      "Vercel",
    ],
    cardStack: ["Next.js", "TypeScript", "GAS Web App", "Google Spreadsheet"],
    image: "/images/works/ses-meetup-site-202610.png",
    imageAlt:
      "SES営業交流会 申込サイトの開催案内セクション。開催時間・会場・参加費・定員と、受付中の表示、第7回への申込ボタン、申込受付期間が並んでいる。",
    photos: [
      {
        src: "/images/meetup/smiling-table.webp",
        alt: "SES営業交流会のテーブル席で、参加者が向かい合って談笑している様子（顔はモザイク処理済み）。",
        width: 1078,
        height: 674,
      },
      {
        src: "/images/meetup/discussion.webp",
        alt: "SES営業交流会のテーブル席で、身ぶりを交えて話す参加者と、聞いている2人の参加者（顔はモザイク処理済み）。",
        width: 1026,
        height: 641,
      },
    ],
    caseStudyHref: "#case-ses-meetup",
    href: "https://event-entry-site.vercel.app/",
    relatedConsultation:
      "申込フォームの制作、管理表との連携、受付業務の効率化などに応用できる事例です。",
  },
  {
    slug: "recruitment-insight",
    filters: ["prototype", "sales-hr"],
    caseNo: "02",
    title: "Recruitment Insight",
    category: "採用業務",
    statusLabel: "Demo / Recruiting Operations",
    statusLabelJa: "デモ",
    statusKind: "development",
    summary:
      "実際の人材紹介会社に要件をヒアリングし、その内容をもとに設計・試作した採用業務デモ。候補者・求人・企業・選考情報を横断し、採用ファネル、停滞、離脱理由、次回アクションを可視化します。顧客へのデモ説明経験はありますが、受注・納品実績ではありません。",
    highlights: [],
    // 公開Demoのcommit 463e255のpackage・lockfile・実装で確認。
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/works/recruitment-insight-202610.webp",
    imageAlt:
      "要対応・優先アクション・採用状況を確認するRecruitment Insightのデモダッシュボード。サンプルデータを表示している。",
    href: "https://recruitment-insight-demo.vercel.app/",
    hrefLabel: "Live Demo",
    caseStudyHref: "#case-recruitment-insight",
    caseStudyLabel: "取り組みの詳細を見る",
    relatedConsultation:
      "候補者・求人・選考情報の整理や、採用管理画面の試作に関する参考事例です。",
  },
  {
    slug: "matchpilot",
    filters: ["prototype", "sales-hr"],
    caseNo: "03",
    title: "MatchPilot CRM",
    category: "営業業務／CRM",
    statusLabel: "Prototype / In Development",
    statusLabelJa: "MVP開発完了・一般提供前",
    statusKind: "development",
    summary:
      "今日、誰に、なぜ連絡するのかを理由つきで示す、SES営業向けのCRMです。試作版（V1）で管理項目を確かめ、V2では営業の判断を支える形に作り直しました。検証は架空データで行い、提供・販売はしていません。導入実績と営業への効果は未検証です。",
    highlights: [
      "今日の営業対象を、優先度順に理由つきで表示",
      "活動の記録と、次の行動の登録を1つの画面で",
      "ログインと4つの役割、組織ごとのデータ分離",
    ],
    // V2のpackage.jsonで確認。
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    image: "/images/works/matchpilot-crm-v2-today-202612.webp",
    imageAlt: "架空のデータを表示したMatchPilot CRM（V2）の「今日の営業」画面。期限超過・今日が期限・高優先の件数の下に、今日の営業対象3社が優先度順に並び、誰に、なぜ、次の一手が1行ずつ示されている。",
    imageNote: "画像はV2の画面（開発用のプレビュー）です。データは架空のものです。",
    screens: [
      {
        src: "/images/works/matchpilot-crm-v2-follow-202612.webp",
        alt: "架空のデータを表示したMatchPilot CRM（V2）の「要フォロー」画面。4社の優先度、要フォローの理由、関係値、接点、次の一手が一覧で並んでいる。",
      },
    ],
    caseStudyHref: "#case-matchpilot",
    caseStudyLabel: "取り組みの詳細を見る",
    relatedConsultation: "営業接点や次回アクションの管理方法を整理する際の参考事例です。",
  },
  {
    // 掲載文言は指示書 #26 の指定どおり。数値は載せない。
    // Python の実装と、起動しなかった日の補完処理はローカルリポジトリ（AI Automation Lab）で確認。
    slug: "ai-automation-lab",
    filters: ["live", "ai"],
    caseNo: "04",
    title: "AI Automation Lab｜日次集計の自動化",
    category: "自動化／運用",
    statusLabel: "運用中",
    statusLabelJa: "運用中",
    statusKind: "live",
    summary:
      "AIツールの利用量と、GitHubのコミット・PRの集計を毎朝自動で実行し、前日の数字を『朝ブリーフ』にまとめて、朝の業務ダッシュボードへ自動で届ける仕組み。週次サマリーの自動生成まで含め、追加費用をかけずに既存の契約とPCのタスクスケジューラだけで運用しています。いまは指示を出さなくても、毎日自動で回り続けています。",
    highlights: [
      "07:30 AI利用量の日次集計",
      "07:45 GitHubのコミット・PR集計と、朝ブリーフの自動生成",
      "朝ブリーフをGitHubへ自動公開",
      "08:00 朝の業務ダッシュボードへ自動反映",
      "金曜18:30 週次サマリーの自動生成",
      "PCを起動しなかった日の分も、次回起動時に自動で補完",
    ],
    stack: ["Python", "Windows タスクスケジューラ", "GitHub"],
    href: "https://github.com/satochan-ai/ai-automation-lab-brief",
    relatedConsultation:
      "毎日の集計や定型レポートの作成を自動化したい場合の、設計と運用の参考事例です。",
    aiUsage:
      "設計・指示・検収をAIエージェントと分担して進め、小さく作って実際の運用で確かめながら育てています。",
    image: null,
    imageAlt: null,
  },
  {
    slug: "ai-mini-seminar",
    filters: ["speaking"],
    title: "AI活用ミニ講座",
    category: "AI活用支援／研修",
    statusLabel: "Speaking",
    statusLabelJa: "講師・登壇",
    statusKind: "speaking",
    summary:
      "2026年8月18日に、生成AI初心者向けの約30分のミニ講座を実施。翌日から業務で試せる入門内容に絞って構成しました。続いて10月20日には、ChatGPTによる初回商談準備の実演を含む実践編を実施しました。",
    highlights: [],
    stack: ["生成AI活用", "業務適用の設計", "登壇・教育"],
    // 10月20日の講座の企画記録と、AIツールで生成したスライドの制作記録で確認。
    aiUsage:
      "講座の構成やスライド作成にAIを活用し、初心者にも理解しやすい説明の順序や表現を自分で確認して仕上げました。",
    image: "/images/works/ai-mini-seminar.png",
    imageAlt: "AI活用ミニ講座「明日から仕事で使える 生成AI活用入門」のスライド表紙。2026.08.18 実施。",
  },
  {
    slug: "obsidian-ai-knowledge",
    filters: ["ai"],
    title: "Obsidian × AI ナレッジ活用",
    category: "ナレッジ管理／AI活用",
    statusLabel: "Personal Knowledge System",
    statusLabelJa: "個人利用",
    statusKind: "personal",
    summary:
      "2019年からの営業・打ち合わせ記録をObsidianへ集約し、AIで横断分析できる形にした個人運用の仕組み。記録の原文は非公開です。",
    highlights: [
      "過去記録の検索・比較・傾向分析",
      "AIからは読み取り専用で分析する運用",
    ],
    stack: ["Obsidian", "生成AI", "ナレッジ設計"],
    image: null,
    imageAlt: null,
    caseStudyHref: "#case-obsidian-ai",
  },
  {
    slug: "receipt-generator",
    filters: ["live"],
    title: "領収証生成ツール",
    category: "業務ツール／自動化",
    statusLabel: "Live",
    statusLabelJa: "運用中",
    statusKind: "live",
    summary:
      "交流会の領収証発行業務を、必要な範囲で小さく形にして実装・公開したWebツール。",
    highlights: ["入力内容からPDFの領収証を生成"],
    // リポジトリの要件定義・基本設計の文書と、src/lib の単体テストで確認。
    aiUsage:
      "要件定義と基本設計を文書化し、AIを活用して入力画面とPDF生成機能を実装しました。金額計算・採番・PDFレイアウトを対象とした単体テストも用意しています。",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React PDF",
      "GitHub",
      "Vercel",
    ],
    cardStack: ["Next.js", "TypeScript", "React PDF"],
    href: "https://receipt-generator-six-tau.vercel.app/",
    image: "/images/works/receipt-generator.png",
    imageAlt:
      "領収証生成ツールの入力画面。左側にイベント情報と発行会社情報の入力欄、右側に領収証のプレビューが表示されている。",
  },
  {
    slug: "ai-development-hub",
    filters: ["ai"],
    title: "AI Development Hub",
    category: "開発支援／AI活用",
    statusLabel: "Personal / Local Tool",
    statusLabelJa: "個人利用",
    statusKind: "personal",
    summary:
      "Claude CodeとCodexを併用する個人開発で、複数プロジェクトの作業状況を一元的に確認するために制作したローカルツール。Gitの変更状況やAIの活動記録を確認し、次に対応する作業の判断に活用しています。一般公開のサービスではありません。",
    // 実装済み・運用中の機能のみ。リポジトリのREADME（画面構成・運用状態）で確認。
    // 未稼働の通知機能、担当AIの選定、Antigravityの活動管理は載せない。
    highlights: [
      "複数プロジェクトのGit変更状況・最終活動日時の確認",
      "Claude Code HooksとCodexのローカル履歴による活動記録",
      "異常終了・Git取得エラー・未取り込みコミットの確認候補表示",
      "作業の区切りを手動で記録する引き継ぎ台帳",
    ],
    // ローカルリポジトリのpackage.json・requirements.txt・READMEで確認。
    stack: ["Next.js", "FastAPI", "SQLite", "Claude Code Hooks"],
    image: "/images/works/ai-development-hub.png",
    imageAlt:
      "AI Development Hubのダッシュボード画面。管理中のプロジェクト数と未コミットの変更がある件数、未取り込みコミットの確認候補、プロジェクトごとに最終作業日時・最新の作業内容・最新のコミット・現在のGitの状態を示すカードが並んでいる。一部の情報は黒塗りで隠している。",
    miniCase: {
      problem:
        "複数のプロジェクトをAIエージェントと並行して進めると、どこで作業が止まっているか、未コミットの変更が残っているかを一つずつ確認する必要がある。",
      approach:
        "手入力の管理表を増やさず、Git・Claude Code Hooks・Codexのローカル履歴という既存の記録を活用する設計にした。",
      // 依頼の分解・レビュー・承認は架空データの試作段階。管理工数は記録機能のみで計測結果はない。
      changedState:
        "個人開発における複数プロジェクトの状況確認に利用しています。依頼の分解・成果物のレビュー・人による承認についても、架空データを使った試作で検証を進めています。管理工数の記録機能も用意していますが、作業時間への改善効果は未計測です。",
    },
    relatedConsultation:
      "複数ツールに分散した作業状況の整理や、個人・小規模チーム向け管理画面の試作に関する参考事例です。",
    // コミット記録とagent・executionの自動テストで確認。担当したAIツール名は特定しない。
    aiUsage:
      "AIコーディングツールを活用して実装し、管理対象や読み取り専用とする範囲、品質管理の基準は自分で設計しています。自動テストを用意し、試作中の機能は架空データを使って検証しています。",
  },
  {
    slug: "verdy-match-lab",
    filters: ["live", "tool"],
    title: "Verdy Match Lab",
    category: "個人制作／スポーツデータ",
    statusLabel: "Personal / Live（β）",
    statusLabelJa: "個人運用中（β）",
    statusKind: "personal",
    summary:
      "東京ヴェルディのTOPチーム・U-21と、日テレ・東京ヴェルディベレーザの試合情報をまとめた非公式ファンサイト。クラブ・リーグとは関係のない個人開発です。",
    highlights: [
      "試合日程・結果・順位の表示",
      "試合前プレビューと試合後レビュー",
    ],
    // ローカルリポジトリのpackage.jsonと公開URLで確認。
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/works/verdy-match-lab-202610.png",
    imageAlt:
      "Verdy Match LabのTOP TEAMページ。次戦の日付・大会・対戦カード・キックオフ時刻と、前節の結果が表示されている。",
    href: "https://verdy-match-lab.vercel.app/",
    miniCase: {
      problem:
        "3カテゴリーの日程・結果・順位と、試合ごとの見どころや振り返りを、まとめて追える場所がほしかった。",
      approach:
        "公式発表を確認しながら手動でデータを登録し、検証してから公開する運用にした。自動取得は行っていない。",
      changedState:
        "PC・スマートフォンで閲覧できるサイトとしてVercelで公開し、試合ごとに更新しながら運用している。",
    },
    // リポジトリの試合更新Runbook・構造化Promptで確認。公式情報の自動取得ではない。
    aiUsage:
      "公式発表の本文を自分で貼り付け、Claude Code・Codexで試合データの形に整理。日付・HOME/AWAY・スコア・選手名は公式情報と照合し、テスト・型チェック・ビルドを通してから更新しています。",
  },
  {
    slug: "sample-hoshimado",
    filters: ["prototype"],
    title: "珈琲と焼き菓子 ほしまど",
    category: "架空店舗の制作見本",
    statusLabel: "制作見本",
    statusLabelJa: "制作見本",
    statusKind: "development",
    summary:
      "架空の純喫茶を題材にした店舗サイトの制作見本です。「朝8時、窓辺の席で焼きたてを。」という場面から入り、営業時間・席数・メニューと価格を早い段階で示して、初めての方が来店を想像できる構成にしています。メニューと時間帯のタブ切替、動きを止めるボタン、送信されない予約フォームまで含めています。",
    highlights: [],
    stack: [],
    image: "/images/works/sample-hoshimado-202612.webp",
    imageAlt: "珈琲と焼き菓子 ほしまどのトップ画面。架空の店舗の制作見本。",
    href:
      "https://muse.ai/s/jia-bei-toshao-kiguo-zi-90854fca-axd6zxhxk2r2ao/txsPArCo5GHNrL1mA56LX1ZXH8AThuUYm8aNt6dfQQo",
  },
  {
    slug: "sample-tomoshibi",
    filters: ["prototype"],
    title: "炉端 灯火",
    category: "架空店舗の制作見本",
    statusLabel: "制作見本",
    statusLabelJa: "制作見本",
    statusKind: "development",
    summary:
      "架空の居酒屋を題材にした店舗サイトの制作見本です。本日の入荷、お品書きのタブ切替、今宵の一皿、こだわり、営業案内、予約フォームまで、来店前の不安を減らす順序で構成しています。店名・住所・料金はすべて見本です。",
    highlights: [],
    stack: [],
    image: "/images/works/sample-tomoshibi-202612.webp",
    imageAlt: "炉端 灯火のトップ画面。架空の店舗の制作見本。",
  },
  {
    slug: "sample-northlight-digital",
    filters: ["prototype"],
    title: "株式会社ノースライト・デジタル",
    category: "架空IT会社のサービスページ／制作見本",
    statusLabel: "制作見本",
    statusLabelJa: "制作見本",
    statusKind: "development",
    summary:
      "架空のIT会社を題材にしたサービスページの制作見本です。AIコンサルティング、SES、受託開発、SaaSの4事業をタブで切り替え、対象・提供内容・進め方・料金目安まで1ページで比較できる構成にしています。実績数字・料金・導入事例はすべて架空の例であることを明記しています。",
    highlights: [],
    stack: [],
    image: "/images/works/sample-northlight-digital-202612.webp",
    imageAlt: "株式会社ノースライト・デジタルのトップ画面。架空の会社の制作見本。",
    href:
      "https://muse.ai/s/jia-kong-ithui-she-sabisupezi-xmz6zxs1xypuxnxm/dNZzNX25PxsnKCpAc-8itR8HSD5pC7vGQim4vJqOK08",
  },
];

export type PublicTool = {
  slug: string;
  /** /works の絞り込みで該当する分類。複数指定できる。 */
  filters: WorkFilterValue[];
  title: string;
  /** 何の業務で使えるか。技術より先に見せる。 */
  usedFor: string;
  /** 公開版で動作を確認できた機能だけを書く。効果・導入実績は書かない。 */
  description: string;
  /** 公開状態。Live / Demo / Prototype とは別の区分として扱う。 */
  statusLabel: string;
  /** 利用者検証の記録がないものは、その旨を補足する。 */
  statusNote?: string;
  href: string;
};

/**
 * Selected Works の従属コンテンツ。実際に公開している小規模な診断・チェックツール。
 * 公開URLと動作を確認できたものだけ載せる。試算・判定の結果を削減実績や効果として表現しない。
 */
export const publicTools: PublicTool[] = [
  {
    slug: "ses-check-lite",
    filters: ["sales-hr", "tool"],
    title: "SES案件・人材チェックLite",
    usedFor: "SES営業 / 提案前の案件・人材確認",
    description:
      "案件1件と人材1名の条件を、確認済み・未確認を分けて入力し、「提案検討可」「確認・調整が必要」「現条件では見送り」の判定と、確認先ごとの確認事項を表示します。最終的な提案判断は営業担当者が行います。",
    statusLabel: "公開ツール",
    statusNote: "利用者検証前",
    href: "https://ses-check-lite.pages.dev/",
  },
  {
    slug: "sales-hearing-check",
    filters: ["sales-hr", "tool"],
    title: "SES案件ヒアリングチェック",
    usedFor: "SES営業 / 案件ヒアリング後の確認",
    description:
      "15項目の確認状況と次に予定する行動をもとに、優先して確認すべき事項、進行上の懸念、次に聞く質問例を整理します。担当者の採点や受注確度の予測は行いません。",
    statusLabel: "公開ツール",
    statusNote: "利用者検証前",
    href: "https://sales-hearing-check.pages.dev/",
  },
  {
    slug: "ai-before-after-diagnosis",
    filters: ["ai", "tool"],
    title: "AI活用 Before / After 診断",
    usedFor: "業務改善 / AI活用効果の試算",
    description:
      "1つの業務について、AI活用前後の作業時間・回数・人数を入力し、時間差と時間価値換算を試算します。金額は入力条件に基づく換算値で、実際の削減額を示すものではありません。",
    statusLabel: "公開ツール",
    statusNote: "利用者検証前",
    href: "https://ai-before-after-diagnosis.pages.dev/",
  },
  {
    slug: "job-posting-checker",
    filters: ["sales-hr", "tool"],
    title: "求人票改善チェッカー",
    usedFor: "採用 / 求人票の公開前確認",
    description:
      "求人原稿を見ながら質問に回答し、記載不足、社内確認が必要な事項、公開前に確認する事項を整理します。原稿の自動解析や法的適合性の判定は行いません。",
    statusLabel: "公開ツール",
    statusNote: "利用者検証前",
    href: "https://job-posting-checker.pages.dev/",
  },
];
