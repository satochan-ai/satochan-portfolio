import { HeroBackground } from "@/components/sections/HeroBackground";
import { heroSeminarStat, heroServiceNames } from "@/content/home";
import { heroStats, proofPoints, proofRegistrations, site } from "@/content/site";

import { CountUp } from "./CountUp";
import { TypeRotator } from "./TypeRotator";

/** 浮遊する図形（装飾）。位置・大きさ・速さを少しずつ変え、同時に揃って動かないようにする。 */
const shapes = [
  { className: "right-[8%] top-[14%] size-24 rounded-2xl sm:size-32", duration: "13s", delay: "0s" },
  { className: "right-[30%] top-[58%] hidden size-16 rounded-full lg:block", duration: "11s", delay: "-4s" },
  { className: "right-[-6%] top-[44%] size-40 rounded-full sm:size-56", duration: "16s", delay: "-7s" },
  { className: "right-[42%] top-[10%] hidden size-10 rounded-lg xl:block", duration: "9s", delay: "-2s" },
];

/**
 * LP のヒーロー。見出しは site.ts の hero.headline をそのまま使い、説明文は置かずにサービス名の切替1行で見せる。
 * 実績の帯は heroStats（数値の正本）と proofRegistrations（講師チーム登録）から作る。
 */
export function HomeHero() {
  const footnotes = proofPoints.filter((point) => point.footnote);
  const stats: { value: string; label: string; footnoteLabel?: string }[] = [...heroStats, heroSeminarStat];
  return (
    <section
      id="hero"
      className="hero-surface relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <HeroBackground fade={false} />
      <div aria-hidden data-lp-parallax="0.18" className="pointer-events-none absolute inset-0 -z-10">
        {shapes.map((shape) => (
          <span
            key={shape.className}
            className={`lp-shape absolute ${shape.className}`}
            style={{ "--lp-float-duration": shape.duration, "--lp-float-delay": shape.delay } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-page px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-16">
        <p className="relative text-eyebrow font-medium uppercase text-accent-on-dark">
          {site.tagline}
          <span aria-hidden className="absolute left-0 top-full mt-2.5 h-0.5 w-12 bg-gold" />
        </p>

        <h1 className="mt-6 max-w-[19ch] whitespace-pre-line text-[clamp(2.25rem,6vw,5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-inverse-fg [word-break:auto-phrase]">
          {site.hero.headline}
        </h1>

        {/* 何を相談できるかを1行で切り替えて見せる（この1行がヒーローの説明）。高さは常に1行分 */}
        <p className="mt-6 text-xs font-medium text-inverse-fg/75 sm:mt-8 sm:text-sm">ご相談いただけるサービス</p>
        <p className="mt-1.5 min-h-[1.5em] text-lg font-bold text-accent-on-dark sm:text-3xl">
          <TypeRotator items={heroServiceNames} />
        </p>

        <div className="mt-8 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:items-center">
          {/* 金地に濃緑文字（5.81:1）。白枠ボタンは白文字（濃緑地 15.66:1） */}
          <a
            href="/contact"
            className="lp-cta inline-flex items-center justify-center rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark"
          >
            業務改善について相談する
          </a>
          <a
            href="#services"
            className="lp-cta inline-flex items-center justify-center gap-2 rounded-full border border-inverse-fg/40 px-7 py-4 text-sm font-bold text-inverse-fg hover:bg-inverse-fg/10"
          >
            サービスを見る <span aria-hidden>&darr;</span>
          </a>
        </div>
        <p className="mt-4 text-xs text-inverse-fg/75">初回30分のご相談は無料</p>

        {/* 実績の帯：大きな数字（カウントアップ）＋小さいラベル。講師チーム登録は数に入れず、別の行で「登録済み」と示す */}
        <div className="mt-12 max-w-4xl rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04] sm:mt-16">
          <ul className="grid grid-cols-2 gap-y-5 py-5 sm:grid-cols-4 sm:divide-x sm:divide-inverse-fg/15 sm:py-7">
            {stats.map((stat) => (
              <li key={stat.label} className="flex min-w-0 flex-col gap-1.5 px-4 sm:px-7">
                <span className="whitespace-nowrap text-[1.75rem] font-bold leading-none tracking-tight text-inverse-fg sm:text-[clamp(2rem,3.6vw,3rem)]">
                  <CountUp value={stat.value} />
                </span>
                <span className="text-xs text-inverse-fg/75 [word-break:auto-phrase]">
                  {stat.label}
                  {stat.footnoteLabel && (
                    <a
                      href="#proof-note"
                      aria-label={`${stat.footnoteLabel} の注記へ`}
                      className="ml-1 underline underline-offset-4 hover:text-inverse-fg"
                    >
                      {stat.footnoteLabel}
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 border-t border-inverse-fg/15 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7">
            <ul>
              {proofRegistrations.map((item) => (
                <li key={item} className="flex flex-wrap items-center gap-2 text-xs font-medium text-inverse-fg/90 sm:text-sm">
                  <span className="rounded-full border border-gold/60 px-2 py-0.5 text-[0.6875rem] font-bold text-gold">登録済み</span>
                  {item}
                </li>
              ))}
            </ul>
            {footnotes.length > 0 && (
              <ul id="proof-note" className="scroll-mt-24">
                {footnotes.map((point, index) => (
                  <li key={point.label} className="text-[0.6875rem] leading-relaxed text-inverse-fg/75">
                    ※{index + 1} {point.footnote}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
