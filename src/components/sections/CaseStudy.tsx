import Link from "next/link";

import { KnowledgeFlow } from "@/components/sections/KnowledgeFlow";
import { SvcSection } from "@/components/services/SvcSection";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { caseStudies, type CaseStudy as CaseStudyType } from "@/content/caseStudies";

function Block({
  index,
  label,
  emphasis,
  children,
}: {
  index: number;
  label: string;
  emphasis?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        emphasis
          ? "rounded-card border border-line bg-surface p-6 sm:p-7"
          : undefined
      }
    >
      <h4 className="flex items-baseline gap-2 font-mono text-eyebrow font-medium uppercase text-accent">
        <span aria-hidden className="text-muted">
          {String(index).padStart(2, "0")}
        </span>
        {label}
      </h4>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((text) => (
        <p key={text} className="text-sm leading-relaxed text-muted">
          {text}
        </p>
      ))}
    </div>
  );
}

/** 前の版と今の版の違い。観点ごとに並べ、狭い画面では縦に積む。 */
function Evolution({ data }: { data: NonNullable<CaseStudyType["evolution"]> }) {
  return (
    <section className="mt-10 border-t border-line pt-8">
      <h4 className="text-h3 font-bold [word-break:auto-phrase]">{data.title}</h4>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{data.lead}</p>
      <ul className="mt-6 border-t border-line">
        {data.items.map((item) => (
          <li key={item.label} className="border-b border-line py-5 lg:grid lg:grid-cols-[7rem_minmax(0,1fr)] lg:gap-6">
            <h5 className="text-sm font-bold text-accent">{item.label}</h5>
            <dl className="mt-3 grid gap-4 text-sm leading-relaxed sm:grid-cols-2 sm:gap-6 lg:mt-0">
              <div>
                <dt className="text-xs font-medium text-muted">{data.beforeLabel}</dt>
                <dd className="mt-1 text-muted">{item.before}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-accent">{data.afterLabel}</dt>
                <dd className="mt-1 text-fg">{item.after}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudyArticle({
  study,
  index,
  children,
}: {
  study: CaseStudyType;
  index: number;
  children?: React.ReactNode;
}) {
  return (
    <article
      id={study.id}
      aria-labelledby={`${study.id}-title`}
      data-svc-reveal
      className="scroll-mt-24 rounded-card border border-line bg-bg p-6 shadow-[0_10px_24px_-16px_color-mix(in_srgb,var(--color-dark)_45%,transparent)] sm:p-8 lg:p-10"
    >
      <header className="max-w-prose">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="font-mono text-base font-bold text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-medium text-accent">{study.category}</span>
          <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent-soft px-3 py-1 font-bold text-accent">{study.statusLabelJa}</span>
        </div>
        <h3
          id={`${study.id}-title`}
          className="mt-3 text-h2 font-bold [text-wrap:balance]"
        >
          {study.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {study.lead}
        </p>
      </header>

      {children && <div className="mt-10">{children}</div>}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8 border-l-2 border-gold pl-6 sm:pl-8">
          <Block index={1} label={"課題"}>
            <Paragraphs items={study.problem} />
          </Block>

          <Block index={2} label={study.evidence ? "判断" : "取り組み"}>
            <Paragraphs items={study.approach} />
          </Block>

          <Block index={3} label={study.evidence ? "実装" : "解決策"}>
            <ul className="grid gap-x-6 gap-y-2.5 text-sm text-fg sm:grid-cols-2">
              {study.solution.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          <Block index={4} label={study.evidence ? "現在確認できている変化" : "成果"} emphasis>
            <Paragraphs items={study.impact.body} />
            {study.impact.metrics.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-6 border-t border-line pt-5">
                {study.impact.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-muted">{metric.label}</dt>
                    <dd className="mt-1 text-h3 font-bold">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {study.impact.metricsNote && (
              <p className="mt-5 text-xs leading-relaxed text-muted">{study.impact.metricsNote}</p>
            )}
          </Block>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-line bg-surface p-7">
            {study.evidence && (
              <dl className="space-y-5 text-sm leading-relaxed">
                {[
                  ["検証方法", study.evidence.basis],
                  ["限界", study.evidence.limitation],
                  ["次に測ること（未計測）", study.evidence.nextMeasure],
                ].map(([label, body]) => (
                  <div key={label}>
                    <dt className="font-medium text-fg">{label}</dt>
                    <dd className="mt-2 text-muted">{body}</dd>
                  </div>
                ))}
              </dl>
            )}
            {study.stack.length > 0 && <div className={study.evidence ? "mt-6 border-t border-line pt-5" : undefined}>
            <h4 className="text-eyebrow font-medium uppercase text-muted">
              使用技術
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
            </div>}
          </div>
        </aside>
      </div>

      {study.evolution && <Evolution data={study.evolution} />}
    </article>
  );
}

/** /works の詳しい取り組み事例。薄緑の面に、事例ごとの白いカードを並べる（TOP・/services と同じ見せ方）。 */
export function CaseStudy() {
  return (
    <SvcSection
      id="case-study"
      eyebrow="事例紹介"
      title="何を課題と捉え、どう設計し、実際にどう使われているか。"
      lead="実運用・Demo・試作品を区別し、設計の判断と確認できている状態、検証の限界を紹介します。"
      tone="surface"
      space="lp"
    >
      <div className="space-y-6 sm:space-y-8">
        {caseStudies.map((study, index) => (
          <CaseStudyArticle key={study.id} study={study} index={index}>
            {study.id === "case-obsidian-ai" ? <KnowledgeFlow /> : null}
          </CaseStudyArticle>
        ))}
      </div>
    </SvcSection>
  );
}

/**
 * トップページ用の事例案内。本文は /works に移したため、旧アンカー
 * （#case-study と各事例のid）をここで受け止め、/works の該当事例へ案内する。
 */
export function CaseStudyIndex() {
  return (
    <Section
      id="case-study"
      eyebrow="事例紹介"
      title="詳しい取り組み事例"
      lead="課題・判断・実装・確認できている状態と検証の限界は、制作物一覧のページに掲載しています。"
    >
      <ol className="border-t border-line">
        {caseStudies.map((study, index) => (
          <li key={study.id} id={study.id} className="border-b border-line">
            <Link
              href={`/works#${study.id}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 py-5 sm:flex sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-base font-bold text-fg group-hover:text-accent [word-break:auto-phrase]">
                {study.title}
              </span>
              <span className="text-xs text-muted">{study.statusLabelJa}</span>
              <span aria-hidden className="col-start-2 row-span-3 row-start-1 self-center text-sm text-accent sm:ml-auto sm:self-auto">
                &rarr;
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}
