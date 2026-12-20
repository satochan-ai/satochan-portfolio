import Link from "next/link";
import type { CSSProperties } from "react";

import { homeFinal, homePackages } from "@/content/home";
import { otherConsultationAnchorId } from "@/content/services";

/**
 * 4-3 できること（商品パッケージ）。4サービスを 01〜04 の番号付きパネルで1つずつ見せる（パネルは画面の約3分の2の高さ）。
 * 背景は 白 → 明るい緑 → Verdy Green → 濃緑 と切り替え、PC では前のパネルの上に次のパネルが重なって場面が変わる（CSS の sticky）。
 * 各パネル：「こんな方に」1行（services.ts の home.example）、できること3点、相談ボタン、/services への案内、根拠チップ1つ。
 */
const panelTone = [
  { bg: "bg-bg text-fg", sub: "text-muted", rule: "border-line", num: "text-accent", cta: "bg-accent text-inverse-fg", link: "text-accent", dark: false },
  { bg: "bg-accent-on-dark text-dark", sub: "text-dark/80", rule: "border-dark/20", num: "text-dark", cta: "bg-dark text-inverse-fg", link: "text-dark", dark: false },
  { bg: "bg-accent text-inverse-fg", sub: "text-inverse-fg", rule: "border-inverse-fg/30", num: "text-accent-on-dark", cta: "bg-gold text-dark", link: "text-inverse-fg", dark: true },
  { bg: "bg-dark text-inverse-fg", sub: "text-inverse-fg/80", rule: "border-inverse-fg/20", num: "text-gold", cta: "bg-gold text-dark", link: "text-accent-on-dark", dark: true },
];

export function HomeServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-14 border-t border-line/70 bg-bg">
      <header data-lp-reveal className="lp-mask-host mx-auto w-full max-w-[75rem] px-5 pb-2 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
        <p className="text-eyebrow font-medium uppercase text-accent">できること</p>
        <h2 id="services-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
          <span className="lp-mask"><span>ご相談いただける</span></span>
          <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>4つのサービス</span></span>
        </h2>
      </header>

      <div>
        {homePackages.map((pkg, index) => {
          const tone = panelTone[index];
          return (
            <article
              key={pkg.no}
              aria-labelledby={`package-${pkg.no}`}
              className={`${tone.bg} ${tone.dark ? "lp-on-dark" : ""} flex items-center py-12 sm:py-20 lg:sticky lg:top-14 lg:min-h-[64svh] lg:py-16`}
            >
              <div data-lp-reveal className="mx-auto grid w-full max-w-[75rem] gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div>
                  <p aria-hidden className={`font-mono text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-none tracking-tighter ${tone.num}`}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 id={`package-${pkg.no}`} className="mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-tight [word-break:auto-phrase]">
                    {pkg.name}
                  </h3>
                </div>
                <div className="flex flex-col justify-end">
                  <p className={`text-xs font-bold uppercase tracking-widest ${tone.sub}`}>こんな方に</p>
                  <p className="mt-2 text-base font-bold leading-relaxed sm:text-lg [word-break:auto-phrase]">{pkg.service.home.example}</p>
                  <ul className={`mt-6 border-t ${tone.rule}`}>
                    {pkg.points.map((point) => (
                      <li key={point} className={`flex items-center gap-3 border-b py-2.5 text-base sm:py-3 font-medium ${tone.rule} [word-break:auto-phrase]`}>
                        <span aria-hidden className={`size-2 shrink-0 rounded-full ${tone.dark ? "bg-gold" : "bg-current"}`} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-8">
                    <a href="/contact" className={`lp-cta inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold ${tone.cta}`}>
                      {homeFinal.cta}
                    </a>
                    <Link href={`/services#service-${pkg.service.no}`} className={`inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline ${tone.link}`}>
                      詳しく見る <span aria-hidden>&rarr;</span>
                    </Link>
                  </div>
                  {/* 根拠チップ：実績欄のカードと同じ事実を1つだけ示す（home.ts の evidence） */}
                  <p className={`mt-6 inline-flex self-start rounded-full border px-3 py-1.5 text-xs font-bold leading-snug ${tone.rule} [word-break:auto-phrase]`}>
                    <span className={`mr-1.5 ${tone.sub}`}>根拠：</span>
                    {pkg.evidence}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mx-auto w-full max-w-[75rem] px-5 py-8 sm:px-8">
        <Link
          href={`/services#${otherConsultationAnchorId}`}
          className="border-l-2 border-accent pl-4 text-sm font-medium text-accent hover:text-accent-hover hover:underline [word-break:auto-phrase]"
        >
          SES営業・採用分野のご相談にも対応しています <span aria-hidden>&rarr;</span>
        </Link>
      </p>
    </section>
  );
}
