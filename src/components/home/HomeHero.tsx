import type { CSSProperties } from "react";

import { homeHero } from "@/content/home";
import { heroStats, proofPoints } from "@/content/site";

import { CountUp } from "./CountUp";

/** 実績数字（大きな数字＋小さいラベル）。読み上げ順はラベル→数字、見た目は数字を上に置く */
function HeroStats({ className, size }: { className: string; size: string }) {
  return (
    <dl className={className}>
      {heroStats.map((stat) => (
        <div key={stat.label} className="flex min-w-0 flex-col">
          <dt className="mt-2 text-xs [word-break:auto-phrase]">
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

/** 動かさないときに置き場へ出す、整った札の図（装飾）。[横, 縦] の3×3枚で、右上の1枚だけ金色 */
const stillTiles = [0, 1, 2].flatMap((row) => [0, 1, 2].map((column) => ({ row, column })));

/**
 * 4-1 ヒーロー（濃緑・全画面）。案A「整列」。
 * 見出しは指示書の確定文案で、1行ずつマスク表示で下から現れる（読み込み時に一度だけ）。
 * 右側（スマホは下）の置き場 [data-slip-zone] に、困りごとの札が散らばって見える。
 * 札の実体は次の「困りごと」の一覧にあり、HomeSlips が位置だけを動かす（同じ文を二重に置かない）。
 * 実績数字は heroStats（正本は site.ts）。講師チーム登録はここに入れない。
 */
export function HomeHero() {
  const footnotes = proofPoints.filter((point) => point.footnote);
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="lp-on-dark relative flex min-h-[calc(100svh-6.3125rem)] flex-col bg-dark text-inverse-fg lg:min-h-[calc(100svh-3.5rem)]"
    >
      <div className="mx-auto grid w-full max-w-[75rem] flex-1 items-center gap-6 px-5 pt-10 sm:px-8 sm:pt-12 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10 lg:py-12">
        <div>
          <h1 id="hero-title" className="text-[clamp(2.125rem,4.5vw,4rem)] leading-[1.25] tracking-[-0.01em]">
            {homeHero.headlineLines.map((line, index) => (
              <span key={line} className="lp-mask lp-hero-line" style={{ "--lp-line": index } as CSSProperties}>
                <span>
                  {/* 文節で改行する位置（読み上げには影響しない） */}
                  {line.split(/(?<=採用で|仕組みで)/).map((part) => (
                    <span key={part} className="inline-block">
                      {part}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg">{homeHero.lead}</p>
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
              className="lp-cta inline-flex items-center justify-center gap-2 rounded-full border-2 border-inverse-fg px-7 py-3.5 text-sm font-bold text-inverse-fg sm:text-base"
            >
              {homeHero.secondaryCta} <span aria-hidden>&darr;</span>
            </a>
          </div>
          <p className="mt-3 text-xs sm:text-sm [word-break:auto-phrase]">{homeHero.microcopy}</p>
          <HeroStats
            className="mt-8 grid grid-cols-3 gap-3 border-t border-accent pt-5 sm:max-w-xl sm:gap-6"
            size="text-[clamp(1.375rem,6vw,2.125rem)] lg:text-[clamp(1.75rem,2.6vw,2.375rem)]"
          />
          {footnotes.length > 0 && (
            <ul id="proof-note" className="scroll-mt-24 pt-4">
              {footnotes.map((point, index) => (
                <li key={point.label} className="text-xs leading-relaxed">
                  ※{index + 1} {point.footnote}
                </li>
              ))}
            </ul>
          )}
          {/* 公開ツールの検証状況は /works の各ツールに記載がある */}
          <p className="mt-3 max-w-xl text-xs leading-relaxed [word-break:auto-phrase]">{homeHero.note}</p>
        </div>

        {/* 札の置き場（装飾） */}
        <div data-slip-zone aria-hidden className="slip-zone grid h-[19rem] place-items-center self-stretch lg:h-auto lg:min-h-[32rem]">
          <svg viewBox="0 0 384 264" className="slip-still max-h-full w-full max-w-md lg:max-w-none">
            {stillTiles.map(({ row, column }) => (
              <rect
                key={`${row}-${column}`}
                x={column * 132}
                y={row * 92}
                width="120"
                height="80"
                fill={row === 0 && column === 2 ? "var(--color-gold)" : "var(--color-accent-on-dark)"}
              />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
