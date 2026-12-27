import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { LpDrift } from "@/components/home/LpDrift";
import { AiWorkflow } from "@/components/sections/AiWorkflow";
import { SvcMotion } from "@/components/services/SvcMotion";
import { SvcSection } from "@/components/services/SvcSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  featuredServices,
  formatServiceNumber,
  otherConsultation,
  otherConsultationAnchorId,
  otherServices,
  serviceFaq,
  supportProcess,
  useCaseCategories,
  type Service,
} from "@/content/services";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

const title = "営業・採用のAI活用・業務改善支援｜SATOCHAN Works";
const description =
  "SES営業・採用の現場経験をもとに、AI活用、業務フロー整理、営業・採用業務の仕組み化、小規模な業務ツール試作について個人でのご相談・協業を受け付けています。";
const siteUrl = getSiteUrl();

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/services" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/services" })),
  };
}

/**
 * サービスカードの色の段階（TOP のサービスパネルと同じ並び：白 → 明るい緑 → Verdy Green → 濃緑）。
 * 文字色は各面で WCAG AA を満たす組み合わせだけを使う。
 */
const cardTone = [
  { card: "bg-bg text-fg", sub: "text-muted", label: "text-accent", rule: "border-line", num: "text-accent", link: "text-accent" },
  { card: "bg-accent-on-dark text-dark", sub: "text-dark/80", label: "text-dark", rule: "border-dark/20", num: "text-dark", link: "text-dark" },
  { card: "bg-accent text-inverse-fg", sub: "text-inverse-fg", label: "text-inverse-fg", rule: "border-inverse-fg/30", num: "text-accent-on-dark", link: "text-inverse-fg" },
  { card: "bg-dark text-inverse-fg", sub: "text-inverse-fg/80", label: "text-gold", rule: "border-inverse-fg/20", num: "text-gold", link: "text-accent-on-dark" },
] as const;

/** 番号なし（その他のご相談）のカードは白の面に統一する */
const plainTone = cardTone[0];

const delay = (index: number) => ({ "--svc-delay": `${Math.min(index, 3) * 60}ms` }) as CSSProperties;

/**
 * サービスの一覧。アンカー（#service-XX）は services.ts の no を使い、画面の番号は表示順から作る。
 * 番号ありはTOPのサービスパネルと同じ決まり（大きな番号・色の段階・影・角丸・ホバーの浮き上がり）。
 * 関連実績は TOP の根拠チップと同じ形のチップで見せる（文言は既存のまま）。
 */
function ServiceList({
  services,
  numbered = false,
}: {
  services: Service[];
  numbered?: boolean;
}) {
  return (
    <ol className="grid gap-5 sm:gap-6">
      {services.map((service, index) => {
        const tone = numbered ? cardTone[index % cardTone.length] : plainTone;
        const dark = numbered && index % cardTone.length >= 2;
        return (
          <li
            key={service.no}
            id={`service-${service.no}`}
            data-svc-reveal
            style={delay(index)}
            className={`svc-card scroll-mt-24 rounded-card ${tone.card} ${numbered ? "" : "border border-line"} ${dark ? "lp-on-dark" : ""} grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:p-10`}
          >
            <div>
              {numbered && (
                <span className={`block font-mono text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-tighter ${tone.num}`}>
                  {formatServiceNumber(index)}
                </span>
              )}
              <h3 className={`${numbered ? "mt-4" : ""} text-[clamp(1.375rem,2.2vw,1.875rem)] font-bold leading-tight [word-break:auto-phrase]`}>
                {service.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed sm:text-base">{service.problem}</p>
            </div>
            <div>
              <p className={`text-sm leading-relaxed ${tone.sub}`}>{service.support}</p>

              <div className={`mt-5 border-t pt-4 ${tone.rule}`}>
                <span className={`font-mono text-xs font-bold ${tone.label}`}>目指す状態</span>
                <p className="mt-1 text-sm font-medium leading-relaxed [word-break:auto-phrase]">{service.after}</p>
              </div>

              <div className="mt-4">
                <span className={`font-mono text-xs font-bold ${tone.label}`}>成果物の例</span>
                <p className={`mt-1 text-xs leading-relaxed ${tone.sub}`}>範囲はご相談内容に応じて決めます</p>
                <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
                  {service.deliverables.map((item) => (
                    <li key={item} className="[word-break:auto-phrase]">{item}</li>
                  ))}
                </ul>
              </div>

              {service.principle && (
                <p className={`mt-3 text-xs leading-relaxed ${tone.sub} [word-break:auto-phrase]`}>{service.principle}</p>
              )}

              {service.examples.length > 0 && (
                <ul className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm ${tone.rule}`}>
                  {service.examples.map((example) => <li key={example}>{example}</li>)}
                </ul>
              )}
              <div className="mt-5">
                <span className={`font-mono text-xs font-bold ${tone.label}`}>関連実績</span>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {service.relatedWorks.map((work) => (
                    <li key={work.name} className={`rounded-2xl border px-3 py-1.5 text-xs leading-relaxed ${tone.rule} [word-break:auto-phrase]`}>
                      <Link href={work.href ?? "/works"} className={`font-bold underline-offset-4 hover:underline ${tone.link}`}>
                        {work.name}
                      </Link>
                      {work.reason && (
                        <>
                          <span className={`mx-1.5 ${tone.sub}`} aria-hidden>/</span>
                          <span className={tone.sub}>{work.reason}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function ServicesPage() {
  return (
    <SvcMotion>
      {/* ページヘッダー：濃緑の色面。背景で TOP と同じ金色の線を弱く漂わせる */}
      <section aria-labelledby="services-title" className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-20 text-inverse-fg sm:py-28 lg:py-32">
        <div className="absolute inset-0 -z-10 opacity-60">
          <LpDrift />
        </div>
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">サービス／相談</p>
          <h1 id="services-title" className="mt-5 max-w-[19ch] text-[clamp(2.125rem,4.2vw,3.75rem)] font-bold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]">
            現場業務の整理から、<br />AI活用・仕組み化・小さな実装まで。
          </h1>
          <p className="mt-7 max-w-prose text-base leading-loose text-inverse-fg/85 sm:text-lg">
            営業・採用などの実務課題を整理し、AIを使える工程、人が判断する工程、仕組みにした方がよい工程を切り分けます。必要な場合は、小さな業務ツールの試作まで対応します。
          </p>
          <p className="mt-6 text-sm leading-relaxed text-inverse-fg/80">個人でのご相談・協業についてご案内しています。</p>
        </div>
      </section>

      <SvcSection
        id="service-areas"
        eyebrow="サービス"
        title="ご相談いただけるサービス"
        lead="困りごとを起点に、現場で続けられる形を考えます。"
        tone="surface"
      >
        <ServiceList services={featuredServices} numbered />

        <div data-svc-reveal className="mt-8 rounded-card border-l-4 border-gold bg-bg p-6 sm:p-8">
          <h3 className="text-h3 font-bold">研修・勉強会のご相談にも対応しています。</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">SES営業、生成AI活用、業務でのAI利用をテーマに、実務で使える形で共有します。</p>
          <Link href="/profile#speaking" className="mt-4 inline-flex text-sm font-bold text-accent hover:text-accent-hover hover:underline">
            登壇実績を見る →
          </Link>
        </div>
      </SvcSection>

      <SvcSection
        id={otherConsultationAnchorId}
        eyebrow="その他の相談"
        title="その他のご相談"
      >
        <div data-svc-reveal className="max-w-prose border-l-2 border-gold pl-5">
          <h3 className="text-h3 font-bold [word-break:auto-phrase]">{otherConsultation.heading}</h3>
          {otherConsultation.paragraphs.map((text) => (
            <p key={text} className="mt-3 text-sm leading-relaxed text-fg">{text}</p>
          ))}
          <p className="mt-3 text-xs leading-relaxed text-muted">{otherConsultation.note}</p>
        </div>
        <div className="mt-10">
          <ServiceList services={otherServices} />
        </div>
      </SvcSection>

      <SvcSection
        id="use-cases"
        eyebrow="活用事例"
        title="業務のこんな場面から、改善できます。"
        lead="「AIを導入したい」から考えるのではなく、日々の業務で手間や属人化が起きている場面から整理します。"
        tone="surface"
      >
        <ol className="grid gap-5 sm:grid-cols-2">
          {useCaseCategories.map((category, index) => (
            <li key={category.no} data-svc-reveal style={delay(index)} className="svc-card rounded-card border border-line bg-bg p-6 sm:p-7">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold leading-none text-accent">{category.no}</span>
                <h3 className="text-h3 font-bold [word-break:auto-phrase]">{category.title}</h3>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm leading-normal text-muted">
                {category.cases.map((useCase) => (
                  <li key={useCase} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    <span className="[word-break:auto-phrase]">{useCase}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </SvcSection>

      <SvcSection
        id="service-process"
        title="進め方"
        note="お客様との仕事の進め方です。"
        lead="いきなりツールを作るのではなく、現場の状況を整理するところから始めます。"
      >
        {/* TOP の進め方と同じく、段階を金色の線がつなぐ（PC は横、スマホは縦） */}
        <ol data-svc-reveal className="relative grid gap-6 pl-0 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden className="svc-line svc-line-x absolute left-[10%] right-[10%] top-8 hidden h-0.5 bg-gold lg:block" />
          <span aria-hidden className="svc-line svc-line-y absolute bottom-8 left-8 top-8 w-0.5 bg-gold lg:hidden" />
          {supportProcess.map((step, index) => (
            <li key={step} className="relative flex items-center gap-5 lg:flex-col lg:text-center">
              <span className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-bg font-mono text-xl font-bold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 font-bold lg:mt-4">{step}</h3>
            </li>
          ))}
        </ol>
      </SvcSection>

      <AiWorkflow />

      {/* CTA：TOP の最終 CTA と同じ濃緑の帯。背景で金色の線が漂い、金色の線で締める */}
      <section
        id="service-contact"
        aria-labelledby="service-contact-title"
        className="lp-on-dark relative isolate overflow-hidden border-t border-gold/40 bg-dark py-20 text-inverse-fg sm:py-28 lg:py-32"
      >
        <LpDrift variant="b" />
        <div data-svc-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">お問い合わせ</p>
          <h2 id="service-contact-title" className="mt-4 max-w-[20ch] text-[clamp(1.875rem,4.2vw,3.5rem)] font-bold leading-[1.18] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]">
            まずは、課題整理からご相談ください。
          </h2>
          <p className="mt-5 max-w-prose text-base leading-relaxed text-inverse-fg/80 sm:text-lg">
            「何をAI化すべきか分からない」「ツールにするべきか判断できない」といった段階でも構いません。
          </p>
          <span aria-hidden className="svc-line svc-line-x mt-8 block h-0.5 w-full bg-gold" />
          <Link href="/contact" className="svc-press mt-8 inline-flex items-center justify-center rounded-full bg-gold px-9 py-4 text-base font-bold text-dark">
            相談する
          </Link>
        </div>
      </section>

      {/* FAQ：TOP と同じく、見出しを左・質問を右に置く */}
      <section id="service-faq" aria-labelledby="service-faq-title" className="border-t border-line/70 bg-bg py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid w-full max-w-page gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <header data-svc-reveal>
            <h2 id="service-faq-title" className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [text-wrap:balance]">
              よくある質問
            </h2>
          </header>
          <div data-svc-reveal>
            <FaqAccordion items={serviceFaq} />
          </div>
        </div>
      </section>
    </SvcMotion>
  );
}
