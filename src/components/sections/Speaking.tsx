import { Section } from "@/components/ui/Section";
import { homeSeminarRecord } from "@/content/home";

type Talk = {
  date: string;
  title: string;
  category: string;
  /** 対象・形式。登録実績など、対象を持たない項目では省略する。 */
  audience?: string;
  topics: string[];
  /** 補足説明。必要な実績のみ。 */
  summary?: string;
  upcoming: boolean;
  /**
   * 状態表示の上書き。登壇・研修の実施実績ではない項目（講師登録など）を
   * 「実施済み」と区別して表示するために使う。
   */
  statusLabel?: string;
};

/** 教育実績の要約。下の一覧にある実施分だけをまとめる（講師チーム登録は実施実績に数えない）。 */
const educationRecords = [
  { title: "SES営業教育", value: "2025年1月16日", body: "社外向けのSES営業勉強会を実施（SES営業経験 約1年の方が対象）。" },
  { title: "生成AI講座", value: `${homeSeminarRecord.count}回開催`, body: "入門から実践まで、生成AIの業務活用と安全な使い方を扱う講座・質問会。" },
];

const talks: Talk[] = [
  {
    date: "2025.01.16",
    title: "SES営業勉強会",
    category: "SES営業研修",
    audience: "社外向け / SES営業経験 約1年",
    topics: [
      "新規開拓・営業フロー",
      "案件・人材マッチング",
    ],
    upcoming: false,
  },
  {
    date: "2026.08.18",
    title: "明日から仕事で使える生成AI活用入門",
    category: "生成AI研修",
    audience: "生成AI初心者向けミニ講座",
    topics: [
      "商談メモの整理",
      "営業業務へのAI活用",
    ],
    upcoming: false,
  },
  {
    date: "2026.09.15",
    title: "AI活用質問会",
    category: "生成AI質問会",
    audience: "参加者からの事前質問に回答",
    topics: [
      "生成AI・業務活用の質問対応",
      "Geminiを使ったSESマッチング実演",
    ],
    upcoming: false,
  },
  {
    date: "2026.10.20",
    title: "仕事で使える生成AI活用 実践編",
    category: "生成AI研修",
    audience: "つなぐ会 第2回 / 入門編（第1回）に続く実践編・約30分",
    topics: [
      "プロンプトとコンテキストの基本",
      "AIから質問させる方法",
      "ChatGPTを使った初回商談準備の実演",
    ],
    summary:
      "必要情報の整理から確認事項の具体化までを、初回商談準備の実演で紹介しました（題材は説明用の想定事例です）。AIの回答をそのまま採用せず、人が確認・判断する重要性も説明しました。",
    upcoming: false,
  },
  {
    date: "2026.12.15",
    title: "AIを安全に使い、仕事の質を高める方法（つなぐ会）",
    category: "生成AI研修",
    audience: "SES営業・管理職・経営者",
    topics: [
      "AIを安全に業務で活用する方法",
      "AIへの指示の出し方",
      "採用業務を題材にした操作実演",
    ],
    summary:
      "生成AIを安全に業務で活用する方法、AIへの指示の出し方、採用業務を題材にした操作実演、AIの出力を人が確認・判断して実務で使える形に直す方法を伝え、参加者とのディスカッションを行いました。参加者アンケート（回答11件）では、「仕事に役立ちそう」が平均4.64 / 5でした。",
    upcoming: false,
  },
  {
    // 講師チームへの登録であり、研修の実施実績ではない。登壇回数・研修実施件数には数えない。
    date: "2026.12.20",
    title: "企業向けAI研修講師チーム登録",
    category: "企業向けAI研修",
    topics: [],
    summary:
      "企業向け生成AI・AIエージェント研修事業者の講師チームに登録しました。現在は個別研修案件の紹介待ちです。",
    upcoming: false,
    statusLabel: "登録済み",
  },
];

export function Speaking() {
  return (
    <Section
      id="speaking"
      eyebrow="講師・登壇"
      title={
        <>
          使えるだけでなく、
          <br className="sm:hidden xl:block" />
          人に伝えられること。
        </>
      }
      lead="実務で培った知識を、聞いた人が翌日から使える形へ整理して共有しています。"
    >
      <dl className="mt-8 mb-8 grid gap-4 sm:grid-cols-2">
        {educationRecords.map((record) => (
          <div key={record.title} className="rounded-card border border-line border-t-4 border-t-gold bg-surface p-5">
            <dt className="text-sm font-bold text-fg">教育実績｜{record.title}</dt>
            <dd className="mt-1 text-xl font-bold text-accent">{record.value}</dd>
            <dd className="mt-1 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{record.body}</dd>
          </div>
        ))}
      </dl>

      <ul className="border-t border-line">
        {talks.map((talk) => (
          <li
            key={talk.title}
            className="grid gap-3 border-b border-line py-7 sm:grid-cols-[8.5rem_1fr] sm:gap-8"
          >
            <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
              <span className="font-mono text-sm text-muted">{talk.date}</span>
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  talk.upcoming
                    ? "bg-accent-soft text-accent"
                    : "bg-surface text-muted"
                }`}
              >
                {talk.statusLabel ?? (talk.upcoming ? "開催予定" : "実施済み")}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-accent">{talk.category}</p>
              <h3 className="mt-1 text-h3 font-bold">{talk.title}</h3>
              {talk.audience && (
                <p className="mt-1.5 text-sm text-muted">{talk.audience}</p>
              )}

              {talk.topics.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  {talk.topics.map((topic) => (
                    <li key={topic} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-line"
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
              )}

              {talk.summary && (
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
                  {talk.summary}
                </p>
              )}

              {talk.upcoming && (
                <p className="mt-4 text-sm text-muted">
                  内容は調整中です。確定しだい掲載します。
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
