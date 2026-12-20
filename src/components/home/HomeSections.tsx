import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { getCaseWorks } from "@/components/sections/SelectedWorks";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { homePricing, homeProblems, homeSampleSlugs, homeStrengths } from "@/content/home";
import { hasVisibleInsights, insightsNavItem } from "@/content/insights";
import { serviceFaq } from "@/content/services";
import {
  businessImpactMetrics,
  contactSteps,
  coreValues,
  proofPoints,
  proofRegistrations,
} from "@/content/site";
import { works } from "@/content/works";

import { CountUp } from "./CountUp";

/**
 * トップページ（LP）の各セクション。文言は content 配下のデータから取り、ここで新しい事実は作らない。
 * 見出し・導入文は、既存のトップ・/services で使っている文言を流用している。
 */

type Tone = "white" | "surface" | "dark";

const toneClass: Record<Tone, string> = {
  white: "bg-bg text-fg",
  surface: "bg-surface text-fg",
  dark: "bg-dark text-inverse-fg",
};

/** 順次表示の遅延。等間隔にせず、後ろほど詰める（全部が揃って動かないように） */
const staggerMs = [0, 70, 130, 180, 220, 250, 270, 290];
const delay = (index: number) =>
  ({ "--lp-delay": `${staggerMs[Math.min(index, staggerMs.length - 1)]}ms` }) as CSSProperties;

function LpSection({
  id,
  tone,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  tone: Tone;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${toneClass[tone]} scroll-mt-16 border-t border-line/70 py-24 sm:py-32`}
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-lp-reveal className="max-w-prose">
          <p className={`text-eyebrow font-medium uppercase ${dark ? "text-gold" : "text-accent"}`}>{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-4 text-h2 font-bold [word-break:auto-phrase]">
            {title}
          </h2>
          {lead && (
            <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-inverse-fg/75" : "text-muted"}`}>
              {lead}
            </p>
          )}
        </header>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** 2. 困りごと */
export function HomeProblems() {
  return (
    <LpSection id="problems" tone="white" eyebrow="お悩み" title="こんな困りごとはありませんか？">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {homeProblems.map((problem, index) => (
          <li key={problem.text} data-lp-reveal style={delay(index)}>
            <div className="lp-card flex h-full flex-col gap-3 border border-line bg-surface p-6">
              <span className="self-start rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
                {problem.tag}
              </span>
              <p className="text-base font-bold leading-relaxed text-fg [word-break:auto-phrase]">{problem.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* 出典：旧トップ「ご相談いただけるサービス」の導入文 */}
      <p data-lp-reveal className="mt-12 flex items-center gap-3 text-base font-bold text-fg sm:text-lg">
        <span aria-hidden className="h-px w-10 shrink-0 bg-gold" />
        <span className="[word-break:auto-phrase]">
          まず今の業務の進め方を伺い、そのうえで何から手を付けるかを一緒に決めます。
        </span>
      </p>
    </LpSection>
  );
}

/** 4. 強み（数字の実績・経験領域・営業実績を含む） */
export function HomeStrengths() {
  const footnotes = proofPoints.filter((point) => point.footnote);
  const impactHighlights = businessImpactMetrics.filter((metric) =>
    ["営業立ち上げ", "打ち合わせ創出"].includes(metric.label),
  );

  return (
    <LpSection id="strengths" tone="dark" eyebrow="強み" title="現場の経験を、仕組みと制作につなげます。">
      {/* 数字の実績（正本：site.ts proofPoints） */}
      <dl className="grid grid-cols-1 divide-y divide-inverse-fg/15 border-y border-inverse-fg/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {proofPoints.map((point, index) => (
          <div key={point.label} data-lp-reveal style={delay(index)} className="flex min-w-0 flex-col py-7 sm:px-8 sm:py-10 sm:first:pl-0">
            <dt className="mt-3 text-sm font-medium text-inverse-fg">{point.label}</dt>
            <dd className="order-first text-[clamp(2.75rem,6vw,4.25rem)] font-bold leading-none tracking-tight text-accent-on-dark">
              <CountUp value={point.value} />
              {point.unit && (
                <span className="ml-0.5 align-super text-[0.45em] font-semibold text-inverse-fg/75">{point.unit}</span>
              )}
              {point.footnote && (
                <a
                  href="#proof-note"
                  aria-label={`※${footnotes.indexOf(point) + 1} の注記へ`}
                  className="ml-1 align-super text-[0.3em] font-medium text-inverse-fg/75 hover:text-inverse-fg"
                >
                  ※{footnotes.indexOf(point) + 1}
                </a>
              )}
            </dd>
            {point.note && <dd className="mt-2 text-xs leading-relaxed text-inverse-fg/75">{point.note}</dd>}
          </div>
        ))}
      </dl>
      <ul className="mt-6 space-y-1">
        {proofRegistrations.map((item) => (
          <li key={item} className="flex gap-2 text-sm font-medium text-inverse-fg">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
            {item}
          </li>
        ))}
      </ul>
      {footnotes.length > 0 && (
        <ul id="proof-note" className="mt-3 scroll-mt-24 space-y-1">
          {footnotes.map((point) => (
            <li key={point.label} className="text-xs leading-relaxed text-inverse-fg/75">
              ※{footnotes.indexOf(point) + 1} {point.footnote}
            </li>
          ))}
        </ul>
      )}

      {/* 4つの強み */}
      <ol className="mt-16 grid gap-4 sm:grid-cols-2">
        {homeStrengths.map((strength, index) => (
          <li key={strength.title} data-lp-reveal style={delay(index)}>
            <div className="lp-card flex h-full gap-5 border border-inverse-fg/15 bg-inverse-fg/[0.04] p-6 sm:p-7">
              <span aria-hidden className="font-mono text-sm font-bold text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-h3 font-bold text-inverse-fg [word-break:auto-phrase]">{strength.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inverse-fg/75 [word-break:auto-phrase]">{strength.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* これまでの経験と専門領域（旧トップの CoreValues）と営業実績（旧トップの BusinessImpactHighlights） */}
      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h3 data-lp-reveal className="text-h3 font-bold text-inverse-fg">これまでの経験と専門領域</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {coreValues.map((value, index) => (
              <li key={value.title} data-lp-reveal style={delay(index)}>
                <Link
                  href={value.href}
                  className="lp-card group flex h-full flex-col border border-inverse-fg/15 bg-inverse-fg/[0.04] p-5 hover:border-gold"
                >
                  <span className="font-bold text-inverse-fg [word-break:auto-phrase]">{value.title}</span>
                  <span className="mt-2 text-xs leading-relaxed text-inverse-fg/75 [word-break:auto-phrase]">{value.body}</span>
                  <span className="mt-auto pt-3 text-xs font-medium text-accent-on-dark group-hover:underline">
                    関連実績を見る <span aria-hidden>&rarr;</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 data-lp-reveal className="text-h3 font-bold text-inverse-fg">営業実績</h3>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {impactHighlights.map((metric, index) => (
              <div key={metric.label} data-lp-reveal style={delay(index)} className="border-l-2 border-gold pl-4">
                <dt className="text-xs font-medium text-inverse-fg/75">{metric.label}</dt>
                <dd className="mt-1 text-xl font-bold text-accent-on-dark sm:text-2xl">{metric.value}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-inverse-fg/75">{metric.description}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/profile#business-impact"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-on-dark hover:underline"
          >
            プロフィール <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>
    </LpSection>
  );
}

/** 5. 進め方（contactSteps は /contact の「問い合わせ後の流れ」と共通） */
export function HomeProcess() {
  return (
    <LpSection id="home-flow" tone="white" eyebrow="進め方" title="相談の流れ">
      <ol data-lp-reveal className="relative grid gap-8 sm:grid-cols-3 sm:gap-6">
        {/* 3つの番号をつなぐ線（装飾）。画面に入ると左から伸びる */}
        <span aria-hidden className="lp-line absolute left-6 right-6 top-6 hidden h-px bg-accent sm:block" />
        {contactSteps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 sm:block">
            <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-bg font-mono text-sm font-bold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="sm:mt-5">
              <h3 className="text-h3 font-bold [word-break:auto-phrase]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </LpSection>
  );
}

/** 6. 料金の考え方（固定料金は書かない） */
export function HomePricing() {
  const items = [homePricing.free, homePricing.quote];
  return (
    <LpSection id="pricing" tone="surface" eyebrow="料金" title="料金の考え方">
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.label} data-lp-reveal style={delay(index)}>
            <div
              className={`lp-card flex h-full flex-col border bg-bg p-7 sm:p-9 ${
                index === 0 ? "border-accent" : "border-line"
              }`}
            >
              <p className="text-sm font-medium text-muted">{item.label}</p>
              <p className="mt-2 text-2xl font-bold text-accent sm:text-3xl [word-break:auto-phrase]">{item.value}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </LpSection>
  );
}

/** 7. 実績・見本（制作見本3件・運用中/試作の制作物・講師登壇への導線）。id="works" は他ページからの /#works リンクの受け皿 */
export function HomeShowcase() {
  const samples = homeSampleSlugs
    .map((slug) => works.find((work) => work.slug === slug))
    .filter((work): work is (typeof works)[number] => Boolean(work));

  return (
    <LpSection
      id="works"
      tone="white"
      eyebrow="実績・見本"
      title="作ったものを、見て確かめられます。"
      lead="制作見本は、いずれも架空の店舗・会社を題材にした見本です（受注実績ではありません）。"
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {samples.map((work, index) => (
          <li key={work.slug} data-lp-reveal style={delay(index)}>
            <Link
              href={`/works#work-${work.slug}`}
              className="lp-card group flex h-full flex-col overflow-hidden border border-line bg-bg hover:border-gold"
            >
              {work.image && (
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
                  <Image
                    src={work.image}
                    alt={work.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="lp-zoom object-cover object-top"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge kind={work.statusKind} label={work.statusLabelJa} />
                  <span className="text-xs text-muted">{work.category}</span>
                </div>
                <h3 className="mt-3 text-h3 font-bold text-fg [word-break:auto-phrase]">{work.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{work.summary}</p>
                <span className="mt-auto pt-4 text-sm font-medium text-accent group-hover:underline">
                  詳しく見る <span aria-hidden>&rarr;</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* 運用中・試作の制作物（旧トップの WorksSummary） */}
      <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <h3 data-lp-reveal className="text-h3 font-bold [word-break:auto-phrase]">
            営業・採用の課題を、運用と試作で具体化。
          </h3>
          <ol className="mt-5 grid gap-3">
            {getCaseWorks().map((work, index) => (
              <li key={work.slug} data-lp-reveal style={delay(index)}>
                <Link
                  href={`/works#work-${work.slug}`}
                  className="lp-card group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border border-line bg-bg px-5 py-4 hover:border-gold sm:flex sm:items-baseline sm:gap-5"
                >
                  <span className="font-mono text-xs text-muted">事例 {work.caseNo}</span>
                  <span className="text-base font-bold text-fg group-hover:text-accent [word-break:auto-phrase]">
                    {work.title}
                  </span>
                  <StatusBadge kind={work.statusKind} label={work.statusLabelJa} />
                  <span aria-hidden className="col-start-2 row-span-3 row-start-1 self-center text-sm text-accent sm:ml-auto sm:self-auto">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <Link
            href="/works"
            className="lp-cta mt-6 inline-flex items-center gap-2 rounded-full border border-fg/20 bg-bg px-5 py-3 text-sm font-medium text-fg hover:border-fg/50"
          >
            すべての制作物と事例を見る <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        {/* 講師・登壇（登録は実施実績ではないため「登録済み」と明記する） */}
        <div data-lp-reveal>
          <h3 className="text-h3 font-bold">講師・登壇</h3>
          <div className="lp-card mt-5 border border-line bg-surface p-6">
            <p className="text-sm leading-relaxed text-muted">
              生成AI研修・SES営業研修などの登壇記録と、講師チームへの登録状況を掲載しています。
            </p>
            <ul className="mt-4 space-y-2">
              {proofRegistrations.map((item) => (
                <li key={item} className="flex flex-wrap items-center gap-2 text-sm font-medium text-fg">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">登録済み</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/profile#speaking"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              講師・登壇の記録を見る <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </LpSection>
  );
}

/** 8. よくある質問（/services と同じ serviceFaq） */
export function HomeFaq() {
  return (
    <LpSection id="home-faq" tone="surface" eyebrow="よくある質問" title="ご相談の前に">
      <div data-lp-reveal>
        <FaqAccordion items={serviceFaq} />
      </div>
    </LpSection>
  );
}

/** 9. CTA 帯（旧トップの HomePageLinks と同じ文言・リンク） */
const basePageLinks = [
  { href: "/services", label: "サービス" },
  { href: "/works", label: "実績" },
  { href: "/profile", label: "プロフィール" },
];

export function HomeCta() {
  const pageLinks = hasVisibleInsights()
    ? [...basePageLinks.slice(0, 2), { ...insightsNavItem }, ...basePageLinks.slice(2)]
    : basePageLinks;
  return (
    <section
      id="home-contact"
      aria-labelledby="home-contact-title"
      className="relative isolate overflow-hidden bg-dark py-24 text-inverse-fg sm:py-32"
    >
      <span aria-hidden className="lp-shape absolute -right-16 -top-16 -z-10 size-64 rounded-full" />
      <span
        aria-hidden
        className="lp-shape absolute -bottom-10 right-[20%] -z-10 hidden size-28 rounded-2xl sm:block"
        style={{ "--lp-float-duration": "10s", "--lp-float-delay": "-3s" } as CSSProperties}
      />
      <div data-lp-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="text-eyebrow font-medium uppercase text-gold">お問い合わせ</p>
        <h2 id="home-contact-title" className="mt-4 max-w-prose text-h2 font-bold [word-break:auto-phrase]">
          まずは、課題整理からご相談ください。
        </h2>
        <p className="mt-5 max-w-prose text-base leading-relaxed text-inverse-fg/75 sm:text-lg">
          「何をAI化すべきか分からない」「ツールにするべきか判断できない」といった段階でも構いません。
        </p>
        <div className="mt-10 flex flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
          <Link
            href="/contact"
            className="lp-cta inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-bold text-dark"
          >
            相談する
          </Link>
          <nav aria-label="各ページへ">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {pageLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-medium text-inverse-fg decoration-gold decoration-2 underline-offset-[6px] hover:underline"
                  >
                    {item.label} <span aria-hidden>&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
