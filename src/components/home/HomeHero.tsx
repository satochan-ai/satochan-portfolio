import type { CSSProperties } from "react";

import { homeHero } from "@/content/home";
import { heroStats, proofPoints } from "@/content/site";

import { CountUp } from "./CountUp";
import { HeroVideoPanel } from "./HomeVideo";
import { LpDrift } from "./LpDrift";

/** 実績数字（大きな数字＋小さいラベル）。読み上げ順はラベル→数字、見た目は数字を上に置く */
function HeroStats({ className, size }: { className: string; size: string }) {
  return (
    <dl className={className}>
      {heroStats.map((stat) => (
        <div key={stat.label} className="flex min-w-0 flex-col">
          <dt className="mt-2 text-[0.6875rem] text-inverse-fg/75 sm:text-xs [word-break:auto-phrase]">
            {stat.label}
            {stat.footnoteLabel && (
              <a href="#proof-note" aria-label={`${stat.footnoteLabel} の注記へ`} className="ml-1 underline underline-offset-4">
                {stat.footnoteLabel}
              </a>
            )}
          </dt>
          <dd className={`order-first whitespace-nowrap font-bold leading-none tracking-tight text-inverse-fg ${size}`}>
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * 4-1 ヒーロー（濃緑・全画面）。
 * 見出しは指示書の確定文案で、1行ずつマスク表示で下から現れる（読み込み時に一度だけ）。
 * 主役の絵は既存の30秒動画。ごくわずかに傾け、次のセクションへ少しだけ食い込ませる。
 * 背面の輪郭文字は小さく薄くして背景に退かせ、見出しと数字は余白で見せる大きさに留める。
 * 実績数字は heroStats（正本は site.ts）。講師チーム登録はここに入れない。
 */
export function HomeHero() {
  const footnotes = proofPoints.filter((point) => point.footnote);
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="lp-on-dark relative isolate z-10 flex min-h-[calc(100svh-6.3125rem)] flex-col overflow-x-clip lg:min-h-[calc(100svh-3.5rem)] bg-dark text-inverse-fg"
    >
      {/* 背景：金色の線と輪がゆっくり漂う（装飾） */}
      <LpDrift />

      {/* 背面の輪郭文字（装飾）。小さく薄く置き、スクロールで最大24pxだけ横へ動く */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[8%] -z-10 select-none overflow-hidden">
        <p
          data-lp-parallax-x="-1"
          className="lp-outline mx-auto max-w-[75rem] whitespace-nowrap px-5 text-right text-[clamp(4rem,11vw,10rem)] font-bold leading-none tracking-tight sm:px-8"
        >
          {homeHero.backdrop}
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-[75rem] flex-1 flex-col justify-center px-5 pt-8 sm:px-8 sm:pt-12">
        <h1
          id="hero-title"
          className="text-[clamp(2.125rem,4.2vw,3.75rem)] font-bold leading-[1.15] tracking-[-0.02em] [word-break:auto-phrase]"
        >
          {homeHero.headlineLines.map((line, index) => (
            <span key={line} className="lp-mask lp-hero-line" style={{ "--lp-line": index } as CSSProperties}>
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-7 grid items-start gap-8 sm:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <p className="max-w-xl text-base leading-relaxed text-inverse-fg/85 sm:text-lg">{homeHero.lead}</p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              {/* 金地に濃緑文字（5.81:1） */}
              <a
                href="/contact"
                className="lp-cta inline-flex items-center justify-center rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark sm:text-base"
              >
                {homeHero.primaryCta}
              </a>
              <a
                href="#services"
                className="lp-cta inline-flex items-center justify-center gap-2 rounded-full border border-inverse-fg/50 px-7 py-4 text-sm font-bold text-inverse-fg hover:bg-inverse-fg/10 sm:text-base"
              >
                {homeHero.secondaryCta} <span aria-hidden>&darr;</span>
              </a>
            </div>
            <p className="mt-3 text-xs text-inverse-fg/80 sm:text-sm [word-break:auto-phrase]">{homeHero.microcopy}</p>
            <HeroStats
              className="mt-10 hidden grid-cols-3 gap-6 border-t border-inverse-fg/15 pt-6 lg:grid"
              size="text-[clamp(1.75rem,2.6vw,2.375rem)]"
            />
          </div>

          {/* 主役のパネル：ごくわずかに傾け、次のセクションへ少しだけ食い込ませる */}
          <div className="relative z-10 lg:translate-y-12 lg:rotate-[-1deg]">
            <HeroVideoPanel />
            {/* 冒頭の一文（指示書）。公開ツールの検証状況は /works の各ツールに記載がある */}
            <p className="mt-3 text-xs leading-relaxed text-inverse-fg/80 lg:rotate-[1deg] [word-break:auto-phrase]">{homeHero.note}</p>
          </div>
        </div>

        {/* スマホ・タブレット：数字はパネルの下に並べる */}
        <HeroStats
          className="mt-8 grid grid-cols-3 gap-3 border-t border-inverse-fg/15 pt-5 lg:hidden"
          size="text-[clamp(1.375rem,6vw,2.125rem)]"
        />

        {footnotes.length > 0 && (
          <ul id="proof-note" className="scroll-mt-24 pb-12 pt-4 lg:pb-10">
            {footnotes.map((point, index) => (
              <li key={point.label} className="text-[0.6875rem] leading-relaxed text-inverse-fg/75">
                ※{index + 1} {point.footnote}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
