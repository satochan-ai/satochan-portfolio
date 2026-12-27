import { crmProduct, crmStageLabel } from "@/content/products";

/** CRMへの関連リンクの表示名。名称と状態は products.ts を正本にする。 */
const crmLinkLabel = `${crmProduct.name}（${crmStageLabel}）`;

export type ConsultationProblem = {
  no: string;
  text: string;
};

export const consultationProblems: ConsultationProblem[] = [
  {
    no: "01",
    text: "AIを業務に使いたいが、どこから始めればよいか分からない。",
  },
  {
    no: "02",
    text: "営業情報や次のアクションが、担当者の記憶に依存している。",
  },
  {
    no: "03",
    text: "採用フローや評価基準が、担当者ごとにばらついている。",
  },
  {
    no: "04",
    text: "手作業では限界だが、大規模開発までは必要ない。",
  },
];

export type RelatedWork = {
  name: string;
  /** このServiceの根拠として何を示しているか。Works本文の転記はしない。確定した文案がない場合は省略する。 */
  reason?: string;
  /** 未指定時は /#works。/works へ移した作品やSelected Works以外のSectionを指す場合に指定する。 */
  href?: string;
};

export type ServiceAreaLink = {
  label: string;
  href: string;
};

/** トップページ「対応できること」に表示する内容。/services の本文とは別に、短く具体的に書く。 */
export type ServiceArea = {
  title: string;
  /** よくある相談の例（現在の状態）。 */
  example: string;
  /** 依頼した場合に行うこと。提供実績や成果は書かない。 */
  support: string;
  relatedLabel: string;
  links: ServiceAreaLink[];
};

export type Service = {
  no: string;
  title: string;
  /** Before にあたる状態。after と対になる。 */
  problem: string;
  support: string;
  /** 整理後に目指す状態。成果保証ではなく、未実測の数値も含めない。 */
  after: string;
  /** AIと人の役割分担など、設計上の前提を明示したい場合のみ設定する。 */
  principle?: string;
  /** 対応例。空配列の場合は表示しない。 */
  examples: string[];
  /** 依頼した場合の成果物の例。納品実績ではなく、対応範囲は相談内容により決める。 */
  deliverables: string[];
  relatedWorks: RelatedWork[];
  home: ServiceArea;
};

/**
 * サービスの定義。no は /services のアンカー（#service-XX）と Insights の関連リンクに使うため、振り直さない。
 * 表示順は配列の順ではなく、下の featuredServiceNos / otherServiceNos で決める。
 */
export const services: Service[] = [
  {
    no: "01",
    title: "SES営業の仕組み化",
    problem: "営業情報や次のアクションが、担当者の記憶に依存している。",
    support:
      "営業フロー、KPI、商談・案件・BP情報、フォロー運用を整理し、状況と次の行動が見える形を設計します。",
    after: "状況と次のアクションを、チームで同じ基準で追える。",
    examples: ["営業フロー整理", "KPI設計", "BP営業", "商談 / 案件管理", "フォロー運用"],
    deliverables: ["営業管理表の項目案", "顧客フォローの担当・頻度のルール案"],
    relatedWorks: [
      {
        name: crmProduct.name,
        reason: "企業・担当者との接点と次アクションを管理する設計。",
      },
    ],
    home: {
      title: "SES営業の仕組みづくり",
      example: "案件や要員の情報が担当者ごとにバラバラで、次に誰へ連絡するのか分からない",
      support:
        "営業フロー・KPI・商談や案件・BP企業の情報と、フォローのルールを整理し、営業管理表の項目案などにまとめます。若手営業向けの業務教育のご相談にも対応します。",
      relatedLabel: "関連作品",
      links: [{ label: crmLinkLabel, href: "/works#work-matchpilot" }],
    },
  },
  {
    no: "02",
    title: "採用業務改善",
    problem: "選考状況や評価理由が分散し、採用活動の停滞要因が分からない。",
    support:
      "募集から面談、選考、フォローまでを棚卸しし、管理項目や判断基準を標準化します。必要に応じてAI活用も組み込みます。",
    after: "採用フローと判断基準が整理され、停滞している箇所が見える。",
    principle:
      "AIは情報整理や比較を支援し、候補者との対話や最終判断は人が行う前提で設計します。",
    examples: ["採用フロー整理", "面談 / 選考情報整理", "判断基準の標準化", "採用状況の可視化"],
    deliverables: ["選考管理表の項目案", "採用状況を確認する画面・表の試作"],
    relatedWorks: [
      {
        name: "Recruitment Insight",
        reason:
          "候補者・求人・企業・選考情報を横断し、採用ファネルや離脱理由を可視化した公開デモ。",
        href: "/works#work-recruitment-insight",
      },
    ],
    home: {
      title: "採用業務の整理・改善",
      example: "応募者が今どこまで進んでいるのか、毎回メールや管理表を探している",
      support:
        "募集から面談・選考までの流れと管理項目を見直し、選考管理表の項目案や、採用状況を一覧で見る表・画面の試作を用意します。AIは情報の整理に使い、合否の判断は人が行う前提で設計します。",
      relatedLabel: "関連作品",
      links: [{ label: "Recruitment Insight（デモ）", href: "/works#work-recruitment-insight" }],
    },
  },
  {
    no: "03",
    title: "AI活用・業務改善",
    problem: "AIを業務に使いたいが、どこから始めればよいか分からない。",
    support:
      "業務フローを整理し、AIに任せる工程と人が判断する工程を切り分けます。繰り返し業務は、小さく試せる運用へ落とし込みます。",
    after: "AIに任せる工程と人が判断する工程が、業務フローの中で切り分けられている。",
    examples: ["業務棚卸し", "AI活用候補の整理", "判断工程の切り分け", "繰り返し業務の標準化"],
    deliverables: ["現状の業務フロー図", "AIを使う作業の手順メモ"],
    relatedWorks: [
      {
        name: "Obsidian × AI ナレッジ活用",
        reason: "記録をAIで分析できる形に整理した仕組み。",
        href: "/works#work-obsidian-ai-knowledge",
      },
      {
        name: "AI活用／Claude Code スキル",
        reason: "業務手順と判断基準をAI向けに整理した取り組み。",
        href: "/services#ai-workflow",
      },
    ],
    home: {
      title: "生成AIの業務活用",
      example: "ChatGPTを使い始めたけれど、仕事のどこに使えばいいのか分からない",
      support:
        "繰り返している作業を洗い出し、AIに任せる部分と人が確認する部分を分けて、作業の手順メモにまとめます。既存のツールや運用の見直しで足りる場合は、新しいツールは作りません。社内向けの生成AI活用講座・勉強会のご相談も受けています。",
      relatedLabel: "関連",
      links: [
        { label: "AI Workflow", href: "/services#ai-workflow" },
        { label: "登壇実績", href: "/profile#speaking" },
      ],
    },
  },
  {
    no: "04",
    title: "改善に必要なWeb・業務ツール試作",
    problem: "表計算や手作業だけでは限界だが、大規模な開発を始める段階ではない。",
    support:
      "課題と必要機能を整理し、フォーム、ダッシュボード（状況を一覧できる画面）、管理ツールなどを試作品 / MVP（必要最低限の機能で試す仕組み）として小さく形にします。たとえば、申込フォームと管理表の連携、営業・採用情報の整理、簡易ダッシュボード、繰り返し作業の効率化などをご相談いただけます。",
    after: "必要な機能だけを小さく試し、本格的に作るべきか判断できる。",
    examples: ["申込 / 入力フォーム", "ダッシュボード", "管理画面", "小規模業務ツール", "試作品／MVP"],
    deliverables: ["申込フォーム", "管理表との連携", "簡易ダッシュボード"],
    relatedWorks: [
      {
        name: "SES営業交流会 申込サイト",
        reason: "申込から当日運用までを実運用している事例。",
      },
      {
        name: "領収証生成ツール",
        reason: "手作業の発行業務を小さく形にした事例。",
        href: "/works#work-receipt-generator",
      },
    ],
    home: {
      title: "Webサイト・小規模業務ツールの制作",
      example: "毎月同じ集計や転記をExcelで手作業している。もう少し楽にできないだろうか",
      support:
        "申込フォームと管理表の連携、簡易ダッシュボードなど、必要な機能に絞って試作します。実際に使ってから、本格的に作るかどうかを判断できます。",
      relatedLabel: "関連作品",
      links: [
        { label: "SES営業交流会 申込サイト（運用中）", href: "/works#work-ses-meetup-site" },
        { label: "領収証生成ツール", href: "/works#work-receipt-generator" },
      ],
    },
  },
  // 05・06 は 2026-12-07 の両軸化で新設（文案は承認済みの改訂指示 r2 のまま）。
  {
    no: "05",
    title: "生成AI講座・研修",
    problem:
      "生成AIを使い始めたいが、何から手を付ければよいか分からない。社内や団体の中で、安全な使い方の共通理解ができていない。研修を受けても、自分の業務への当てはめ方が分からない。",
    support:
      "対象者のレベルと課題に合わせた講座・研修を実施します。入門編（基本的な使い方と、安全に使うための注意点）から、実践編（参加者自身の業務への当てはめ）まで、事前に課題を伺って内容を組み立てます。",
    after:
      "参加者が自分の業務でAIを使う最初の一歩を持ち帰れます。安全な利用の注意点を、参加者同士で共有できます。",
    examples: [],
    deliverables: ["講座・研修の実施", "講座資料"],
    // 実施済みの講座（works.ts の ai-mini-seminar）。reason は確定文案がないため設定しない。
    relatedWorks: [
      {
        name: "AI活用ミニ講座",
        href: "/works#work-ai-mini-seminar",
      },
    ],
    // トップの「対応できること」は、タイトルと problem の最初の一文をそのまま使う。
    home: {
      title: "生成AI講座・研修",
      example: "生成AIを使い始めたいが、何から手を付ければよいか分からない。",
      support:
        "対象者のレベルと課題に合わせた講座・研修を実施します。入門編（基本的な使い方と、安全に使うための注意点）から、実践編（参加者自身の業務への当てはめ）まで、事前に課題を伺って内容を組み立てます。",
      relatedLabel: "関連",
      links: [{ label: "AI活用ミニ講座", href: "/works#work-ai-mini-seminar" }],
    },
  },
  {
    no: "06",
    title: "HP制作・リニューアル",
    problem:
      "会社のホームページがない、または情報が古いままになっている。自社で更新できず、直したいときに直せない。問い合わせや申し込みにつながる形になっていない。",
    support:
      "ヒアリングをもとに、小規模なホームページの制作・リニューアルを行います。申込フォームや、公開後の更新のしやすさを含めた構成も相談できます。",
    after: "公開して終わりではなく、軽微な修正や運用の相談に対応します。",
    examples: [],
    deliverables: ["ホームページの制作・公開"],
    // 申込フォームを含むWebサイトを実運用している事例。reason はサービス04で使っている既存の文言を流用する。
    relatedWorks: [
      {
        name: "SES営業交流会 申込サイト",
        reason: "申込から当日運用までを実運用している事例。",
        href: "/works#work-ses-meetup-site",
      },
    ],
    home: {
      title: "HP制作・リニューアル",
      example: "会社のホームページがない、または情報が古いままになっている。",
      support:
        "ヒアリングをもとに、小規模なホームページの制作・リニューアルを行います。申込フォームや、公開後の更新のしやすさを含めた構成も相談できます。",
      relatedLabel: "関連作品",
      links: [{ label: "SES営業交流会 申込サイト（運用中）", href: "/works#work-ses-meetup-site" }],
    },
  },
];

/** 主力・提供サービスの表示順（トップの「対応できること」と /services の「相談できること」で共通）。 */
export const featuredServiceNos = ["03", "05", "06", "04"] as const;

/** /services の「その他のご相談」に置くサービス（トップには出さない）。 */
export const otherServiceNos = ["01", "02"] as const;

function pickServices(nos: readonly string[]): Service[] {
  return nos.map((no) => {
    const service = services.find((s) => s.no === no);
    if (!service) throw new Error(`service ${no} is not defined`);
    return service;
  });
}

/** 画面に出す番号。no（アンカー用）ではなく、表示順（0始まりの index）から作る。 */
export function formatServiceNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export const featuredServices = pickServices(featuredServiceNos);
export const otherServices = pickServices(otherServiceNos);

/** /services の「その他のご相談」節のアンカー ID（トップからの導線に使う）。 */
export const otherConsultationAnchorId = "service-other";

/** 「その他のご相談」の導入文（承認済みの文案）。 */
export const otherConsultation = {
  heading: "SES営業・採用に関するご相談",
  paragraphs: [
    "SES営業16年、採用業務約10年の経験をもとに、営業体制づくり、若手営業の教育、採用業務の見直し、業務の標準化などについてもご相談いただけます。",
    "現場の状況や課題を伺い、これまでの経験を踏まえて、どのようなお手伝いができるか一緒に整理します。",
  ],
  note: "※対応内容や支援範囲は、ご相談のうえ個別に判断します。現職の業務と利益相反や守秘義務に関わるご相談は、お受けできない場合があります。",
} as const;

export type UseCaseCategory = {
  no: string;
  title: string;
  cases: string[];
  /** Homeの代表Use Caseとして cases のどのindexを見せるか（未指定ならHomeには出さない）。 */
  homeCaseIndex?: number;
};

export const useCaseCategories: UseCaseCategory[] = [
  {
    no: "01",
    title: "営業・SES",
    cases: [
      "商談前の企業情報を整理する",
      "案件・人材情報を比較しやすくする",
      "BP企業との接点と次のアクションを管理する",
    ],
    homeCaseIndex: 2,
  },
  {
    no: "02",
    title: "採用・人事",
    cases: [
      "求人情報と候補者情報を整理する",
      "面談記録と選考・NG理由を整理する",
      "採用フローの進捗を見えるようにする",
    ],
    homeCaseIndex: 1,
  },
  {
    no: "03",
    title: "AI・ナレッジ活用",
    cases: [
      "過去の営業・商談記録を再利用する",
      "業務手順や判断基準を、AIが再現できるスキルの形に整理する",
      "提案書やメールの下書きを支援する",
    ],
    homeCaseIndex: 1,
  },
  {
    no: "04",
    title: "業務運用・小規模ツール",
    cases: [
      "申込受付や日程調整を管理する",
      "同じ入力・確認・転記を減らす",
      "PDF・帳票やダッシュボードを小さく試す",
    ],
    homeCaseIndex: 0,
  },
];

export const supportProcess = [
  "課題を伺う",
  "業務を整理する",
  "小さく試す",
  "必要なら実装する",
  "確認・改善する",
];

export const serviceFaq = [
  {
    question: "相談だけでも大丈夫ですか？",
    answer: "はい。初回30分のご相談は無料です。困っていることと、対応できそうな範囲を確認します。調査・資料作成・ツール制作などの実作業は、別途お見積もりをご提示し、合意いただいてから始めます。なお、無料のご相談は相談内容の確認までで、詳細な分析や成果物の作成は含みません。",
  },
  {
    question: "小規模な会社や個人事業主でも依頼できますか？",
    answer: "はい。大きなシステムを入れる話ではなく、今の業務の手間を少しずつ減らす改善が中心です。個人事業主の方からのご相談もお受けしています。",
  },
  {
    question: "AIに詳しくなくても大丈夫ですか？",
    answer: "大丈夫です。専門用語からではなく、今の仕事の流れをうかがうところから始めます。AIに任せる部分と、人が確認する部分を分けて整理するので、使い始めたばかりの方でも進められます。",
  },
  {
    question: "どのくらいの費用がかかりますか？",
    answer: "内容によって変わるため、一律の金額は設けていません。初回のご相談で内容を確認し、実作業が必要な場合は、始める前にお見積もりをご提示します。お見積もりなしに費用が発生することはありません。",
  },
  {
    question: "制作後の修正や運用も相談できますか？",
    answer: "作ったものを実際に使っていただく前提で、使い方のご相談や軽微な修正には対応します。継続的な運用・保守や大きな改修は、内容に応じて別途ご相談ください。",
  },
];

/* =========================================================
   /services ページ再編用データ（3領域・6サービス）
   TOP・Insights 側の参照を壊さないため、既存 export はそのまま維持する。
   ========================================================= */

export type ServicePageItem = {
  /** メインのアンカーID（既存アンカー #service-01〜06 を維持） */
  anchorId: string;
  /** 統合により同一カードへ誘導する追加の既存アンカーID */
  legacyAnchorIds?: string[];
  title: string;
  problem: string;
  description: string;
  highlights: string[];
  /** 関連する経験・実績（制約も隠さず記載する） */
  experience: string;
  relatedLinks: { label: string; href: string }[];
};

export type ServiceAreaGroup = {
  id: string;
  /** 既存アンカーを維持するための補助ID（例: service-other） */
  legacyAnchorId?: string;
  enTitle: string;
  jaTitle: string;
  lead: string;
  services: ServicePageItem[];
};

export const serviceAreaGroups: ServiceAreaGroup[] = [
  {
    id: "business-support",
    legacyAnchorId: otherConsultationAnchorId,
    enTitle: "Business Support",
    jaTitle: "営業・採用・事業支援",
    lead: "営業組織をつくりたい、事業を成長させたい方へ。",
    services: [
      {
        anchorId: "service-01",
        legacyAnchorIds: ["service-02"],
        title: "SES営業・採用コンサルティング／実行支援",
        problem: "営業責任者がいない、採用がうまくいかない。",
        description:
          "外部営業責任者・SES事業顧問として関わります。助言だけでなく、顧客開拓、営業戦略の立案、営業会議の運営、メンバー育成、採用計画の実行まで、課題に応じて支援します。",
        highlights: [
          "顧客開拓、営業活動の可視化と改善、営業プロセスの標準化",
          "採用戦略、選考基準、面接設計、採用担当者の育成",
        ],
        experience: "SES営業16年、採用約10年、営業組織の立ち上げ・再建の実務経験。",
        relatedLinks: [
          { label: "営業・採用の実績", href: "/profile#business-impact" },
          { label: crmLinkLabel, href: "/works#work-matchpilot" },
          { label: "Recruitment Insight（デモ）", href: "/works#work-recruitment-insight" },
        ],
      },
      {
        anchorId: "service-business-launch",
        title: "SES事業立ち上げ・伴走支援",
        problem: "SES事業を始めたいが、営業基盤がない。",
        description:
          "事業設計から営業体制の構築、立ち上げ後の伴走まで支援します。現場の状況に合わせて、動き出せる体制と継続できる仕組みを一緒に整えます。",
        highlights: [
          "事業計画、営業体制の設計と立ち上げ支援",
          "数字の見える化と意思決定支援、立ち上げ後の伴走",
        ],
        experience: "営業基盤0→1の立ち上げ、SES営業16年・採用約10年の実務経験。",
        relatedLinks: [
          { label: "営業立ち上げの実績", href: "/profile#business-impact" },
          { label: crmLinkLabel, href: "/works#work-matchpilot" },
        ],
      },
    ],
  },
  {
    id: "ai-digital-solutions",
    enTitle: "AI & Digital Solutions",
    jaTitle: "AI活用・業務改善・制作支援",
    lead: "業務を効率化したい、仕組みをつくりたい方へ。",
    services: [
      {
        anchorId: "service-03",
        legacyAnchorIds: ["service-04"],
        title: "AI導入・業務改善コンサルティング",
        problem: "AIを導入したいが、何から始めればよいか分からない。",
        description:
          "AI導入自体を目的とせず、既存ツールの活用、業務フローの見直し、標準化、自動化の中から適切な方法を提案します。AIに任せる工程と人が判断する工程を切り分け、提案だけでなく小規模ツールの試作・開発・運用への落とし込みまで対応します。",
        highlights: [
          "業務棚卸し、AI活用候補の整理、繰り返し業務の標準化",
          "申込フォームと管理表の連携、簡易ダッシュボードなどの試作",
        ],
        experience:
          "SES営業交流会 申込サイトの実運用（9回・延べ306名、2026年12月時点）や業務ツールの試作・運用。なお、企業環境への導入経験は限定的で、費用対効果の定量測定は十分に行えていない点も前提として共有のうえ進めます。",
        relatedLinks: [
          { label: "SES営業交流会 申込サイト", href: "/works#work-ses-meetup-site" },
          { label: "AI Automation Lab", href: "/works#work-ai-automation-lab" },
          { label: "領収証生成ツール", href: "/works#work-receipt-generator" },
          { label: "Obsidian × AI ナレッジ活用", href: "/works#work-obsidian-ai-knowledge" },
        ],
      },
      {
        anchorId: "service-06",
        title: "Webサイト・LP制作",
        problem: "自社サービスやイベントの魅力を伝えられない。",
        description:
          "ヒアリングをもとに、小規模なホームページ・LPの制作と改善を行います。申込フォームの連携や、公開後の更新のしやすさも含めて相談できます。",
        highlights: [
          "構成設計から小規模ホームページ・LPの制作・改善",
          "申込フォーム連携、公開後の更新しやすさの設計",
        ],
        experience:
          "制作見本3件（受注実績ではありません）、SES営業交流会 申込サイトの実運用。",
        relatedLinks: [
          { label: "SES営業交流会 申込サイト", href: "/works#work-ses-meetup-site" },
          { label: "制作見本を見る", href: "/works#work-sample-hoshimado" },
        ],
      },
    ],
  },
  {
    id: "education-training",
    enTitle: "Education & Training",
    jaTitle: "教育・研修・人材育成",
    lead: "営業担当者やAI活用人材を育てたい方へ。",
    services: [
      {
        anchorId: "service-sales-training",
        title: "SES営業研修・人材育成",
        problem: "営業担当者が育たない、営業活動が属人化している。",
        description:
          "若手教育と営業プロセスの標準化を通じて、自走できる営業体制づくりを支援します。商談準備やフォロー運用の型づくりまで、現場の実務に即して整理します。",
        highlights: [
          "若手営業の育成、商談・フォロー運用の標準化",
          "属人化を防ぐ営業活動の可視化と改善",
        ],
        experience:
          "若手教育・営業マネジメントの実務経験。\n2025年1月、社外のSES営業1年目の方を対象に、基礎編・応用編の資料を作成し、少人数でSES営業教育を実施しました。",
        relatedLinks: [
          { label: "営業・育成の経歴", href: "/profile#business-impact" },
          { label: crmLinkLabel, href: "/works#work-matchpilot" },
        ],
      },
      {
        anchorId: "service-05",
        title: "生成AI講座・企業向けAI研修",
        problem: "社員がAIを使いこなせず、業務改善につながらない。",
        description:
          "営業・管理職・経営者向けに、安全な使い方と現場業務への当てはめを実演中心で伝えます。対象者のレベルと課題に合わせて事前に内容を組み立てます。",
        highlights: [
          "安全な利用ルールと現場業務への当てはめを実演中心で解説",
          "入門編から業務適用まで、対象者に合わせた講座設計・資料提供",
        ],
        experience:
          "生成AI講座を4回開催。2026年12月15日開催の生成AI講座では15名が参加。アンケート回答者11名による『仕事に役立ちそう』の評価は平均4.64／5でした。企業向けAI研修講師チーム登録済み（個別案件の紹介待ちであり、実施実績ではありません）。",
        relatedLinks: [
          { label: "AI活用ミニ講座", href: "/works#work-ai-mini-seminar" },
          { label: "登壇実績を見る", href: "/profile#speaking" },
        ],
      },
    ],
  },
];

export type WhyChooseItem = {
  value: string;
  label: string;
  detail: string;
};

export const whyChooseReasons: WhyChooseItem[] = [
  {
    value: "16年",
    label: "SES営業",
    detail: "顧客開拓、営業組織の立ち上げ・再建、営業活動の仕組み化まで現場で実践。",
  },
  {
    value: "約10年",
    label: "採用業務",
    detail: "採用戦略、選考基準・面接設計、採用担当者の育成まで一貫して担当。",
  },
  {
    value: "9回・延べ306名",
    label: "SES営業交流会",
    detail: "2026年12月時点。企画・運営に加え、申込サイトを自ら制作し実運用。",
  },
  {
    value: "4回",
    label: "生成AI講座",
    detail:
      "2026年12月15日開催では15名が参加。回答11名の『仕事に役立ちそう』評価は平均4.64／5。",
  },
];

export type SupportFlowStep = {
  no: string;
  title: string;
  description: string;
};

export const supportFlowSteps: SupportFlowStep[] = [
  {
    no: "01",
    title: "課題整理",
    description: "現状の業務や困りごとを伺い、取り組む範囲と優先順位を整理します。",
  },
  {
    no: "02",
    title: "提案・設計",
    description: "AI活用・既存ツール活用・業務フロー見直しから適切な方法と進め方を設計します。",
  },
  {
    no: "03",
    title: "実行支援",
    description: "合意した内容に沿って、営業・採用の実行支援、研修、小規模ツールの試作・制作を進めます。",
  },
  {
    no: "04",
    title: "改善・伴走",
    description: "実際の運用を見ながら振り返り、現場に定着する形へ改善を続けます。",
  },
];

export const contractTerms = {
  formats: [
    {
      name: "月額固定",
      detail: "継続的な営業・採用支援や業務改善の伴走に向いています。",
    },
    {
      name: "時間単価",
      detail: "スポットの壁打ち、定例レビュー、部分的な支援に向いています。",
    },
    {
      name: "個別見積もり",
      detail: "Webサイト・LP制作、小規模ツール試作、講座・研修の実施に向いています。",
    },
  ],
  freeConsultation:
    "初回30分のご相談は無料です。内容と稼働条件は個別に相談し、お見積もりなしに費用は発生しません。",
  conflictNotice:
    "所属先・契約先との利益相反、競業避止、守秘義務などに関わるご相談については、お引き受けできない場合があります。",
} as const;
