import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { homeAreas, homeFinal } from "@/content/home";
import { hasVisibleInsights, insightsNavItem } from "@/content/insights";
import { serviceAreaGroups } from "@/content/services";
import { navItems, type NavItem } from "@/content/site";

/**
 * 4-3 できること。/services と同じ3領域を番号付きの面で見せる。TOP は概要とリンクだけにし、詳細は /services へ案内する。
 * 面は 明るい緑 → 淡い緑 → Verdy Green と切り替え、PC では前の面の上に次の面が重なって場面が変わる（CSS の sticky）。
 * 文言の正本は services.ts の serviceAreaGroups。
 */
const panelTone = [
  { bg: "bg-accent-on-dark text-dark", rule: "border-dark", num: "text-dark", cta: "bg-accent text-inverse-fg", dark: false },
  { bg: "bg-surface text-fg", rule: "border-accent-on-dark", num: "text-accent", cta: "bg-gold text-dark", dark: false },
  { bg: "bg-accent text-inverse-fg", rule: "border-inverse-fg", num: "text-accent-on-dark", cta: "bg-gold text-dark", dark: true },
];

/** 4領域を支える土台。表示名とリンク先はナビゲーションと同じ */
function getFoundation(): NavItem[] {
  const find = (href: string) => navItems.filter((item) => item.href === href);
  return [...find("/works"), ...(hasVisibleInsights() ? [{ ...insightsNavItem }] : []), ...find("/profile")];
}

export function HomeServices() {
  const foundation = getFoundation();
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-14 bg-bg">
      <header data-lp-reveal className="lp-mask-host mx-auto w-full max-w-[75rem] px-5 pb-2 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
        <p className="text-eyebrow font-medium uppercase text-accent">できること</p>
        <h2 id="services-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
          <span className="lp-mask"><span>ご相談いただける</span></span>
          <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>3つの領域・6つのサービス</span></span>
        </h2>
      </header>

      <div className="mx-auto mt-8 grid w-full max-w-[75rem] gap-3 px-5 sm:mt-12 sm:px-8">
        {serviceAreaGroups.map((group, index) => {
          const tone = panelTone[index];
          return (
            <article
              key={group.id}
              aria-labelledby={`area-${group.id}`}
              className={`${tone.bg} ${tone.dark ? "lp-on-dark" : ""} flex items-center px-5 py-9 sm:px-10 sm:py-12 lg:sticky lg:top-18`}
            >
              <div data-lp-reveal className="grid w-full gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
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
                    <Link href={`/services#${group.id}`} className={`inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline`}>
                      詳しく見る <span aria-hidden>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 4つの活動領域と、それを支える土台（実績・Insights・プロフィール）。開発中・構想の領域は点線で描き、提供中と区別する */}
      <div className="mx-auto w-full max-w-[75rem] px-5 py-16 sm:px-8 sm:py-24">
        <h3 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-black leading-[1.2]">4つの活動領域</h3>
        <ul className="mt-8 grid gap-3 lg:grid-cols-3">
          {homeAreas.map((area) => {
            const planned = Boolean(area.status);
            if (area.photo) {
              // 写真のある領域は横いっぱいに広げ、写真と開催実績の数字を並べる
              return (
                <li key={area.name} data-lp-reveal className="grid bg-accent-on-dark text-dark lg:col-span-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                  <Image
                    src={area.photo.src}
                    alt={area.photo.alt}
                    width={1056}
                    height={660}
                    sizes="(min-width: 1200px) 757px, (min-width: 1024px) 64vw, 100vw"
                    className="h-auto w-full"
                  />
                  <div className="flex flex-col p-5 sm:p-6 lg:p-8">
                    <p className="text-2xl font-bold">{area.name}</p>
                    <p className="mt-3 text-sm leading-relaxed [word-break:auto-phrase]">{area.line}</p>
                    <p className="mt-5 lg:mt-auto">
                      <span className="block text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] text-accent-hover [word-break:auto-phrase]">{area.photo.figure}</span>
                      <span className="mt-2 block text-sm">{area.photo.figureNote}</span>
                    </p>
                    <Link href={area.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline lg:mt-auto">
                      {area.linkLabel} <span aria-hidden>&rarr;</span>
                    </Link>
                  </div>
                </li>
              );
            }
            return (
              <li
                key={area.name}
                data-lp-reveal
                className={`flex flex-col p-5 sm:p-6 lg:min-h-60 ${
                  planned ? "border-3 border-dashed border-accent bg-bg text-dark" : "bg-accent-on-dark text-dark"
                }`}
              >
                <p className="text-2xl font-bold">{area.name}</p>
                {area.status && <p className="mt-1 text-xs font-bold text-accent">{area.status}</p>}
                <p className="mt-3 text-sm leading-relaxed [word-break:auto-phrase]">{area.line}</p>
                <Link href={area.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold underline-offset-4 hover:underline">
                  {area.linkLabel} <span aria-hidden>&rarr;</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <ul data-lp-reveal className="lp-on-dark mt-3 grid grid-cols-3 bg-accent text-center text-sm font-bold text-inverse-fg sm:text-xl">
          {foundation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block px-1 py-5 underline-offset-4 hover:underline sm:py-6">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
