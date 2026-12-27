import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { LpDrift } from "@/components/home/LpDrift";
import { AiWorkflow } from "@/components/sections/AiWorkflow";
import { SvcMotion } from "@/components/services/SvcMotion";
import { SvcSection } from "@/components/services/SvcSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  contractTerms,
  serviceAreaGroups,
  serviceFaq,
  supportFlowSteps,
  whyChooseReasons,
} from "@/content/services";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

const title = "営業・採用のAI活用・業務改善支援｜SATOCHAN Works";
const description =
  "SES営業・採用の現場経験とAI活用をもとに、営業・採用・事業支援、AI導入・業務改善、Webサイト・LP制作、営業研修・生成AI講座まで対応しています。初回30分無料でご相談いただけます。";
const siteUrl = getSiteUrl();

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/services" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/services" })),
  };
}

const delay = (index: number) => ({ "--svc-delay": `${Math.min(index, 3) * 60}ms` }) as CSSProperties;

/**
 * HERO内 3領域アンカーカードの段階配色（既存パレット内：白 → 明るい緑 → Verdy Green）。
 * 文字・矢印はすべて各背景で WCAG AA 以上を満たす組み合わせとする。
 */
const anchorCardTone = [
  {
    card: "bg-bg text-fg border-line",
    en: "text-accent",
    arrow: "text-accent",
  },
  {
    card: "bg-accent-on-dark text-dark border-accent-on-dark",
    en: "text-dark/80",
    arrow: "text-dark",
  },
  {
    card: "bg-accent text-inverse-fg border-inverse-fg/20 lp-on-dark",
    en: "text-accent-on-dark",
    arrow: "text-gold",
  },
] as const;

/**
 * 6サービスカードの段階配色（既存パレット内：白・明るい緑・Verdy Green・濃緑）。
 * 2列配置で隣り合うカードにコントラストを付け、視覚的なリズムを作る。
 */
const serviceCardTones = [
  // 01: 白（Verdy Green の上部アクセント）
  {
    card: "bg-bg text-fg border border-line border-t-4 border-t-accent",
    num: "text-accent",
    problem: "bg-surface text-fg",
    body: "text-muted",
    rule: "border-line",
    dot: "bg-gold",
    label: "text-accent",
    exp: "text-muted",
    chip: "border-line bg-surface text-accent hover:border-accent",
  },
  // 02: 明るい緑
  {
    card: "bg-accent-on-dark text-dark border border-dark/10",
    num: "text-dark",
    problem: "bg-bg/70 text-dark",
    body: "text-dark/85",
    rule: "border-dark/20",
    dot: "bg-dark",
    label: "text-dark",
    exp: "text-dark/80",
    chip: "border-dark/25 bg-bg/75 text-dark hover:border-dark",
  },
  // 03: Verdy Green
  {
    card: "bg-accent text-inverse-fg border border-inverse-fg/15 lp-on-dark",
    num: "text-accent-on-dark",
    problem: "bg-dark/35 text-inverse-fg",
    body: "text-inverse-fg/90",
    rule: "border-inverse-fg/25",
    dot: "bg-gold",
    label: "text-accent-on-dark",
    exp: "text-inverse-fg/85",
    chip: "border-inverse-fg/30 bg-dark/30 text-inverse-fg hover:border-gold",
  },
  // 04: 白（ゴールドの上部アクセント）
  {
    card: "bg-bg text-fg border border-line border-t-4 border-t-gold",
    num: "text-accent",
    problem: "bg-surface text-fg",
    body: "text-muted",
    rule: "border-line",
    dot: "bg-gold",
    label: "text-accent",
    exp: "text-muted",
    chip: "border-line bg-surface text-accent hover:border-accent",
  },
  // 05: 明るい緑
  {
    card: "bg-accent-on-dark text-dark border border-dark/10",
    num: "text-dark",
    problem: "bg-bg/70 text-dark",
    body: "text-dark/85",
    rule: "border-dark/20",
    dot: "bg-dark",
    label: "text-dark",
    exp: "text-dark/80",
    chip: "border-dark/25 bg-bg/75 text-dark hover:border-dark",
  },
  // 06: 濃緑
  {
    card: "bg-dark text-inverse-fg border border-gold/30 lp-on-dark",
    num: "text-gold",
    problem: "bg-inverse-fg/10 text-inverse-fg",
    body: "text-inverse-fg/85",
    rule: "border-inverse-fg/20",
    dot: "bg-gold",
    label: "text-gold",
    exp: "text-inverse-fg/80",
    chip: "border-inverse-fg/25 bg-inverse-fg/10 text-accent-on-dark hover:border-gold",
  },
] as const;

/**
 * 選ばれる理由の数値を、文言を変えずに主数字だけ大きく目立たせて表示する。
 * 例：「9回・延べ306名」→「9回・延べ」＋大きな「306」＋「名」
 */
function HighlightMetric({ value }: { value: string }) {
  const match = value.match(/^(.*?)(\d+)(\D*)$/);
  if (!match) {
    return (
      <span className="font-mono text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-none tracking-[-0.03em] text-accent">
        {value}
      </span>
    );
  }
  const [, prefix, digits, suffix] = match;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1 leading-none">
      {prefix && (
        <span className="text-sm font-bold tracking-normal text-accent sm:text-base">
          {prefix}
        </span>
      )}
      <span className="inline-flex items-baseline whitespace-nowrap">
        <span
          data-svc-count={digits}
          className="font-mono text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-accent"
        >
          {digits}
        </span>
        {suffix && (
          <span className="ml-0.5 text-base font-bold text-accent sm:text-lg">
            {suffix}
          </span>
        )}
      </span>
    </span>
  );
}

export default function ServicesPage() {
  let serviceSeq = 0;

  return (
    <SvcMotion>
      {/* 1. HERO：濃緑＋動きのある背景（金のライン・リング・ドット・緑の光）＋3領域段階色アンカーカード */}
      <section
        aria-labelledby="services-title"
        className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-14 text-inverse-fg sm:py-20 lg:py-24"
      >
        <LpDrift variant="a" />

        {/* 背面の装飾輪郭文字（TOP の HomeHero と同系統の奥行き表現） */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] -z-10 select-none overflow-hidden">
          <p className="lp-outline mx-auto max-w-page whitespace-nowrap px-5 text-right font-mono text-[clamp(3.75rem,11vw,9.5rem)] font-bold leading-none tracking-tight sm:px-8">
            SERVICES
          </p>
        </div>

        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">SERVICES</p>
          <h1
            id="services-title"
            className="mt-4 max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.12] tracking-[-0.025em] [text-wrap:balance] [word-break:auto-phrase]"
          >
            現場の課題に、<br />経験とAIで応える。
          </h1>
          <span aria-hidden className="mt-5 block h-0.5 w-20 bg-gold" />
          <p className="mt-5 max-w-prose text-sm leading-relaxed text-inverse-fg/85 sm:text-base">
            SES営業16年・採用約10年の現場経験とAI活用を組み合わせ、営業・採用の実行支援、業務改善・小規模制作、人材育成・AI講座まで3つの領域で支援します。
          </p>

          <nav aria-label="サービス領域" className="mt-6">
            <ul className="grid gap-2.5 sm:grid-cols-3 sm:gap-3.5">
              {serviceAreaGroups.map((group, index) => {
                const tone = anchorCardTone[index % anchorCardTone.length];
                return (
                  <li key={group.id}>
                    <a
                      href={`#${group.id}`}
                      className={`svc-card svc-press flex items-center justify-between gap-3 rounded-card border px-4 py-3.5 text-left ${tone.card}`}
                    >
                      <span className="min-w-0">
                        <span className={`block font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] ${tone.en}`}>
                          {group.enTitle}
                        </span>
                        <span className="mt-0.5 block text-sm font-bold">
                          {group.jaTitle}
                        </span>
                      </span>
                      <span aria-hidden className={`shrink-0 text-base font-bold ${tone.arrow}`}>
                        ↓
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="svc-press inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-dark shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-gold)_55%,transparent)] sm:text-base"
            >
              初回30分無料で相談する
            </Link>
            <p className="text-xs leading-relaxed text-inverse-fg/80 sm:text-sm">
              見積もりなしに費用は発生しません
            </p>
          </div>
        </div>
      </section>

      {/* 2. SERVICES：3領域・6サービス */}
      <SvcSection
        id="service-areas"
        eyebrow="SERVICES"
        title="3つの領域・6つのサービス"
        lead="現場の困りごとを起点に、営業・採用の実行支援からAI活用・制作・育成まで一貫して対応します。"
        tone="surface"
        space="lp"
      >
        <div className="space-y-12 sm:space-y-16">
          {serviceAreaGroups.map((group, groupIndex) => (
            <div
              key={group.id}
              id={group.id}
              className="scroll-mt-24"
            >
              {group.legacyAnchorId && (
                <span id={group.legacyAnchorId} className="block scroll-mt-24" aria-hidden />
              )}

              <div data-svc-reveal className="border-l-4 border-gold pl-4 sm:pl-5">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  0{groupIndex + 1} / {group.enTitle}
                </p>
                <h3 className="mt-1 text-[clamp(1.375rem,2.4vw,1.875rem)] font-bold leading-snug text-fg [word-break:auto-phrase]">
                  {group.jaTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.lead}</p>
                <span aria-hidden className="svc-line svc-line-x mt-3 block h-0.5 w-16 bg-gold" />
              </div>

              <ol className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-6">
                {group.services.map((service, itemIndex) => {
                  const seq = serviceSeq++;
                  const tone = serviceCardTones[seq % serviceCardTones.length];
                  return (
                    <li
                      key={service.anchorId}
                      id={service.anchorId}
                      data-svc-reveal
                      style={delay(itemIndex)}
                      className={`svc-card flex min-w-0 scroll-mt-24 flex-col rounded-card p-5 sm:p-6 ${tone.card}`}
                    >
                      {service.legacyAnchorIds?.map((legacyId) => (
                        <span key={legacyId} id={legacyId} className="block scroll-mt-24" aria-hidden />
                      ))}

                      <div className="flex min-w-0 items-start justify-between gap-3 sm:gap-4">
                        <h4 className="min-w-0 break-words text-lg font-bold leading-snug sm:text-xl [word-break:auto-phrase]">
                          {service.title}
                        </h4>
                        <span
                          aria-hidden
                          className={`shrink-0 font-mono text-[clamp(1.75rem,3.4vw,3rem)] font-bold leading-none tracking-tighter ${tone.num}`}
                        >
                          {String(seq + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className={`mt-3 rounded-lg px-3.5 py-2.5 text-sm font-medium leading-relaxed [word-break:auto-phrase] ${tone.problem}`}>
                        {service.problem}
                      </p>
                      <p className={`mt-3 text-sm leading-relaxed ${tone.body}`}>
                        {service.description}
                      </p>

                      <ul className={`mt-4 space-y-1.5 border-t pt-3.5 text-sm leading-relaxed ${tone.rule}`}>
                        {service.highlights.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span aria-hidden className={`mt-2 size-1.5 shrink-0 rounded-full ${tone.dot}`} />
                            <span className="[word-break:auto-phrase]">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={`mt-4 border-t pt-3.5 ${tone.rule}`}>
                        <p className={`text-xs font-bold ${tone.label}`}>関連する経験・実績</p>
                        <p className={`mt-1 whitespace-pre-line text-xs leading-relaxed [word-break:auto-phrase] ${tone.exp}`}>
                          {service.experience}
                        </p>
                      </div>

                      <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                        {service.relatedLinks.map((link) => (
                          <li key={link.href + link.label}>
                            <Link
                              href={link.href}
                              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold underline-offset-4 transition-colors hover:underline ${tone.chip}`}
                            >
                              <span>{link.label}</span>
                              <span aria-hidden>→</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </SvcSection>

      {/* 3. 選ばれる理由：大きな数字＋カウントアップ */}
      <SvcSection
        id="why-choose"
        eyebrow="WHY CHOOSE"
        title="選ばれる理由"
        lead="現場での営業・採用経験と、自ら作って運用してきた実績を土台に支援します。"
        space="lp"
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseReasons.map((reason, index) => (
            <li
              key={reason.label}
              data-svc-reveal
              style={delay(index)}
              className={`svc-card flex flex-col rounded-card border border-line border-t-4 bg-surface p-5 sm:p-6 ${index % 2 === 0 ? "border-t-accent" : "border-t-gold"}`}
            >
              <p>
                <HighlightMetric value={reason.value} />
              </p>
              <h3 className="mt-3 text-base font-bold text-fg">{reason.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                {reason.detail}
              </p>
            </li>
          ))}
        </ol>
      </SvcSection>

      {/* 4. 支援の進め方（既存の進め方3セクションを統合） */}
      <SvcSection
        id="service-process"
        eyebrow="PROCESS"
        title="支援の進め方"
        lead="いきなりツールや施策を入れるのではなく、現状の課題整理から段階的に進めます。"
        tone="surface"
        space="lp"
      >
        <ol data-svc-reveal className="relative grid gap-5 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="svc-line svc-line-x absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-gold lg:block"
          />
          {supportFlowSteps.map((step, index) => (
            <li
              key={step.no}
              data-svc-reveal
              style={delay(index)}
              className="svc-card relative flex items-start gap-4 rounded-card border border-line bg-bg p-5 lg:flex-col lg:items-center lg:text-center"
            >
              <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-bg font-mono text-lg font-bold text-accent">
                {step.no}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-fg lg:mt-1">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </SvcSection>

      {/* 5. Human-led AI Workflow（簡潔に維持・スクロール表示を付与） */}
      <div data-svc-reveal>
        <AiWorkflow compact />
      </div>

      {/* 6. 契約形態・FAQ */}
      <SvcSection
        id="service-faq"
        eyebrow="TERMS & FAQ"
        title="契約形態・よくある質問"
        lead="ご支援の形と、ご相談前によくいただくご質問をまとめています。"
        space="lp"
      >
        <div
          id="pricing-terms"
          data-svc-reveal
          className="scroll-mt-24 rounded-card border border-line border-l-4 border-l-gold bg-surface p-5 sm:p-7"
        >
          <h3 className="text-h3 font-bold text-fg">契約形態</h3>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {contractTerms.formats.map((item, index) => (
              <div
                key={item.name}
                data-svc-reveal
                style={delay(index)}
                className="svc-card rounded-lg border border-line border-t-2 border-t-accent bg-bg p-4"
              >
                <dt className="text-sm font-bold text-accent">{item.name}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 rounded-lg bg-dark px-4 py-3 text-sm font-bold leading-relaxed text-inverse-fg">
            {contractTerms.freeConsultation}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            ※ {contractTerms.conflictNotice}
          </p>
        </div>

        <div data-svc-reveal className="mt-8 sm:mt-10">
          <h3 className="text-h3 font-bold text-fg">よくある質問</h3>
          <div className="mt-4">
            <FaqAccordion items={serviceFaq} />
          </div>
        </div>
      </SvcSection>

      {/* 7. CTA：濃緑の帯＋動きのある背景（LpDrift）＋初回30分無料 */}
      <section
        id="service-contact"
        aria-labelledby="service-contact-title"
        className="lp-on-dark relative isolate overflow-hidden border-t-2 border-gold/50 bg-dark py-16 text-inverse-fg sm:py-24"
      >
        <LpDrift variant="b" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[6%] -z-10 select-none overflow-hidden">
          <p className="lp-outline mx-auto max-w-page whitespace-nowrap px-5 text-right font-mono text-[clamp(3.25rem,10vw,8.5rem)] font-bold leading-none tracking-tight sm:px-8">
            CONTACT
          </p>
        </div>
        <div data-svc-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">CONTACT</p>
          <h2
            id="service-contact-title"
            className="mt-4 max-w-[20ch] text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.15] tracking-[-0.025em] [text-wrap:balance] [word-break:auto-phrase]"
          >
            まずは課題をお聞かせください。
          </h2>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-inverse-fg/85 sm:text-base">
            初回30分のご相談は無料です。「何から始めればよいか分からない」「AIを使うべきか判断できない」という段階でも、現状整理から一緒に考えます。
          </p>
          <span aria-hidden className="svc-line svc-line-x mt-7 block h-0.5 w-full bg-gold" />
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="svc-press inline-flex items-center justify-center rounded-full bg-gold px-9 py-4 text-base font-bold text-dark shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--color-gold)_55%,transparent)]"
            >
              無料で相談する
            </Link>
            <p className="text-xs leading-relaxed text-inverse-fg/80 sm:text-sm">
              お見積もりなしに費用は発生しません
            </p>
          </div>
        </div>
      </section>
    </SvcMotion>
  );
}
