import Link from "next/link";
import type { CSSProperties } from "react";

import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { homeFaq, homeFinal, homePricing, homeProblems, homeProblemsClosing, homeProcessBadges } from "@/content/home";
import { hasVisibleInsights, insightsNavItem } from "@/content/insights";
import { businessProfile, contactSteps, navItems, proofPoints, proofRegistrations } from "@/content/site";

import { CountUp } from "./CountUp";
import { LpDrift } from "./LpDrift";

/**
 * トップページ（LP）の各セクション（ヒーロー・解決の流れ・できること・実績は別ファイル）。
 * 文言は content/home.ts と既存の content から取り、ここで新しい事実は作らない。
 */

const line = (index: number) => ({ "--lp-line": index }) as CSSProperties;
/** 順次表示のずらし。40ms 間隔で、3つ目以降は積み上げない（待たせない） */
const delay = (index: number) => ({ "--lp-delay": `${Math.min(index, 2) * 40}ms` }) as CSSProperties;

/** セクション見出しの大きさ（全セクション共通） */
const sectionTitle = "mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]";

/** 見出し（行ごとのマスク表示） */
function MaskTitle({ id, lines, className }: { id: string; lines: string[]; className: string }) {
  return (
    <h2 id={id} className={className}>
      {lines.map((text, index) => (
        <span key={text} className="lp-mask" style={line(index)}>
          <span>{text}</span>
        </span>
      ))}
    </h2>
  );
}

/** 付箋の静止時の角度（小さく傾けるだけ。動きを止めても付箋に見える） */
const noteTilts = [-1.6, 1.2, -0.8, 1.6, -1.2, 0.8];

/**
 * 4-2 困りごと（白）：付箋のような短文カード6枚と、Verdy Green に反転した締めの1枚。
 * スマート調整の大きさに合わせ、カードは低く・文字は一段小さく置く。傾きは内側の <p> に付け、順次表示の動きと分ける。
 */
export function HomeProblems() {
  return (
    <section id="problems" aria-labelledby="problems-title" className="border-t border-line/70 bg-bg py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <header data-lp-reveal className="lp-mask-host">
          <p className="text-eyebrow font-medium uppercase text-accent">お悩み</p>
          <MaskTitle id="problems-title" lines={["こんなところで、", "仕事が止まっていませんか？"]} className={sectionTitle} />
        </header>
        <ul className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {homeProblems.map((text, index) => (
            <li key={text} data-lp-reveal style={delay(index)}>
              <p
                className="flex min-h-24 items-end rounded-card border border-line bg-surface p-5 text-base font-bold leading-snug text-fg shadow-[0_8px_20px_-14px_color-mix(in_srgb,var(--color-dark)_40%,transparent)] sm:min-h-28 sm:text-lg [word-break:auto-phrase]"
                style={{ transform: `rotate(${noteTilts[index]}deg)` }}
              >
                {text}
              </p>
            </li>
          ))}
          <li data-lp-reveal className="sm:col-span-2" style={delay(homeProblems.length)}>
            <p className="flex min-h-24 items-end rounded-card bg-accent p-5 text-xl font-bold leading-snug text-inverse-fg sm:min-h-28 sm:text-2xl [word-break:auto-phrase]">
              {homeProblemsClosing}
              <span aria-hidden className="ml-3 text-accent-on-dark">&rarr;</span>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

/** 4-4 強み：数字の帯だけを置く（正本：site.ts proofPoints）。PC は3列、スマホは縦に並べる */
export function HomeStrengths() {
  const footnotes = proofPoints.filter((point) => point.footnote);
  return (
    <section id="strengths" aria-labelledby="strengths-title" className="border-t border-line/70 bg-surface py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <header data-lp-reveal className="lp-mask-host">
          <p className="text-eyebrow font-medium uppercase text-accent">強み</p>
          <MaskTitle id="strengths-title" lines={["現場の数字が、", "土台です。"]} className={sectionTitle} />
        </header>

        <dl className="mt-8 grid divide-y divide-accent/20 border-y border-accent/20 sm:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {proofPoints.map((point, index) => (
            <div key={point.label} data-lp-reveal style={delay(index)} className="flex items-end justify-between gap-4 py-5 md:flex-col md:items-start md:justify-end md:px-6 md:py-8 md:first:pl-0">
              <dt className="order-last pb-1 text-right text-sm font-bold text-fg sm:text-base md:pb-0 md:text-left">
                {point.label}
                {point.footnote && (
                  <a href="#proof-note" aria-label={`※${footnotes.indexOf(point) + 1} の注記へ`} className="ml-1 text-xs font-medium text-muted underline underline-offset-4">
                    ※{footnotes.indexOf(point) + 1}
                  </a>
                )}
              </dt>
              <dd className="whitespace-nowrap text-[clamp(3rem,6.4vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.04em] text-accent">
                <CountUp value={point.value} />
                {point.unit && <span className="ml-1 text-[0.4em] tracking-normal text-accent">{point.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>

        {/* 講師チーム登録は実施実績ではないため、小さな注記1行に留める */}
        {proofRegistrations.map((item) => (
          <p key={item} className="mt-6 text-xs text-muted">
            登録済み：{item}
          </p>
        ))}
      </div>
    </section>
  );
}

/** 4-6 進め方と料金：「初回30分 ¥0」を目立たせる。3段階を金色の線が順につなぐ */
export function HomeProcess() {
  return (
    <section id="home-flow" aria-labelledby="home-flow-title" className="border-t border-line/70 bg-bg py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <header data-lp-reveal className="lp-mask-host">
          <p className="text-eyebrow font-medium uppercase text-accent">進め方と料金</p>
          <MaskTitle id="home-flow-title" lines={["まずは無料の30分から。"]} className={sectionTitle} />
        </header>

        <div className="mt-8 grid items-center gap-10 sm:mt-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div data-lp-reveal className="lp-on-dark rounded-card bg-dark p-7 text-inverse-fg sm:p-8">
            <p className="text-base font-bold text-accent-on-dark">{homePricing.label}</p>
            <p className="mt-1 text-[clamp(3.5rem,7vw,5.5rem)] font-bold leading-none tracking-tight text-gold">{homePricing.price}</p>
            <p className="mt-4 border-t border-inverse-fg/20 pt-4 text-sm leading-relaxed text-inverse-fg/85 [word-break:auto-phrase]">
              実作業は、{homePricing.quote}。
            </p>
          </div>

          <ol data-lp-reveal className="relative grid gap-8 sm:grid-cols-3 sm:gap-6">
            {/* 3段階をつなぐ金色の線。画面に入ると左から順に引かれる */}
            <span aria-hidden className="lp-line absolute left-[16.6%] right-[50%] top-8 hidden h-0.5 bg-gold sm:block" style={{ "--lp-line-delay": "200ms" } as CSSProperties} />
            <span aria-hidden className="lp-line absolute left-[50%] right-[16.6%] top-8 hidden h-0.5 bg-gold sm:block" style={{ "--lp-line-delay": "600ms" } as CSSProperties} />
            {contactSteps.map((step, index) => (
              <li key={step.title} className="relative flex items-center gap-5 sm:flex-col sm:text-center">
                <span className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-bg font-mono text-xl font-bold text-accent">
                  {index + 1}
                </span>
                <div className="sm:mt-4">
                  <h3 className="text-base font-bold sm:text-lg [word-break:auto-phrase]">{step.title}</h3>
                  <p className="mt-2 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">{homeProcessBadges[index]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** 4-8 FAQ（5問・各回答2行まで。開くまで回答は表示しない。全件は /services へ案内） */
export function HomeFaq() {
  return (
    <section id="home-faq" aria-labelledby="home-faq-title" className="border-t border-line/70 bg-surface py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-[75rem] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <header data-lp-reveal className="lp-mask-host">
          <p className="text-eyebrow font-medium uppercase text-accent">よくある質問</p>
          <MaskTitle id="home-faq-title" lines={["ご相談の前に"]} className={sectionTitle} />
          <Link href="/services#service-faq" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
            ほかの質問を見る <span aria-hidden>&rarr;</span>
          </Link>
        </header>
        <div data-lp-reveal>
          <FaqAccordion items={homeFaq} />
        </div>
      </div>
    </section>
  );
}

/** 4-9 最終CTA（濃緑）。背景で金色の線が漂い、ページを通ってきた金色の線がここで横に伸びて完成する */
export function HomeFinal() {
  const [first, second] = homeFinal.headline.split("、");
  return (
    <section id="home-contact" aria-labelledby="home-contact-title" className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-24 lg:py-28">
      <LpDrift variant="b" />
      <div data-lp-reveal className="lp-mask-host mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <MaskTitle
          id="home-contact-title"
          lines={second ? [`${first}、`, second] : [homeFinal.headline]}
          className="text-[clamp(1.875rem,4.2vw,3.5rem)] font-bold leading-[1.18] tracking-[-0.02em] [word-break:auto-phrase]"
        />
        <span aria-hidden className="lp-line mt-8 block h-0.5 w-full bg-gold" style={{ "--lp-line-delay": "300ms" } as CSSProperties} />
        <div className="mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-10">
          <a href="/contact" className="lp-cta inline-flex items-center justify-center rounded-full bg-gold px-9 py-4 text-base font-bold text-dark">
            {homeFinal.cta}
          </a>
          <p className="text-sm text-inverse-fg/80">原則3営業日以内に返信します。</p>
        </div>
      </div>
    </section>
  );
}

/** 事業者情報（既存の businessProfile を全項目）と各ページへの導線。TOP 専用 */
export function HomeBusinessInfo() {
  const pageLinks = hasVisibleInsights()
    ? [...navItems.slice(0, 2), { ...insightsNavItem }, ...navItems.slice(2)]
    : navItems;
  return (
    <section id="home-business-profile" aria-labelledby="home-business-profile-title" className="border-t border-line/70 bg-bg py-14 sm:py-16">
      <div className="mx-auto grid w-full max-w-[75rem] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div>
          <h2 id="home-business-profile-title" className="text-eyebrow font-medium uppercase text-accent">
            事業者情報
          </h2>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {businessProfile.map((row) => (
              <div key={row.label} className={row.label === "事業内容" ? "sm:col-span-2" : ""}>
                <dt className="text-xs text-muted">{row.label}</dt>
                <dd className="mt-1 text-sm font-medium leading-relaxed text-fg [word-break:auto-phrase]">
                  {row.href ? (
                    <Link href={row.href} className="font-bold text-accent hover:underline">
                      {row.value}
                    </Link>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <nav aria-label="各ページへ">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {pageLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex items-center gap-1.5 font-medium text-fg decoration-gold decoration-2 underline-offset-[6px] hover:underline">
                  {item.label} <span aria-hidden>&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
