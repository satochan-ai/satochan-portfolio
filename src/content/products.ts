/**
 * 製品情報の正本。製品名・状態・説明はここだけで直す。
 *
 * - 名称はすべて仮称。正式名称が決まったら name と nameNote を差し替える
 *   （works.ts・caseStudies.ts・services.ts の製品名と状態も、ここを参照している）
 * - URL の slug には製品名を入れない（名称が変わっても URL を変えないため）
 * - 載せるのは、実物を確認できた製品だけ。未実装の機能や、確かめていない効果は書かない
 * - 工程番号・検収の判定・未対応の弱点の詳細・内部の体制は書かない
 * - 画像の中の製品名とロゴは、ここを直しても変わらない。名称の確定後に撮り直す
 */

/**
 * /products を公開してよいか。正式名称と公開の承認後に true にする。
 * false の間は、本番では 404 になり、Vercel の Preview とローカルでだけ直接 URL で確認できる。
 * true にするときは、ナビゲーション（site.ts の navItems）と sitemap への追加も行う。
 */
export const productsPublished: boolean = false;

/** 状態の表示。提供を始めた製品はないため、「提供中」は用意しない。 */
export const productStageLabels = {
  mvp: "MVP開発完了・一般提供前",
  accuracy: "分類精度の改善・検証中",
  demo: "デモ環境で検証中",
  concept: "製品構想・設計検討中",
} as const;

export type ProductStage = keyof typeof productStageLabels;

export type ProductDetail = {
  /** 見出しの下に置く、価値の一文 */
  lead: string;
  problems: string[];
  value: string[];
  features: { title: string; body: string }[];
  /** 画面の説明。画像・代替テキスト・注記は works.ts から取る */
  screenLead: string;
  users: { title: string; body: string }[];
  principles: { title: string; body: string }[];
  safety: string[];
  done: string[];
  remaining: string[];
  /** 関連する制作物（works.ts の slug）と事例（caseStudies.ts の id） */
  workSlug: string;
  caseStudyId: string;
  related: { label: string; href: string; kind: string }[];
};

export type Product = {
  slug: string;
  /** 表示名（仮称） */
  name: string;
  /** 名称が仮のときに添える表記。正式名称が決まったら null にする */
  nameNote: string | null;
  category: string;
  placement: "featured" | "development" | "concept";
  stage: ProductStage;
  /** 解決したい課題（一覧用の1文） */
  problem: string;
  /** 現在の状況（一覧用の1文） */
  status: string;
  detail?: ProductDetail;
};

/** 開発状況を確認した日 */
export const productsAsOf = "2026年12月27日";

export const crmProduct = {
  slug: "crm",
  name: "MatchPilot CRM",
  nameNote: "仮称",
  category: "SES営業向けCRM",
  placement: "featured",
  stage: "mvp",
  problem: "次に誰へ連絡するかが、担当者の記憶に頼っている。",
  status: "必要最小限の機能（MVP）の開発を終えた段階です。提供・販売はしていません。",
  detail: {
    lead: "顧客を管理するCRMから、営業の判断を支えるCRMへ。",
    problems: [
      "次に誰へ連絡するかが、担当者の記憶に頼っている",
      "大切な取引先でも、連絡が途切れたことに気づきにくい",
      "打ち合わせの記録が、次の行動につながらない",
    ],
    value: [
      "今日、誰に、なぜ連絡するのか。SES営業の接点と約束をもとに、優先する相手とその理由を示します。",
      "顧客情報をためるだけでは、次の一手は決まりません。期限、関係の深さ、最後の接点からの日数をもとに今日の営業対象を並べ、並び順には理由を添えます。最後に決めるのは、営業担当者です。",
    ],
    features: [
      { title: "今日の営業", body: "今日動く相手、その理由、次の一手を1つの画面で確認できます。" },
      { title: "企業・担当者の管理", body: "関係値、接点、担当者、終わっていないタスクを企業ごとにまとめます。" },
      { title: "活動の記録", body: "打ち合わせや電話を記録し、同じ画面で次の行動を登録できます。" },
      { title: "要フォロー", body: "期限を過ぎた企業、長く接点のない企業、次の行動が決まっていない企業を、理由つきで表示します。" },
      { title: "分析・レポート", body: "活動の件数と、関係値ごとの状況を確認できます。" },
      { title: "CSVの取り込みと出力", body: "既存の一覧からの取り込みと、レポートの出力ができます。" },
    ],
    screenLead: "試作版の画面です。現在の版は、まだ掲載していません。",
    users: [
      { title: "SES企業の営業担当者", body: "朝、その日に連絡する相手を決めるとき。打ち合わせの後に、記録と次の行動を残すとき。" },
      { title: "営業チームのマネージャー", body: "チーム全体で、連絡が止まっている企業や期限を過ぎた行動を確認するとき。" },
    ],
    principles: [
      { title: "順番には、理由を添える", body: "並び順だけを見せても、納得して動けないためです。" },
      { title: "決めるのは人", body: "優先度は、あらかじめ決めたルールで計算します。AIによる自動判断は行っていません。" },
      { title: "止まっている状態も残す", body: "保留にするときは、理由と、もう一度確認する日を記録します。" },
    ],
    safety: [
      "管理者、マネージャー、営業、閲覧専用の4つの役割で、できる操作を分けています",
      "組織ごとにデータを分ける設計です",
      "活動の編集やタスクの状態の変更は、履歴を残します",
      "変更のたびに、権限とデータの分離を含む自動テストを実行しています",
    ],
    done: ["MVPの主要機能の開発", "画面デザインの統一", "架空のデータを使った検証"],
    remaining: [
      "本番環境の構築",
      "公開前に必要なセキュリティ対策",
      "障害からの復旧訓練",
      "スマートフォンの実機での確認",
      "実際の営業データでの利用と、導入効果の検証",
    ],
    workSlug: "matchpilot",
    caseStudyId: "case-matchpilot",
    related: [
      { kind: "制作の経緯", label: "V1からV2への見直し", href: "/works#case-matchpilot" },
      { kind: "相談内容", label: "SES営業・採用コンサルティング／実行支援", href: "/services#service-01" },
      { kind: "記事", label: "次に誰へ連絡するかが決まらない。CRMを作り直した理由", href: "/insights/rebuilding-crm-for-sales-decisions" },
    ],
  },
} as const satisfies Product;

/** ほかのページで使う、CRMの状態の表示 */
export const crmStageLabel = productStageLabels[crmProduct.stage];

/** 一覧の並び順。棚卸し（2026-12-27）で実物を確認できた製品だけを載せる。 */
export const products: Product[] = [
  crmProduct,
  {
    slug: "matching",
    name: "MatchPilot AI Matching",
    nameNote: "仮称",
    category: "案件・人材の照合",
    placement: "development",
    stage: "accuracy",
    problem: "案件と人材が合うかどうかの判断が、担当者の経験に頼りやすい。",
    status: "架空のデータで試作しています。現在の判定は決めたルールによるもので、AIは使っていません。",
  },
  {
    slug: "follow",
    name: "MatchFollow",
    nameNote: "仮称",
    category: "稼働後のフォロー",
    placement: "development",
    stage: "demo",
    problem: "稼働を始めた技術者のフォローが、担当者任せになりやすい。",
    status: "週報や勤務表の提出状況から、フォローが必要な人を確認する画面を、架空のデータで試しています。",
  },
  {
    slug: "hire",
    name: "MatchHire",
    nameNote: "仮称",
    category: "採用の状況確認",
    placement: "development",
    stage: "demo",
    problem: "スカウトから入社までのどこで止まっているかが、見えにくい。",
    status: "採用の流れを一覧で確認する画面を、架空のデータで試しています。登録や編集の機能はまだありません。",
  },
  {
    slug: "sales-dashboard",
    name: "営業ダッシュボード",
    nameNote: null,
    category: "営業活動の振り返り",
    placement: "concept",
    stage: "concept",
    problem: "活動の数字から、どこで止まっていて、次に何を変えるかを考えるための画面です。",
    status: "製品としての形を検討しています。",
  },
];

/** 製品に共通する考え方（一覧ページ） */
export const productPrinciples = [
  { title: "現場の困りごとから始める", body: "SES営業と採用の仕事で、実際に困る場面を起点に考えます。" },
  { title: "理由を見せて、人が決める", body: "画面が示すのは判断の材料です。最後に決めるのは、使う人です。" },
  { title: "できていないことも書く", body: "確かめたことと、まだ確かめていないことを分けて示します。" },
];

export const productsNotice = "いずれも開発中または構想段階で、現在、提供・販売している製品はありません。";
