import { HeroBackground } from "@/components/sections/HeroBackground";
import { heroServiceNames } from "@/content/home";
import { heroStats, proofRegistrations, site } from "@/content/site";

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
 * LP のヒーロー。見出し・説明は site.ts の hero をそのまま使う。
 * 実績の帯は heroStats（数値の正本）と proofRegistrations（講師チーム登録）から作る。
 */
export function HomeHero() {
  return (
    <section
      id="hero"
      className="hero-surface relative isolate overflow-hidden"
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

      <div className="relative mx-auto w-full max-w-page px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-20">
        <p className="relative text-eyebrow font-medium uppercase text-accent-on-dark">
          {site.tagline}
          <span aria-hidden className="absolute left-0 top-full mt-2.5 h-0.5 w-12 bg-gold" />
        </p>

        <h1 className="mt-6 max-w-[19ch] whitespace-pre-line text-[clamp(2.25rem,6vw,5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-inverse-fg [word-break:auto-phrase]">
          {site.hero.headline}
        </h1>

        {/* 何を相談できるかを1行で切り替えて見せる。高さは常に1行分 */}
        <p className="mt-5 text-xs font-medium text-inverse-fg/75 sm:mt-7 sm:text-sm">ご相談いただけるサービス</p>
        <p className="mt-1.5 min-h-[1.5em] text-base font-bold text-accent-on-dark sm:text-2xl">
          <TypeRotator items={heroServiceNames} />
        </p>

        <p className="mt-4 max-w-prose text-base leading-relaxed text-inverse-fg/80 sm:mt-6 sm:text-lg sm:leading-loose">
          {site.hero.sub}
        </p>

        <div className="mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center">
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

        {/* 実績の帯：大きな数字（カウントアップ）＋小さいラベル、講師チーム登録 */}
        <div className="mt-12 max-w-3xl rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04]">
          <ul className="grid grid-cols-3 divide-x divide-inverse-fg/15 py-5 sm:py-7">
            {heroStats.map((stat) => (
              <li key={stat.label} className="flex min-w-0 flex-col gap-1.5 px-2.5 sm:px-8">
                <span className="whitespace-nowrap text-[clamp(1.125rem,6vw,1.625rem)] font-bold leading-none tracking-tight text-inverse-fg sm:text-5xl">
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
          <ul className="border-t border-inverse-fg/15 px-4 py-3 sm:px-8">
            {proofRegistrations.map((item) => (
              <li key={item} className="flex gap-2 text-xs font-medium text-inverse-fg/90 sm:text-sm">
                <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
