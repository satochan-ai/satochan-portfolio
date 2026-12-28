import Link from "next/link";

import { homeHeaderBrand, homeHeaderCta } from "@/content/home";
import { hasVisibleInsights, insightsNavItem } from "@/content/insights";
import { businessProfile, navItems as baseNavItems, type NavItem } from "@/content/site";

/** 共通ヘッダーと同じ並び（Insights は表示できる記事があるときだけ /works の後ろ） */
function getNavItems(): NavItem[] {
  if (!hasVisibleInsights()) return baseNavItems;
  const index = baseNavItems.findIndex((item) => item.href === "/works");
  const items = [...baseNavItems];
  items.splice(index + 1, 0, { ...insightsNavItem });
  return items;
}

/**
 * TOP（LP）専用の細い固定ヘッダー。共通の Header は TOP でだけ非表示にしている（globals.css）。
 * 氏名とサイト名称（2段表示）と「初回30分無料相談」ボタンを常に表示し、下端の金色の線がスクロール量に合わせて伸びる。
 */
export function LpHeader() {
  const name = businessProfile.find((row) => row.label === "事業者")?.value;
  const navItems = getNavItems();
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        本文へスキップ
      </a>
      <div className="mx-auto flex h-14 w-full max-w-[75rem] items-center justify-between gap-2 px-5 min-[360px]:gap-4 sm:px-8">
        {/* 上に小さく氏名、下にサイト名称の2段。1行だと幅375px以下で相談ボタンが画面外に出るため */}
        <Link href="/" className="flex flex-col whitespace-nowrap font-bold tracking-tight text-fg">
          <span className="text-[11px] leading-[14px]">{name}</span>
          <span className="text-sm leading-[18px]">{homeHeaderBrand}</span>
        </Link>
        <nav aria-label="サイト" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-muted decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-fg hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="lp-cta ml-0 whitespace-nowrap rounded-full min-[360px]:ml-2 bg-accent px-4 py-2 text-xs font-bold text-inverse-fg sm:text-sm"
          >
            {homeHeaderCta}
          </Link>
        </nav>
      </div>
      {/* 1024px 未満：共通ヘッダーと同じ2段目のメニュー。高さ（44px＋罫線1px）は HomeHero・HomeFlow の位置計算でも使う */}
      <nav aria-label="サイト（モバイル）" className="overflow-x-auto border-t border-line/70 lg:hidden">
        <ul className="flex w-full items-center px-2 sm:w-max sm:min-w-full sm:gap-1 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href} className="flex-auto sm:flex-none">
              <Link
                href={item.href}
                className="block whitespace-nowrap rounded-md px-1 py-3 text-center text-[clamp(0.75rem,3.7vw,0.875rem)] leading-5 text-muted decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-fg hover:underline focus-visible:-outline-offset-2 sm:px-3 sm:text-sm"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* ページ全体を通る金色の線の始まり。スクロール量に合わせて伸びる */}
      <span aria-hidden className="lp-progress absolute inset-x-0 -bottom-px h-0.5 bg-gold" />
    </header>
  );
}
