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

export default function ServicesPage() {
  return (
    <SvcMotion>
      {/* 1. HERO：濃緑の色面。3領域へのアンカーリンクと初回相談CTAを初画面に収める */}
      <section
        aria-labelledby="services-title"
        className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-14 text-inverse-fg sm:py-20 lg:py-24"
      >
        <div className="absolute inset-0 -z-10 opacity-60">
          <LpDrift />
        </div>
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">SERVICES</p>
          <h1
            id="services-title"
            className="mt-4 max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.16] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]"
          >
            現場の課題に、<br />経験とAIで応える。
          </h1>
          <p className="mt-5 max-w-prose text-sm leading-relaxed text-inverse-fg/85 sm:text-base">
            SES営業16年・採用約10年の現場経験とAI活用を組み合わせ、営業・採用の実行支援、業務改善・小規模制作、人材育成・AI講座まで3つの領域で支援します。
          </p>

          <nav aria-label="サービス領域" className="mt-6">
            <ul className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
              {serviceAreaGroups.map((group) => (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="svc-press flex items-center justify-between gap-3 rounded-card border border-inverse-fg/20 bg-dark/50 px-4 py-3 text-left transition-colors hover:border-gold hover:bg-dark/80"
                  >
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-gold">
                        {group.enTitle}
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-inverse-fg">
                        {group.jaTitle}
                      </span>
                    </span>
                    <span aria-hidden className="shrink-0 text-sm text-accent-on-dark">
                      ↓
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="svc-press inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-bold text-dark sm:text-base"
            >
              初回30分無料で相談する
            </Link>
            <p className="text-xs leading-relaxed text-inverse-fg/75 sm:text-sm">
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
        <div className="space-y-12 sm:space-y-14">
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
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-accent">
                  0{groupIndex + 1} / {group.enTitle}
                </p>
                <h3 className="mt-1 text-xl font-bold leading-snug text-fg sm:text-2xl [word-break:auto-phrase]">
                  {group.jaTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.lead}</p>
              </div>

              <ol className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-6">
                {group.services.map((service, itemIndex) => (
                  <li
                    key={service.anchorId}
                    id={service.anchorId}
                    data-svc-reveal
                    style={delay(itemIndex)}
                    className="svc-card flex scroll-mt-24 flex-col rounded-card border border-line bg-bg p-5 sm:p-6"
                  >
                    {service.legacyAnchorIds?.map((legacyId) => (
                      <span key={legacyId} id={legacyId} className="block scroll-mt-24" aria-hidden />
                    ))}

                    <h4 className="text-lg font-bold leading-snug text-fg sm:text-xl [word-break:auto-phrase]">
                      {service.title}
                    </h4>
                    <p className="mt-2.5 rounded-lg bg-surface px-3.5 py-2.5 text-sm font-medium leading-relaxed text-fg [word-break:auto-phrase]">
                      {service.problem}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-line pt-3.5 text-sm leading-relaxed text-fg">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                          <span className="[word-break:auto-phrase]">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 border-t border-line pt-3.5">
                      <p className="text-xs font-bold text-accent">関連する経験・実績</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                        {service.experience}
                      </p>
                    </div>

                    <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                      {service.relatedLinks.map((link) => (
                        <li key={link.href + link.label}>
                          <Link
                            href={link.href}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-xs font-bold text-accent underline-offset-4 transition-colors hover:border-accent hover:underline"
                          >
                            <span>{link.label}</span>
                            <span aria-hidden>→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </SvcSection>

      {/* 3. 選ばれる理由 */}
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
              className="svc-card rounded-card border border-line bg-surface p-5"
            >
              <p className="font-mono text-2xl font-bold leading-tight text-accent sm:text-[1.75rem]">
                {reason.value}
              </p>
              <h3 className="mt-2 text-base font-bold text-fg">{reason.label}</h3>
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
          {supportFlowSteps.map((step) => (
            <li
              key={step.no}
              className="relative flex items-start gap-4 rounded-card border border-line bg-bg p-5 lg:flex-col lg:items-center lg:text-center"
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

      {/* 5. Human-led AI Workflow（簡潔に維持） */}
      <AiWorkflow compact />

      {/* 6. 契約形態・FAQ */}
      <SvcSection
        id="service-faq"
        eyebrow="TERMS & FAQ"
        title="契約形態・よくある質問"
        lead="ご支援の形と、ご相談前によくいただくご質問をまとめています。"
        space="lp"
      >
        <div id="pricing-terms" data-svc-reveal className="scroll-mt-24 rounded-card border border-line bg-surface p-5 sm:p-7">
          <h3 className="text-h3 font-bold text-fg">契約形態</h3>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {contractTerms.formats.map((item) => (
              <div key={item.name} className="rounded-lg border border-line bg-bg p-4">
                <dt className="text-sm font-bold text-accent">{item.name}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm font-medium leading-relaxed text-fg">
            {contractTerms.freeConsultation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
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

      {/* 7. CTA：濃緑の帯。初回30分無料を明示 */}
      <section
        id="service-contact"
        aria-labelledby="service-contact-title"
        className="lp-on-dark relative isolate overflow-hidden border-t border-gold/40 bg-dark py-16 text-inverse-fg sm:py-24"
      >
        <LpDrift variant="b" />
        <div data-svc-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">CONTACT</p>
          <h2
            id="service-contact-title"
            className="mt-4 max-w-[20ch] text-[clamp(1.875rem,4vw,3.25rem)] font-bold leading-[1.18] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]"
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
              className="svc-press inline-flex items-center justify-center rounded-full bg-gold px-9 py-4 text-base font-bold text-dark"
            >
              無料で相談する
            </Link>
            <p className="text-xs leading-relaxed text-inverse-fg/75 sm:text-sm">
              お見積もりなしに費用は発生しません
            </p>
          </div>
        </div>
      </section>
    </SvcMotion>
  );
}
