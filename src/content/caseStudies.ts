export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  category: string;
  statusLabel: string;
  /** 画面に表示する日本語の状態。 */
  statusLabelJa: string;
  lead: string;
  problem: string[];
  approach: string[];
  solution: string[];
  impact: {
    body: string[];
    /**
     * 公開してよい実数値が確定してから追加する。
     * 現時点では推測値を入れないため空配列。
     */
    metrics: CaseStudyMetric[];
  };
  stack: string[];
  evidence?: { basis: string; limitation: string; nextMeasure: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "case-ses-meetup",
    title: "SES営業交流会 申込サイト",
    category: "Webアプリ／イベント運営",
    statusLabel: "Live / Production",
    statusLabelJa: "運用中",
    lead: "自分が主催するSES営業交流会で、申込受付から当日運用までを実際に動かしているサイトです。",
    problem: [
      "イベント運営では、申込受付・定員管理・受付連絡・キャンセル対応・残席管理・イベントごとの情報公開といった業務が同時に発生する。",
      "告知用のLPを作るだけでは、これらの運営業務は手元に残ったままになる。実際の運営まで含めて支える仕組みが必要だった。",
      "ある開催回で申込人数が減少したが、キャンセル理由を取得していなかったため、原因を分析するための情報が不足していた。",
    ],
    approach: [
      "Webサイト単体で考えず、申込から当日運用までを一つの業務フローとして設計した。",
      "参加者が触れる画面はNext.jsで作り、申込データの保管と受付メールの送信はGASとGoogle Spreadsheetに任せる構成にした。運営側が普段から使えるツールの上にデータを置くことを優先している。",
      "運営改善に必要な情報を整理し、キャンセル理由を収集する仕組みを設計した。要件定義から実装、本番反映まで、ChatGPTとClaude Codeを活用して進めた。",
    ],
    solution: [
      "イベント別ページ",
      "申込フォーム",
      "定員管理",
      "受付メール送信",
      "キャンセル受付",
      "キャンセル時の残席復元",
      "プライバシーポリシーページ",
      "SEO改善",
      "キャンセル理由の収集",
    ],
    impact: {
      body: [
        "申込受付、定員管理、受付連絡、キャンセル後の残席復元を一つの運用にまとめ、現在も実際のSES営業交流会で開催ごとに使用・改善しています。",
        "第9回以降の開催を対象に、キャンセル理由を収集する仕組みを本番に反映し、今後の運営改善に必要な判断材料を蓄積できる状態にしました。",
      ],
      metrics: [],
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GAS Web App",
      "Google Spreadsheet",
      "Vercel",
    ],
    evidence: {
      basis: "公開サイトと申込・キャンセルの運用フロー。主催する交流会で開催ごとに使用し、運営中に見つかった不便を改善している。キャンセル理由の収集機能の追加時には、ローカルのモック環境で、既存機能を含むGAS単体テスト301件とE2Eテスト423件の成功を確認した。",
      limitation: "自分が主催する交流会での運用事例。定量的な作業時間の削減値は未計測。キャンセル率や参加人数への改善効果は、現時点では未検証。",
      nextMeasure: "開催ごとの申込・キャンセル件数、手動修正・問い合わせ・例外対応の件数と作業時間を記録する。収集したキャンセル理由を集計・分析し、今後の運営改善につなげる。",
    },
  },
  {
    id: "case-recruitment-insight",
    title: "Recruitment Insight",
    category: "採用業務",
    statusLabel: "Demo / Recruiting Operations",
    statusLabelJa: "デモ",
    lead: "候補者・求人・企業・選考を横断して確認する業務設計を、公開Demoとして検討できる形にしています。",
    problem: ["採用情報が分散すると、選考がどこで、なぜ止まり、次に誰が動くべきかを追いにくい。この課題は、実際の人材紹介会社の現場で聞いた話が起点になっています。"],
    approach: [
      "人数集計だけでは停滞の背景が見えないため、候補者・求人・企業・選考ファネルをつなぎ、離脱理由と次回アクションを横断して確認する構造を選んだ。",
      "採用業務の経験をもとに管理項目と画面構成を設計し、AIを活用して実装・修正を進めた。画面の点検にはCodexも使用し、表示内容や操作性を確認した。",
    ],
    solution: ["採用ダッシュボード・KPI", "選考ファネル", "要対応・停滞の可視化", "離脱理由", "候補者・求人・企業の横断整理", "次回アクション"],
    impact: { body: ["採用業務の改善案を画面で検討できる公開デモを制作し、顧客へのデモ説明も行った。受注・納品実績ではない。"], metrics: [] },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    evidence: {
      basis: "公開Demoのダッシュボードと、候補者・求人・企業・選考情報の構造。画面でどの情報を横断して見るかを確認できる。表示・集計の主要ロジックには単体テストを用意している。",
      limitation: "公開デモであり、受注・納品実績ではない。採用成果と工数削減は未検証で、AIによる自動合否を示す事例ではない。",
      nextMeasure: "初見の採用担当者が停滞箇所と次の対応を特定できるか、迷う箇所や情報量を観察し、表計算での確認と比較する。",
    },
  },
  {
    id: "case-matchpilot",
    title: "MatchPilot CRM",
    category: "営業業務／CRM",
    statusLabel: "Prototype / In Development",
    statusLabelJa: "試作",
    lead: "SES営業の接点・関係値・次回アクションの管理項目を、触って検討できる試作として具体化した事例です。",
    problem: ["営業状況が感覚や記憶に依存し、フォロー対象や次の一手が見えにくい。"],
    approach: [
      "企業・担当者ごとの接点と関係値、次回アクションを一覧で追える管理項目を設計した。",
      "要件定義・画面設計・データモデルの設計書を先に作り、AIコーディングツール向けの実装指示書で「本番データに触れない」「ダミーデータで確認する」といった範囲を決めてから試作した。",
    ],
    solution: ["打ち合わせ一覧", "会社別サマリー", "担当者一覧", "関係値分析", "次回アクション", "打ち合わせ登録"],
    impact: {
      body: [
        "会社別・担当者別に状況を確認できる試作画面を作成した。実際の営業判断への効果は未検証。",
        "営業KPIのダッシュボード（状況を一覧できる画面）、案件・人材の条件照合を扱う別の試作もありますが、現在は連携していません。",
      ],
      metrics: [],
    },
    stack: ["JavaScript", "HTML", "CSS", "CSV"],
    evidence: {
      basis: "Prototype画面と、SES営業で扱う接点・関係値・次回アクションの管理項目。掲載画像はサンプルデータを表示した会社別サマリー画面で、実際の営業データではない。",
      limitation: "サンプルデータによる試作で、導入実績・営業成果・チーム定着・他者による継続利用は未検証。既存CRMの代替を証明したものではない。",
      nextMeasure: "入力負担、更新の継続、フォロー漏れ、会議で他者が理解できるかを検証する。既存CRMや表計算、運用変更で足りるなら自作を増やさない。",
    },
  },
  {
    id: "case-obsidian-ai",
    title: "Obsidian × AI ナレッジ活用",
    category: "ナレッジ管理／AI活用",
    statusLabel: "Personal Knowledge System",
    statusLabelJa: "個人利用",
    lead: "2019年から蓄積している営業・打ち合わせ記録を、あとから使えるナレッジへ変えるための個人運用です。",
    problem: [
      "営業記録は、蓄積しても後から検索・比較・活用できなければ、記録しただけで終わる。",
      "紙のノートやばらばらのテキストのままでは、過去の打ち合わせで何を話したかを、必要なタイミングで引き出せない。",
    ],
    approach: [
      "長期間の営業記録をObsidianへ集約し、AIから横断的に読める形に整理した。",
      "AIには読み取り専用で分析させ、判断と記録そのものは自分が持つ運用にしている。記録の原文は公開しない。",
    ],
    solution: [
      "過去記録の検索",
      "過去の打ち合わせとの比較",
      "傾向の分析",
      "商談前後の振り返り",
      "次回アクションの設計",
    ],
    impact: {
      body: [
        "過去の営業・打ち合わせ記録をObsidianに集約し、AIで検索・比較できるようにしています。過去のやり取りを振り返り、次の対応を考える際に利用しています。",
        "記録することではなく、記録した情報を再利用できる状態にしておくことに価値がある、という前提で運用しています。",
      ],
      metrics: [],
    },
    stack: ["Obsidian", "生成AI", "ナレッジ設計"],
  },
];

export type KnowledgeFlowStep = {
  label: string;
  note: string;
};

/** Case Study B のフロー図。CSS/HTML で描画する。 */
export const knowledgeFlow: KnowledgeFlowStep[] = [
  { label: "紙のノート", note: "商談・打ち合わせの手書き記録" },
  { label: "PC上のテキスト記録", note: "検索できる形へ書き起こし" },
  { label: "Obsidianへ集約", note: "一か所にまとめ、つながりを持たせる" },
  { label: "AIによる横断分析", note: "読み取り専用で全体を俯瞰する" },
  { label: "過去との比較", note: "前回までの経緯と照らし合わせる" },
  { label: "次回アクション", note: "次に何を話すかを決める" },
  { label: "ナレッジ再利用", note: "次の商談・別の相手にも活きる" },
];
