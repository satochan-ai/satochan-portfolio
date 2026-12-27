import Link from "next/link";
import type { CSSProperties } from "react";

import { homeAreas, homeFinal } from "@/content/home";
import { serviceAreaGroups } from "@/content/services";

/**
 * 4-3 できること。/services と同じ3領域を番号付きパネルで見せる。TOP は概要とリンクだけにし、詳細は /services へ案内する。
 * 背景は 白 → 明るい緑 → Verdy Green と切り替え、PC では前のパネルの上に次のパネルが重なって場面が変わる（CSS の sticky）。
 * 文言の正本は services.ts の serviceAreaGroups。
 */
const panelTone = [
  { bg: "bg-bg text-fg", sub: "text-muted", rule: "border-line", num: "text-accent", cta: "bg-accent text-inverse-fg", link: "text-accent", dark: false },
  { bg: "bg-accent-on-dark text-dark", sub: "text-dark/80", rule: "border-dark/20", num: "text-dark", cta: "bg-dark text-inverse-fg", link: "text-dark", dark: false },
  { bg: "bg-accent text-inverse-fg", sub: "text-inverse-fg", rule: "border-inverse-fg/30", num: "text-accent-on-dark", cta: "bg-gold text-dark", link: "text-inverse-fg", dark: true },
];

export function HomeServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-14 border-t border-line/70 bg-bg">
      <header data-lp-reveal className="lp-mask-host mx-auto w-full max-w-[75rem] px-5 pb-2 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
        <p className="text-eyebrow font-medium uppercase text-accent">できること</p>
        <h2 id="services-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
          <span className="lp-mask"><span>ご相談いただける</span></span>
          <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>3つの領域・6つのサービス</span></span>
        </h2>
      </header>

      <div>
        {serviceAreaGroups.map((group, index) => {
          const tone = panelTone[index];
          return (
            <article
              key={group.id}
              aria-labelledby={`area-${group.id}`}
              className={`${tone.bg} ${tone.dark ? "lp-on-dark" : ""} flex items-center py-10 sm:py-16 lg:sticky lg:top-14 lg:min-h-[48svh]`}
            >
              <div data-lp-reveal className="mx-auto grid w-full max-w-[75rem] gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div>
                  <p aria-hidden className={`font-mono text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-none tracking-tighter ${tone.num}`}>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 id={`area-${group.id}`} className="mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-tight [word-break:auto-phrase]">
                    {group.jaTitle}
                  </h3>
                </div>
                <div className="flex flex-col justify-end">
                  <p className="text-base font-bold leading-relaxed sm:text-lg [word-break:auto-phrase]">{group.lead}</p>
                  <ul className={`mt-5 border-t ${tone.rule}`}>
                    {group.services.map((service) => (
                      <li key={service.anchorId} className={`border-b ${tone.rule}`}>
                        <Link href={`/services#${service.anchorId}`} className="flex items-center justify-between gap-3 py-3 text-base font-medium underline-offset-4 hover:underline [word-break:auto-phrase]">
                          {service.title}
                          <span aria-hidden>&rarr;</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-8">
                    <a href="/contact" className={`lp-cta inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-bold ${tone.cta}`}>
                      {homeFinal.cta}
                    </a>
                    <Link href={`/services#${group.id}`} className={`inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline ${tone.link}`}>
                      詳しく見る <span aria-hidden>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto w-full max-w-[75rem] px-5 py-12 sm:px-8 sm:py-16">
        <h3 className="text-h3 font-bold">4つの活動領域</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeAreas.map((area) => (
            <li key={area.name} data-lp-reveal className="flex flex-col rounded-card border border-line border-t-4 border-t-accent bg-surface p-5">
              <p className="flex flex-wrap items-center gap-2 text-lg font-bold text-fg">
                {area.name}
                {area.status && (
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent">{area.status}</span>
                )}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{area.line}</p>
              <Link href={area.href} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-accent underline-offset-4 hover:underline">
                {area.linkLabel} <span aria-hidden>&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
