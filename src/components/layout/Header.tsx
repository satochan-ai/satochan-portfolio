import Link from "next/link";

import { headerCta, navItems, site } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        本文へスキップ
      </a>
      <div className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-sm font-bold tracking-tight sm:text-base"
        >
          {site.name}
          <span className="ml-2 hidden text-xs font-normal text-muted sm:inline">
            {site.tagline}
          </span>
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
            href={headerCta.href}
            className="ml-2 whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
          >
            {headerCta.label}
          </Link>
        </nav>
      </div>
      <nav aria-label="サイト（モバイル）" className="overflow-x-auto border-t border-line/70 lg:hidden">
        <ul className="flex w-max min-w-full items-center gap-1 px-5 sm:px-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block whitespace-nowrap rounded-md px-3 py-3 text-sm text-muted decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-fg hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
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
