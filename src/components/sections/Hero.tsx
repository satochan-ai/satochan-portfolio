import { heroBadges, site } from "@/content/site";

import { HeroBackground } from "./HeroBackground";

const highlights: { label: string; href?: string }[] = [
  { label: "SES営業・採用の現場経験" },
  { label: "AI活用ミニ講座 登壇", href: "/profile#speaking" },
  { label: "Web・業務ツール 実運用" },
];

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

        <h1 className="mt-6 max-w-[19ch] whitespace-pre-line text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.14] tracking-[-0.02em] text-inverse-fg [word-break:auto-phrase]">
          {site.hero.headline}
        </h1>

        <p className="mt-8 max-w-prose text-base leading-loose text-inverse-fg/80 sm:text-lg lg:max-w-[calc(100%-20rem)] xl:max-w-prose">
          {site.hero.sub}
        </p>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#00260a] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            業務改善について相談する
          </a>
          <a
            href="/works"
            className="inline-flex items-center justify-center rounded-full border border-inverse-fg/30 px-6 py-3.5 text-sm font-medium text-inverse-fg transition-colors hover:border-inverse-fg/60 hover:bg-inverse-fg/10"
          >
            制作事例を見る
          </a>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-inverse-fg/15 pt-6 text-sm text-inverse-fg/75">
          {highlights.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-accent-on-dark"
              />
              {item.href ? (
                <a href={item.href} className="underline underline-offset-4 hover:text-inverse-fg">
                  {item.label}
                </a>
              ) : (
                item.label
              )}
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
