import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { aiWorkflowPractice, qualityCheckCase } from "@/content/site";
import { skills } from "@/content/skills";

import { AiRoleDiagram } from "./AiRoleDiagram";

type Step = {
  key: string;
  label: string;
  jp: string;
  body: string;
  role: "AI assist" | "Human decision";
};

/** role の画面表示名。 */
const roleLabels: Record<Step["role"], string> = {
  "AI assist": "AIの支援",
  "Human decision": "人の判断",
};

const steps: Step[] = [
  {
    key: "research",
    label: "調査",
    jp: "情報収集・現状把握",
    body: "前提を揃えるために調べる。ここを短くして、判断に使う時間を残す。",
    role: "AI assist",
  },
  {
    key: "think",
    label: "設計",
    jp: "課題整理・仮説・質問設計",
    body: "AIに論点を出させ、抜けている観点を確認する。",
    role: "Human decision",
  },
  {
    key: "build",
    label: "制作",
    jp: "資料・仕組み・ツールへ形にする",
    body: "たたき台を早く出して、検討そのものの回数を増やす。",
    role: "AI assist",
  },
  {
    key: "verify",
    label: "検証",
    jp: "事実確認・テスト・レビュー",
    body: "出てきたものを点検する。事実か、整合しているか、抜けはないか。",
    role: "Human decision",
  },
  {
    key: "operate",
    label: "運用",
    jp: "実際の業務で使う",
    body: "自分の業務で実際に使い、不便な点を記録する。",
    role: "Human decision",
  },
  {
    key: "improve",
    label: "改善",
    jp: "記録と結果を振り返り改善する",
    body: "記録した不便をもとに、手順やツールを直す。",
    role: "Human decision",
  },
];

export function AiWorkflow({ compact = false }: { compact?: boolean }) {
  return (
    <Section
      id="ai-workflow"
      eyebrow="AI活用の進め方"
      eyebrowVariant="code"
      title="AIを使うこと自体は、目的にしない。"
      lead="情報整理や資料の下書きから、業務ツールの設計・実装・テスト・レビューまで、作業内容に応じて複数のAIを使い分けています。課題設定と品質基準の決定、出力の確認、合意形成、公開の判断と最終責任は人が担います。"
      leadId="philosophy"
      tone="dark"
    >
      <AiRoleDiagram />

      {!compact && (
        <>
          <div className="mt-12 border-t border-inverse-fg/15 pt-8 sm:mt-16 sm:pt-10">
            <h3 className="text-h3 font-bold text-inverse-fg">仕事の進め方</h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-inverse-fg/90">
              制作・改善を進める工程です。
            </p>
          </div>

          <ol className="mt-6 grid gap-px overflow-hidden rounded-card bg-inverse-fg/15 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.key}
                className="workflow-step bg-dark p-7"
                style={{ "--workflow-index": index } as React.CSSProperties}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm text-accent-on-dark/85">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-h3 font-bold text-inverse-fg">
                      {step.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-gold">
                    {roleLabels[step.role]}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-inverse-fg/85">
                  {step.jp}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-inverse-fg/60">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <aside
            aria-labelledby="quality-check-title"
            className="mt-8 rounded-card border border-gold/40 p-5 sm:p-7"
          >
            <p className="font-mono text-eyebrow font-medium uppercase text-gold">
              品質管理の実践例
            </p>
            <p
              id="quality-check-title"
              className="mt-3 text-h3 font-bold text-inverse-fg [word-break:auto-phrase]"
            >
              {qualityCheckCase.title}
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-inverse-fg/90">
              品質管理の具体的な実践です。
            </p>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-inverse-fg/75 sm:text-base">
              {qualityCheckCase.body}
            </p>
            <dl className="mt-4 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-3">
              {qualityCheckCase.roles.map((item) => (
                <div key={item.actor} className="flex flex-wrap gap-x-2 sm:block">
                  <dt className="font-medium text-inverse-fg/90">{item.actor}</dt>
                  <dd className="text-inverse-fg/65">{item.role}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={qualityCheckCase.link.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-on-dark hover:underline"
            >
              {qualityCheckCase.link.label} <span aria-hidden>&rarr;</span>
            </Link>
          </aside>

          {/* 実践の進め方。見出し・本文・リストは既存の「仕事の進め方」・品質管理の実践例と同じ体裁に合わせる。 */}
          <div className="mt-12 border-t border-inverse-fg/15 pt-8 sm:mt-16 sm:pt-10">
            <h3 className="text-h3 font-bold text-inverse-fg">
              {aiWorkflowPractice.title}
            </h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-inverse-fg/90">
              このポートフォリオ自体の改良で実際に使っている進め方です。
            </p>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-inverse-fg/75 sm:text-base">
              {aiWorkflowPractice.lead}
            </p>
            <ol className="mt-6 max-w-prose space-y-3">
              {aiWorkflowPractice.steps.map((step, index) => (
                <li key={step.label} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                  <span className="font-mono text-accent-on-dark/85">{index + 1}.</span>
                  <p className="text-inverse-fg/75">
                    <span className="font-medium text-inverse-fg/90">{step.label}</span>：
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-prose text-sm leading-relaxed text-inverse-fg/75 sm:text-base">
              {aiWorkflowPractice.closing}
            </p>
          </div>
        </>
      )}
    </Section>
  );
}

/** Claude Code スキル（/profile に表示）。文言と件数は content/skills.ts。業務の内容を先に、件数は最後に小さく置く。 */
export function ClaudeCodeSkills() {
  return (
    <Section id="claude-code-skills" tone="dark">
      <div className="max-w-prose">
        <p className="font-mono text-eyebrow font-medium uppercase text-gold">
          {skills.eyebrow}
        </p>
        <h3 className="mt-6 text-h3 font-bold text-inverse-fg [word-break:auto-phrase]">
          {skills.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-inverse-fg/70 sm:text-base">
          {skills.lead}
        </p>
      </div>

      <h4 className="mt-10 text-sm font-bold text-inverse-fg/90">
        {skills.categoriesTitle}
      </h4>
      <dl className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.categories.map((category, index) => (
          <div
            key={category.label}
            className="skill-tag border-t border-inverse-fg/15 py-5"
            style={{ "--skill-index": index } as React.CSSProperties}
          >
            <dt className="text-sm font-bold text-inverse-fg [word-break:auto-phrase] sm:text-base">
              {category.label}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-inverse-fg/70 [word-break:auto-phrase]">
              {category.body}
            </dd>
          </div>
        ))}
      </dl>

      <h4 className="mt-8 text-sm font-bold text-inverse-fg/90">
        {skills.examplesTitle}
      </h4>
      <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
        {skills.examples.map((example) => (
          <div key={example.title} className="border-t border-inverse-fg/15 py-5">
            <dt className="text-sm font-bold text-inverse-fg sm:text-base">
              {example.title}
            </dt>
            <dd className="mt-2 max-w-prose text-sm leading-relaxed text-inverse-fg/70">
              {example.body}
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-inverse-fg/15 pt-5">
        <p className="text-sm font-medium text-inverse-fg/85">
          {skills.countLabel}
          <span className="ml-2 font-bold text-accent-on-dark">
            {skills.total}件・{skills.categoryCount}分類
          </span>
        </p>
        <p className="mt-2 max-w-prose text-xs leading-relaxed text-inverse-fg/60">
          {skills.note}
        </p>
      </div>
    </Section>
  );
}
