import { heroBadges, heroStats, site } from "@/content/site";

import { HeroBackground } from "./HeroBackground";

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-surface relative isolate overflow-hidden lg:min-h-[42rem]"
    >
      <HeroBackground />

      <div className="relative mx-auto w-full max-w-page px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <p className="relative text-eyebrow font-medium uppercase text-accent-on-dark">
          {site.tagline}
          {/* ゴールドの細線。absolute で eyebrow と見出しの間の既存余白（mt-6）に置き、寸法は変えない */}
          <span
            aria-hidden
            className="absolute left-0 top-full mt-2.5 h-0.5 w-12 bg-gold"
          />
        </p>

        <h1 className="mt-6 max-w-[19ch] whitespace-pre-line text-[clamp(2.25rem,6.2vw,5.25rem)] font-bold leading-[1.14] tracking-[-0.02em] text-inverse-fg [word-break:auto-phrase]">
          {site.hero.headline}
        </h1>

        <p className="mt-8 max-w-prose text-base leading-loose text-inverse-fg/80 sm:text-lg lg:max-w-[calc(100%-20rem)] xl:max-w-prose">
          {site.hero.sub}
        </p>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          {/* 金地に濃緑文字（#00260a / #a99968 = 5.81:1）。白ボタンも濃緑文字 */}
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark shadow-sm transition hover:shadow-md motion-safe:hover:-translate-y-0.5"
          >
            業務改善について相談する
          </a>
          <a
            href="/works"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-bold text-dark shadow-sm transition hover:shadow-md motion-safe:hover:-translate-y-0.5"
          >
            制作事例を見る
          </a>
        </div>

        <p className="mt-4 text-xs text-inverse-fg/75">初回30分のご相談は無料</p>

        {/* 実績の帯。大きな数字＋小さいラベル */}
        <ul className="mt-14 grid max-w-3xl grid-cols-3 divide-x divide-inverse-fg/15 rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04] py-5 sm:py-7">
          {heroStats.map((stat) => (
            <li key={stat.label} className="flex min-w-0 flex-col gap-1.5 px-3 sm:px-8">
              <span className="text-[1.625rem] font-bold leading-none tracking-tight text-inverse-fg sm:text-5xl">
                {stat.value}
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
      </div>
    </section>
  );
}

/** ヒーロー直下の安心材料。 */
export function HeroBadges() {
  return (
    <section aria-label="ご相談にあたって" className="border-b border-line bg-bg">
      <ul className="mx-auto flex w-full max-w-page flex-wrap gap-x-8 gap-y-3 px-5 py-6 text-sm font-medium text-fg sm:px-8">
        {heroBadges.map((badge) => (
          <li key={badge} className="flex items-center gap-2">
            <span aria-hidden className="font-bold text-accent">
              ✓
            </span>
            {badge}
          </li>
        ))}
      </ul>
    </section>
  );
}
