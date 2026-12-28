import Link from "next/link";

import { Logo } from "@/components/ui/Logo";
import { hasVisibleInsights, insightsNavItem } from "@/content/insights";
import { headerCta, navItems as baseNavItems, site, type NavItem } from "@/content/site";

/** Insights は表示できる記事があるときだけ「実績」（/works）の後ろに入れる（本番で下書きしかない間は出さない）。 */
function getNavItems(): NavItem[] {
  if (!hasVisibleInsights()) return baseNavItems;
  const index = baseNavItems.findIndex((item) => item.href === "/works");
  const items = [...baseNavItems];
  items.splice(index + 1, 0, { ...insightsNavItem });
  return items;
}

export function Header() {
  const navItems = getNavItems();
  return (
    <header className="site-header sticky top-0 z-50 border-b border-dark bg-dark text-inverse-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        本文へスキップ
      </a>
      <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={site.name}
          className="flex min-h-11 shrink-0 items-center"
        >
          <Logo className="h-[clamp(1.125rem,5.4vw,1.75rem)] w-auto" />
          <span className="ml-4 hidden text-xs sm:inline lg:hidden xl:inline">
            {site.tagline}
          </span>
        </Link>

        <nav aria-label="サイト" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-inverse-fg decoration-gold decoration-2 underline-offset-[6px] hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={headerCta.href}
            className="btn-press ml-2 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-xs font-bold text-dark hover:bg-accent-on-dark sm:text-sm"
          >
            {headerCta.label}
          </Link>
        </nav>
      </div>
      <nav aria-label="サイト（モバイル）" className="overflow-x-auto border-t border-accent lg:hidden">
        {/* 640px 未満は全項目を画面幅に収める（文字は幅に応じて 12〜14px） */}
        <ul className="flex w-full items-center px-2 sm:w-max sm:min-w-full sm:gap-1 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href} className="flex-auto sm:flex-none">
              <Link
                href={item.href}
                className="block whitespace-nowrap rounded-md px-1 py-3 text-center text-[clamp(0.75rem,3.7vw,0.875rem)] leading-5 text-inverse-fg sm:px-3 sm:text-sm decoration-gold decoration-2 underline-offset-[6px] hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-on-dark"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
