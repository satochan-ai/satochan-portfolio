import Link from "next/link";

import { getCaseWorks } from "@/components/sections/SelectedWorks";
import { Section } from "@/components/ui/Section";
import { StaggerList } from "@/components/ui/StaggerList";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { hasVisibleInsights, insightsIntro, insightsNavItem } from "@/content/insights";
import { featuredServices, formatServiceNumber, otherConsultationAnchorId } from "@/content/services";
import { contactSteps, coreValues } from "@/content/site";

/**
 * トップページの要約セクション群。
 * 文言は content 配下のデータと既存セクションの見出しから抜粋し、ここで新しい説明文は作らない。
 */

/** これまでの経験と専門領域：能力の3領域を示し、関連する実績ページへ案内する。 */
export function CoreValues() {
  return (
    <section
      id="core-values"
      aria-labelledby="core-values-title"
      className="border-t border-line/70 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <h2 id="core-values-title" className="text-h3 font-bold">
          これまでの経験と専門領域
        </h2>
        <StaggerList className="mt-8 grid gap-5 sm:grid-cols-3">
          {coreValues.map((value) => (
            <li key={value.title}>
              <Link
                href={value.href}
                className="home-card group flex h-full flex-col border border-line bg-bg p-7 hover:border-gold"
              >
                <span className="text-h3 font-bold text-fg [word-break:auto-phrase]">
                  {value.title}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                  {value.body}
                </span>
                <span className="mt-auto pt-4 text-sm font-medium text-accent group-hover:underline">
                  関連実績を見る <span aria-hidden>&rarr;</span>
                </span>
              </Link>
            </li>
          ))}
        </StaggerList>
      </div>
    </section>
  );
}

/**
 * サービス要約：主力・提供サービス4件（03→05→06→04）を相談例1行で示し、/services の該当項目へ案内する。
 * SES営業・採用（01・02）はここに出さず、末尾の導線から /services の「その他のご相談」へつなぐ。
 */
export function ServicesSummary() {
  return (
    <Section
      id="what-i-do"
      eyebrow="サービス"
      title="ご相談いただけるサービス"
      lead="SES営業と採用の実務経験をもとに、次の4つの領域でご相談を受けています。まず今の業務の進め方を伺い、そのうえで何から手を付けるかを一緒に決めます。"
      tone="surface"
      roomy
    >
      <StaggerList className="grid gap-5 sm:grid-cols-2">
        {featuredServices.map((service, index) => (
          <li key={service.no}>
            <Link
              href={`/services#service-${service.no}`}
              className="home-card group flex h-full flex-col border border-line bg-bg p-7 hover:border-gold"
            >
              <span className="font-mono text-xs text-accent">{formatServiceNumber(index)}</span>
              <span className="mt-2 text-h3 font-bold text-fg [word-break:auto-phrase]">
                {service.home.title}
              </span>
              <span className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                {service.home.example}
              </span>
              <span className="mt-auto pt-4 text-sm font-medium text-accent group-hover:underline">
                相談内容を見る <span aria-hidden>&rarr;</span>
              </span>
            </Link>
          </li>
        ))}
      </StaggerList>

      <p className="mt-10 border-l-2 border-accent pl-5">
        <Link
          href={`/services#${otherConsultationAnchorId}`}
          className="text-sm font-medium text-accent hover:text-accent-hover hover:underline [word-break:auto-phrase]"
        >
          SES営業・採用分野のご相談にも対応しています <span aria-hidden>&rarr;</span>
        </Link>
      </p>
    </Section>
  );
}

/** 制作実績の要約：CASE の作品を1行ずつ示し、/works へ案内する。 */
export function WorksSummary() {
  return (
    <Section
      id="works"
      eyebrow="制作実績"
      eyebrowVariant="code"
      title="営業・採用の課題を、運用と試作で具体化。"
      tone="surface"
      roomy
    >
      <StaggerList as="ol" className="grid gap-3">
        {getCaseWorks().map((work) => (
          <li key={work.slug}>
            <Link
              href={`/works#work-${work.slug}`}
              className="home-card group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border border-line bg-bg px-5 py-5 hover:border-gold sm:flex sm:items-baseline sm:gap-6 sm:px-7"
            >
              <span className="font-mono text-xs text-muted">事例 {work.caseNo}</span>
              <span className="text-base font-bold text-fg group-hover:text-accent [word-break:auto-phrase]">
                {work.title}
              </span>
              <StatusBadge
                kind={work.statusKind}
                label={work.statusLabelJa}
              />
              <span
                aria-hidden
                className="col-start-2 row-span-3 row-start-1 self-center text-sm text-accent sm:ml-auto sm:self-auto"
              >
                &rarr;
              </span>
            </Link>
          </li>
        ))}
      </StaggerList>

      <div className="mt-10">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 rounded-full border border-fg/20 bg-bg px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/50"
        >
          すべての制作物と事例を見る
          <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </Section>
  );
}

/** ナビゲーションと同じラベル・並びにする（Insights は表示できる記事があるときだけ /works の後ろに入れる）。 */
const basePageLinks = [
  { href: "/services", label: "サービス" },
  { href: "/works", label: "実績" },
  { href: "/profile", label: "プロフィール" },
];

/** 相談の流れ：/contact の「問い合わせ後の流れ」と同じ contactSteps を表示する。 */
export function ConsultationFlow() {
  return (
    <Section id="home-flow" title="相談の流れ" roomy>
      <StaggerList as="ol" className="grid gap-x-6 gap-y-6 sm:grid-cols-3">
        {contactSteps.map((step, index) => (
          <li key={step.title} className="border-t-2 border-accent pt-5">
            <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-h3 font-bold [word-break:auto-phrase]">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
              {step.description}
            </p>
          </li>
        ))}
      </StaggerList>
    </Section>
  );
}

/**
 * Insights への短い案内。記事カードは並べず、説明と一覧へのリンクだけにする。
 * 表示できる記事がない環境（本番で下書きしかない間）では何も出さない。
 */
export function InsightsTeaser() {
  if (!hasVisibleInsights()) return null;
  return (
    <section
      id="home-insights"
      aria-labelledby="home-insights-title"
      className="border-t border-line/70 bg-bg py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <div className="home-panel flex flex-col gap-6 border border-line bg-surface p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-prose">
            <p className="text-eyebrow font-medium uppercase text-accent">{insightsIntro.eyebrow}</p>
            <h2 id="home-insights-title" className="mt-3 text-h3 font-bold [word-break:auto-phrase]">
              {insightsIntro.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{insightsIntro.description}</p>
          </div>
          <Link
            href={insightsNavItem.href}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-fg/20 bg-bg px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/50 lg:self-auto"
          >
            記事の一覧を見る
            <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/** 各ページへの導線と相談ボタン。 */
export function HomePageLinks() {
  const pageLinks = hasVisibleInsights()
    ? [...basePageLinks.slice(0, 2), { ...insightsNavItem }, ...basePageLinks.slice(2)]
    : basePageLinks;
  return (
    <Section
      id="home-contact"
      eyebrow="お問い合わせ"
      title="まずは、課題整理からご相談ください。"
      lead="「何をAI化すべきか分からない」「ツールにするべきか判断できない」といった段階でも構いません。"
      tone="dark"
      roomy
    >
      <div className="flex flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-bold text-dark shadow-sm transition hover:shadow-md motion-safe:hover:-translate-y-0.5"
        >
          相談する
        </Link>
        <nav aria-label="各ページへ">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {pageLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 font-medium text-inverse-fg decoration-gold decoration-2 underline-offset-[6px] hover:underline"
                >
                  {item.label} <span aria-hidden>&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
}
