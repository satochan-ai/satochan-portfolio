import type { ReactNode } from "react";

import type { InsightDiagram as InsightDiagramData } from "@/content/insights";

/**
 * 記事ごとの図解（HTML/CSS）。
 * - 本文と同じ考え方を図で補うもので、図だけに新しい情報や数値を載せない
 * - 未検証の効果・割合・成果数値は描かない
 * - 担当（人／ツール／AI）は色だけでなく文字でも示す
 */

type Actor = "human" | "ai-support" | "rule";

const actorLabel: Record<Actor, string> = {
  human: "人",
  "ai-support": "AIが整理を支援",
  rule: "ツール（決めたルール）",
};

function ActorBadge({ actor }: { actor: Actor }) {
  const className =
    actor === "human"
      ? "bg-accent-soft text-accent"
      : "border border-line bg-bg text-muted";
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {actorLabel[actor]}
    </span>
  );
}

function StepNo({ children }: { children: ReactNode }) {
  return <span className="font-mono text-xs text-accent">{children}</span>;
}

function DownArrow() {
  return (
    <div aria-hidden className="flex justify-center py-1 text-accent">
      &darr;
    </div>
  );
}

/** S-01：条件の照合 → 背景の理解 → 提案の判断 */
function ConditionsAndBackground() {
  const layers: { no: string; title: string; detail: string; actor: Actor; note: string }[] = [
    {
      no: "01",
      title: "条件の照合",
      detail: "スキル・単価・勤務地・時期",
      actor: "ai-support",
      note: "提案の入口",
    },
    {
      no: "02",
      title: "背景の理解",
      detail: "案件の背景・求められている人物像・経験の中身・本人の適性と志向",
      actor: "human",
      note: "ヒアリングと面談で確認",
    },
    {
      no: "03",
      title: "提案するかどうかの判断",
      detail: "誰に、何を、どう伝えるか",
      actor: "human",
      note: "最終判断",
    },
  ];
  return (
    <ol className="space-y-0">
      {layers.map((layer, index) => (
        <li key={layer.no}>
          {index > 0 && <DownArrow />}
          <div className="rounded-card border border-line bg-bg p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <StepNo>{layer.no}</StepNo>
              <span className="font-bold text-fg">{layer.title}</span>
              <ActorBadge actor={layer.actor} />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{layer.detail}</p>
            <p className="mt-1 text-xs text-muted">{layer.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** R-02：質問への回答 → 記載がない理由の区分 → ルールによる結果表示 → 人による次の行動 */
function QuestionRuleResult() {
  const steps: { no: string; title: string; detail: ReactNode; actor: Actor }[] = [
    {
      no: "01",
      title: "原稿を見ながら質問に回答",
      detail: "項目ごとに、原稿に記載があるかを選ぶ",
      actor: "human",
    },
    {
      no: "02",
      title: "記載がない理由を区分",
      detail: (
        <span className="flex flex-wrap gap-1.5">
          {["社内では確定済み", "担当者が未確認", "会社として未決定"].map((label) => (
            <span key={label} className="rounded border border-line bg-bg px-2 py-0.5">
              {label}
            </span>
          ))}
        </span>
      ),
      actor: "human",
    },
    {
      no: "03",
      title: "理由つきの結果を表示",
      detail: "あらかじめ決めたルールで、状態・優先度・確認先を示す（判定にAIは使わない）",
      actor: "rule",
    },
    {
      no: "04",
      title: "次の行動",
      detail: "追記・社内への確認・条件の決定",
      actor: "human",
    },
  ];
  return (
    <ol className="grid gap-3 lg:grid-cols-4">
      {steps.map((step) => (
        <li key={step.no} className="flex flex-col rounded-card border border-line bg-bg p-4">
          <div className="flex items-center justify-between gap-2">
            <StepNo>{step.no}</StepNo>
            <ActorBadge actor={step.actor} />
          </div>
          <p className="mt-2 font-bold text-fg [word-break:auto-phrase]">{step.title}</p>
          <div className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</div>
        </li>
      ))}
    </ol>
  );
}

/** G-04：食い違いの発見 → 停止 → 確認 → 再開 → 人の承認 → 公開 */
function StopAndResume() {
  const steps: { title: string; detail?: string; emphasis?: boolean }[] = [
    { title: "指示と記録の食い違いに気づく", detail: "「本番反映済み」という指示に対し、反映を示す記録が見つからない" },
    { title: "作業を止める", detail: "コードを変更する前の段階で保留する", emphasis: true },
    { title: "掲載内容の設計と、再開の条件を残す" },
    { title: "事実を確認する", detail: "リリースの記録・公開中の画面・データの保存の仕組み" },
    { title: "作業を再開する", detail: "確認できたことと、できていないことを分けて書く" },
    { title: "テスト・レビュー・人による最終承認" },
    { title: "公開" },
  ];
  return (
    <ol className="relative space-y-3 border-l-2 border-line pl-5 sm:pl-6">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <span
            aria-hidden
            className={`absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full sm:-left-[1.85rem] ${
              step.emphasis ? "bg-gold" : "bg-accent"
            }`}
          />
          <p className="flex flex-wrap items-baseline gap-x-2">
            <StepNo>{String(index + 1).padStart(2, "0")}</StepNo>
            <span className={`font-bold ${step.emphasis ? "text-accent" : "text-fg"}`}>{step.title}</span>
          </p>
          {step.detail && <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

/** K-01：追加候補 → 4つの問い → 3つの結果 */
function AutomationTriage() {
  const questions = ["すでに対応できているか", "データがあるか", "時期が早すぎないか", "作る価値が残るか"];
  const outcomes = [
    { title: "既存の仕組みで対応", detail: "新しく作らない" },
    { title: "記録・運用を整える", detail: "材料がそろうまで自動化を見送る" },
    { title: "必要な部分だけ作る", detail: "作る意味が残るものに限る" },
  ];
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.2fr)_auto_minmax(0,1fr)] lg:items-center">
      <div className="rounded-card border border-line bg-bg p-4">
        <p className="font-bold text-fg">自動化の追加候補</p>
        <p className="mt-1 text-sm text-muted">提案された候補を、作る前に確認する</p>
      </div>
      <div aria-hidden className="text-center text-accent">
        <span className="lg:hidden">&darr;</span>
        <span className="hidden lg:inline">&rarr;</span>
      </div>
      <div className="rounded-card border border-line bg-bg p-4">
        <p className="text-sm font-bold text-fg">実際のデータで確かめる4つの問い</p>
        <ol className="mt-2 space-y-1.5">
          {questions.map((question, index) => (
            <li key={question} className="flex gap-2 text-sm text-fg/90">
              <StepNo>{index + 1}.</StepNo>
              <span>{question}</span>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden className="text-center text-accent">
        <span className="lg:hidden">&darr;</span>
        <span className="hidden lg:inline">&rarr;</span>
      </div>
      <ul className="space-y-2" aria-label="仕分けの結果">
        {outcomes.map((outcome) => (
          <li key={outcome.title} className="rounded-card border border-line bg-bg px-4 py-3">
            <p className="text-sm font-bold text-fg">{outcome.title}</p>
            <p className="text-xs text-muted">{outcome.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** E-01：講座の実施 → 声と反省点 → 解釈 → 次の構成に反映 → 次の講座（繰り返す） */
function TrainingImprovementCycle() {
  const steps = [
    { title: "講座を実施する" },
    { title: "参加者の声と、自分の反省点を集める" },
    { title: "解釈する", detail: "声そのものと、自分の解釈を分ける" },
    { title: "次の講座の構成に反映する" },
  ];
  return (
    <div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-card border border-line bg-bg p-4">
            <StepNo>{String(index + 1).padStart(2, "0")}</StepNo>
            <p className="mt-1 font-bold text-fg [word-break:auto-phrase]">{step.title}</p>
            {step.detail && <p className="mt-1 text-sm text-muted">{step.detail}</p>}
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center gap-2 text-sm text-muted">
        <span aria-hidden className="text-accent">
          &#8635;
        </span>
        次の講座で、また01から繰り返す
      </p>
    </div>
  );
}

/** S-08：記録した行動の一覧 → 企業ごとの理由つきの対象 → 人の判断 */
function RecordToDecision() {
  const panels = [
    {
      title: "試作版",
      lead: "記録した「次回アクション」を並べる",
      items: ["次回アクションがある相手は、一覧に出る", "書いていない相手は、一覧に出ない", "保留の理由と再確認日を残す専用の欄がない"],
      current: false,
    },
    {
      title: "作り直した版",
      lead: "企業ごとに「今日、誰に、なぜ」を並べる",
      items: ["期限や、長く接点がないことを理由に示す", "次の行動が決まっていないことも、理由として示す", "保留には、理由と再確認日を残す"],
      current: true,
    },
  ];
  return (
    <div>
      <ol className="grid gap-3 md:grid-cols-2">
        {panels.map((panel) => (
          <li key={panel.title} className={`rounded-card border bg-bg p-4 sm:p-5 ${panel.current ? "border-accent" : "border-line"}`}>
            <p className={`text-xs font-bold ${panel.current ? "text-accent" : "text-muted"}`}>{panel.title}</p>
            <p className="mt-1.5 font-bold text-fg [word-break:auto-phrase]">{panel.lead}</p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
              {panel.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span aria-hidden className={`mt-2 size-1 shrink-0 rounded-full ${panel.current ? "bg-accent" : "bg-muted"}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <DownArrow />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-card border border-line bg-bg p-4 sm:p-5">
        <span className="font-bold text-fg">連絡するか、何を話すかを決める</span>
        <ActorBadge actor="human" />
      </div>
    </div>
  );
}

/** G-10：自動テスト → 別の担当の見直し → 別の環境での試験 → 人の判断。各段階で分かったことを並べる */
function LayeredVerification() {
  const steps: { title: string; found: string; result: string; human?: boolean }[] = [
    { title: "手元の自動テスト", found: "186件すべて成功", result: "決めたとおりに動くことを確認" },
    { title: "別の担当による見直し", found: "問題が2つ見つかる", result: "直して、テストを2件追加" },
    { title: "別の環境での試験", found: "1件が失敗", result: "正しい動きを決めてから、テストの前提を改めた" },
    { title: "やり直しと最終判断", found: "すべて成功", result: "未確認のことを残して記録", human: true },
  ];
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col rounded-card border border-line bg-bg p-4">
          <div className="flex items-center justify-between gap-2">
            <StepNo>{String(index + 1).padStart(2, "0")}</StepNo>
            {step.human && <ActorBadge actor="human" />}
          </div>
          <p className="mt-2 text-sm text-muted [word-break:auto-phrase]">{step.title}</p>
          <p className="mt-1 font-bold text-fg [word-break:auto-phrase]">{step.found}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{step.result}</p>
        </li>
      ))}
    </ol>
  );
}

const diagrams = {
  "conditions-and-background": ConditionsAndBackground,
  "question-rule-result": QuestionRuleResult,
  "stop-and-resume": StopAndResume,
  "automation-triage": AutomationTriage,
  "training-improvement-cycle": TrainingImprovementCycle,
  "record-to-decision": RecordToDecision,
  "layered-verification": LayeredVerification,
} as const;

/** 図の下に添える注記（自動化された仕組みや未確認の事柄と誤解されないようにする） */
const diagramNotes: Partial<Record<InsightDiagramData["kind"], string>> = {
  "stop-and-resume":
    "作業の停止は、作業の進め方として決めていたルールにもとづくもので、自動で止める仕組みではありません。本番環境でのデータの保存動作は、直接確認していません。",
};

export function InsightDiagram({ diagram, title }: { diagram: InsightDiagramData; title: string }) {
  const Diagram = diagrams[diagram.kind];
  const note = diagramNotes[diagram.kind];
  return (
    <figure className="my-10 rounded-card border border-line bg-surface p-4 sm:p-6" aria-label={`図解：${title}`}>
      <p className="mb-4 text-eyebrow font-medium uppercase text-accent">図解</p>
      <Diagram />
      <figcaption className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-fg">
        {diagram.caption}
        {note && <span className="mt-2 block text-xs leading-relaxed text-muted">{note}</span>}
      </figcaption>
    </figure>
  );
}
