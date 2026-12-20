import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { getCaseWorks } from "@/components/sections/SelectedWorks";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  homePricing,
  homeProblems,
  homeProcessBadges,
  homeProcessIcons,
  homeSampleSlugs,
  homeStrengths,
} from "@/content/home";
import { hasVisibleInsights, insightsIntro, insightsNavItem } from "@/content/insights";
import { serviceFaq } from "@/content/services";
import {
  businessImpactMetrics,
  businessProfile,
  contactSteps,
  coreValues,
  proofRegistrations,
} from "@/content/site";
import { works } from "@/content/works";

import { LpIcon, type LpIconName } from "./LpIcon";

/**
 * トップページ（LP）の各セクション。「見出し＋1行＋絵」を基本にし、詳しい説明はリンク先のページへ案内する。
 * 文言は content 配下のデータから取り、ここで新しい事実は作らない。
 */

type Tone = "white" | "surface" | "dark";

const toneClass: Record<Tone, string> = {
  white: "bg-bg text-fg",
  surface: "bg-surface text-fg",
  dark: "bg-dark text-inverse-fg",
};

/** 順次表示の遅延。等間隔にせず、後ろほど詰める（全部が揃って動かないように） */
const staggerMs = [0, 70, 130, 180, 220, 250, 270, 290];
const delay = (index: number) =>
  ({ "--lp-delay": `${staggerMs[Math.min(index, staggerMs.length - 1)]}ms` }) as CSSProperties;

function LpSection({
  id,
  tone,
  eyebrow,
  title,
  line,
  more,
  children,
}: {
  id: string;
  tone: Tone;
  eyebrow: string;
  title: ReactNode;
  /** 見出しの下の1行。 */
  line?: ReactNode;
  /** 詳しい説明への案内（見出しの右に置く）。 */
  more?: { href: string; label: string };
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${toneClass[tone]} scroll-mt-16 border-t border-line/70 py-28 sm:py-40`}
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-lp-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-prose">
            <p className={`text-eyebrow font-medium uppercase ${dark ? "text-gold" : "text-accent"}`}>{eyebrow}</p>
            <h2 id={`${id}-title`} className="mt-4 text-h2 font-bold [word-break:auto-phrase]">
              {title}
            </h2>
            {line && (
              <p className={`mt-4 text-base sm:text-lg ${dark ? "text-inverse-fg/75" : "text-muted"}`}>{line}</p>
            )}
          </div>
          {more && (
            <Link
              href={more.href}
              className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-bold hover:underline ${
                dark ? "text-accent-on-dark" : "text-accent"
              }`}
            >
              {more.label} <span aria-hidden>&rarr;</span>
            </Link>
          )}
        </header>
        <div className="mt-14 sm:mt-20">{children}</div>
      </div>
    </section>
  );
}

/** アイコンを丸い面に置く（装飾） */
function IconBadge({ name, tone = "light" }: { name: LpIconName; tone?: "light" | "dark" }) {
  return (
    <span
      aria-hidden
      className={`flex size-12 shrink-0 items-center justify-center rounded-full ${
        tone === "dark" ? "bg-inverse-fg/10 text-accent-on-dark" : "bg-accent-soft text-accent"
      }`}
    >
      <LpIcon name={name} />
    </span>
  );
}

/** 2. 困りごと：短い一言のカード */
export function HomeProblems() {
  return (
    <LpSection id="problems" tone="surface" eyebrow="お悩み" title="こんな困りごとはありませんか？">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {homeProblems.map((problem, index) => (
          <li key={problem.text} data-lp-reveal style={delay(index)}>
            <div className="lp-card flex h-full items-center gap-5 border border-line bg-bg px-6 py-7">
              <IconBadge name={problem.icon} />
              <p className="min-w-0 text-base font-bold leading-snug text-fg [word-break:auto-phrase]">{problem.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div data-lp-reveal className="mt-14 flex justify-center">
        <a href="#services" className="lp-cta inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-bold text-inverse-fg">
          できることを見る <span aria-hidden>&darr;</span>
        </a>
      </div>
    </LpSection>
  );
}

/** 4. 強み：記号と短い見出し、営業実績の数字、経験領域への導線 */
export function HomeStrengths() {
  const impactHighlights = businessImpactMetrics.filter((metric) =>
    ["営業立ち上げ", "打ち合わせ創出"].includes(metric.label),
  );

  return (
    <LpSection
      id="strengths"
      tone="dark"
      eyebrow="強み"
      title="現場の経験を、仕組みと制作につなげます。"
      more={{ href: "/profile", label: "経歴を見る" }}
    >
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {homeStrengths.map((strength, index) => (
          <li key={strength.title} data-lp-reveal style={delay(index)}>
            <div className="lp-card flex h-full flex-col gap-5 border border-inverse-fg/15 bg-inverse-fg/[0.04] p-5 sm:p-7">
              <IconBadge name={strength.icon} tone="dark" />
              <p className="text-sm font-bold leading-snug text-inverse-fg sm:text-base [word-break:auto-phrase]">
                {strength.title}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-10 border-t border-inverse-fg/15 pt-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        {/* 営業実績（数字）。出典：site.ts businessImpactMetrics */}
        <dl data-lp-reveal className="grid gap-6 sm:grid-cols-2">
          {impactHighlights.map((metric) => (
            <div key={metric.label}>
              <dt className="text-xs font-medium text-inverse-fg/75">{metric.label}</dt>
              <dd className="mt-2 whitespace-nowrap text-[clamp(1.75rem,2.6vw,2.5rem)] font-bold leading-none tracking-tight text-accent-on-dark">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
        {/* これまでの経験と専門領域（名前だけ。説明は各リンク先にある） */}
        <ul className="grid gap-3 sm:grid-cols-3">
          {coreValues.map((value, index) => (
            <li key={value.title} data-lp-reveal style={delay(index)}>
              <Link
                href={value.href}
                className="lp-card group flex h-full items-center justify-between gap-3 border border-inverse-fg/15 bg-inverse-fg/[0.04] px-5 py-4 hover:border-gold"
              >
                <span className="text-sm font-bold text-inverse-fg [word-break:auto-phrase]">{value.title}</span>
                <span aria-hidden className="text-accent-on-dark">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </LpSection>
  );
}

/** 5. 進め方：3ステップの図 */
export function HomeProcess() {
  return (
    <LpSection
      id="home-flow"
      tone="white"
      eyebrow="進め方"
      title="相談の流れ"
      more={{ href: "/contact", label: "流れの詳細を見る" }}
    >
      <ol data-lp-reveal className="relative grid gap-10 sm:grid-cols-3 sm:gap-6">
        {/* 3つの円をつなぐ線（装飾）。画面に入ると左から伸びる */}
        <span aria-hidden className="lp-line absolute left-[16.6%] right-[16.6%] top-10 hidden h-0.5 bg-accent sm:block" />
        {contactSteps.map((step, index) => (
          <li key={step.title} className="relative flex items-center gap-5 sm:flex-col sm:text-center">
            <span className="relative z-10 flex size-20 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-bg text-accent">
              <LpIcon name={homeProcessIcons[index]} className="size-8" />
              <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-inverse-fg">
                {index + 1}
              </span>
            </span>
            <div className="sm:mt-6">
              <h3 className="text-h3 font-bold [word-break:auto-phrase]">{step.title}</h3>
              <p className="mt-2 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
                {homeProcessBadges[index]}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </LpSection>
  );
}

/** 6. 料金の考え方：数字で見せる（固定料金は書かない） */
export function HomePricing() {
  const { free, quote, note } = homePricing;
  return (
    <LpSection id="pricing" tone="surface" eyebrow="料金" title="料金の考え方" line={note}>
      <div className="grid items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6">
        <div data-lp-reveal className="lp-card flex flex-col items-center justify-center border-2 border-accent bg-bg px-6 py-12 text-center">
          <p className="text-sm font-bold text-muted">{free.label}</p>
          <p className="mt-3 text-[clamp(3rem,7vw,5rem)] font-bold leading-none tracking-tight text-accent">{free.big}</p>
          <p className="mt-3 rounded-full bg-accent px-4 py-1 text-sm font-bold text-inverse-fg">{free.unit}</p>
        </div>
        <span aria-hidden data-lp-reveal style={delay(1)} className="flex items-center justify-center text-3xl text-accent md:text-4xl">
          <span className="md:hidden">&darr;</span>
          <span className="hidden md:inline">&rarr;</span>
        </span>
        <div data-lp-reveal style={delay(2)} className="lp-card flex flex-col items-center justify-center border border-line bg-bg px-6 py-12 text-center">
          <p className="text-sm font-bold text-muted">{quote.label}</p>
          <p className="mt-3 text-[clamp(2rem,4.6vw,3.25rem)] font-bold leading-none tracking-tight text-fg">{quote.big}</p>
          <p className="mt-3 text-sm font-bold text-muted">{quote.unit}</p>
        </div>
      </div>
    </LpSection>
  );
}

/** 7. 実績・見本：制作見本3件の画面を大きく見せる。id="works" は他ページからの /#works リンクの受け皿 */
export function HomeShowcase() {
  const samples = homeSampleSlugs
    .map((slug) => works.find((work) => work.slug === slug))
    .filter((work): work is (typeof works)[number] => Boolean(work));
  const [lead, ...rest] = samples;

  const sampleCard = (work: (typeof samples)[number], big: boolean) => (
    <Link
      href={`/works#work-${work.slug}`}
      className="lp-card group flex h-full flex-col overflow-hidden border border-line bg-bg hover:border-gold"
    >
      {work.image && (
        <div className={`relative overflow-hidden border-b border-line bg-surface ${big ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}>
          <Image
            src={work.image}
            alt={work.imageAlt ?? ""}
            fill
            sizes={big ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
            className="lp-zoom object-cover object-top"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span className="min-w-0 truncate text-base font-bold text-fg">{work.title}</span>
        <StatusBadge kind={work.statusKind} label={work.statusLabelJa} />
      </div>
    </Link>
  );

  return (
    <LpSection
      id="works"
      tone="white"
      eyebrow="実績・見本"
      title="作ったものを、見て確かめられます。"
      line="制作見本は架空の題材です（受注実績ではありません）。"
      more={{ href: "/works", label: "すべての制作物と事例を見る" }}
    >
      {lead && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-2">
          <div data-lp-reveal className="min-w-0 lg:row-span-2">
            {sampleCard(lead, true)}
          </div>
          {rest.map((work, index) => (
            <div key={work.slug} data-lp-reveal style={delay(index + 1)} className="min-w-0">
              {sampleCard(work, false)}
            </div>
          ))}
        </div>
      )}

      {/* 運用中・試作の制作物と、講師・登壇（名前と状態だけ。詳細は /works・/profile） */}
      <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <ul className="flex flex-wrap gap-3">
          {getCaseWorks().map((work, index) => (
            <li key={work.slug} data-lp-reveal style={delay(index)}>
              <Link
                href={`/works#work-${work.slug}`}
                className="lp-card inline-flex items-center gap-3 border border-line bg-bg px-4 py-3 hover:border-gold"
              >
                <span className="text-sm font-bold text-fg">{work.title}</span>
                <StatusBadge kind={work.statusKind} label={work.statusLabelJa} />
              </Link>
            </li>
          ))}
        </ul>
        <div data-lp-reveal>
          <Link
            href="/profile#speaking"
            className="lp-card group flex items-center gap-4 border border-line bg-surface px-5 py-4 hover:border-gold"
          >
            <IconBadge name="book" />
            <span className="min-w-0">
              <span className="block text-sm font-bold text-fg">講師・登壇の記録</span>
              {proofRegistrations.map((item) => (
                <span key={item} className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent">登録済み</span>
                  {item}
                </span>
              ))}
            </span>
            <span aria-hidden className="ml-auto text-accent">&rarr;</span>
          </Link>
        </div>
      </div>
    </LpSection>
  );
}

/** 事業者情報（要点だけ。全項目は /profile の表にある） */
const profileKeys = ["事業者", "所在地", "活動形態"];

export function HomeProfileStrip() {
  const rows = businessProfile.filter((row) => profileKeys.includes(row.label));
  return (
    <section
      id="home-business-profile"
      aria-labelledby="home-business-profile-title"
      className="border-t border-line/70 bg-bg py-16 sm:py-20"
    >
      <div data-lp-reveal className="mx-auto flex w-full max-w-page flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="home-business-profile-title" className="text-eyebrow font-medium uppercase text-accent">
          プロフィール
        </h2>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-xs text-muted">{row.label}</dt>
              <dd className="mt-1 text-base font-bold text-fg">{row.value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/profile" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
          経歴・実績を見る <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </section>
  );
}

/** Insights への案内（見出しと一覧へのリンクだけ。説明文は /insights の冒頭にある）。表示できる記事がない環境では出さない */
export function HomeInsightsStrip() {
  if (!hasVisibleInsights()) return null;
  return (
    <section
      id="home-insights"
      aria-labelledby="home-insights-title"
      className="border-t border-line/70 bg-surface py-16 sm:py-20"
    >
      <div data-lp-reveal className="mx-auto flex w-full max-w-page flex-col gap-6 px-5 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <IconBadge name="book" />
          <div>
            <p className="text-eyebrow font-medium uppercase text-accent">{insightsIntro.eyebrow}</p>
            <h2 id="home-insights-title" className="mt-2 text-h3 font-bold [word-break:auto-phrase]">
              {insightsIntro.title}
            </h2>
          </div>
        </div>
        <Link
          href={insightsNavItem.href}
          className="lp-cta inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-fg/20 bg-bg px-5 py-3 text-sm font-medium text-fg hover:border-fg/50 sm:self-auto"
        >
          記事の一覧を見る <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </section>
  );
}

/**
 * 8. よくある質問。/services と同じ serviceFaq から、相談前に特に聞かれる3件（相談だけ・小規模・費用）だけを置く。
 * 全5件は /services にある。開くまで回答は表示しない。
 */
const homeFaqQuestions = ["相談だけでも大丈夫ですか？", "小規模な会社や個人事業主でも依頼できますか？", "どのくらいの費用がかかりますか？"];

export function HomeFaq() {
  const items = serviceFaq.filter((item) => homeFaqQuestions.includes(item.question));
  return (
    <LpSection
      id="home-faq"
      tone="surface"
      eyebrow="よくある質問"
      title="ご相談の前に"
      more={{ href: "/services#service-faq", label: "質問をすべて見る" }}
    >
      <div data-lp-reveal>
        <FaqAccordion items={items} />
      </div>
    </LpSection>
  );
}

/** 9. CTA 帯（旧トップの HomePageLinks と同じ文言・リンク） */
const basePageLinks = [
  { href: "/services", label: "サービス" },
  { href: "/works", label: "実績" },
  { href: "/profile", label: "プロフィール" },
];

export function HomeCta() {
  const pageLinks = hasVisibleInsights()
    ? [...basePageLinks.slice(0, 2), { ...insightsNavItem }, ...basePageLinks.slice(2)]
    : basePageLinks;
  return (
    <section
      id="home-contact"
      aria-labelledby="home-contact-title"
      className="relative isolate overflow-hidden bg-dark py-28 text-inverse-fg sm:py-40"
    >
      <span aria-hidden className="lp-shape absolute -right-16 -top-16 -z-10 size-64 rounded-full" />
      <span
        aria-hidden
        className="lp-shape absolute -bottom-10 right-[20%] -z-10 hidden size-28 rounded-2xl sm:block"
        style={{ "--lp-float-duration": "10s", "--lp-float-delay": "-3s" } as CSSProperties}
      />
      <div data-lp-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="text-eyebrow font-medium uppercase text-gold">お問い合わせ</p>
        <h2 id="home-contact-title" className="mt-4 max-w-prose text-h2 font-bold [word-break:auto-phrase]">
          まずは、課題整理からご相談ください。
        </h2>
        <p className="mt-5 max-w-prose text-base leading-relaxed text-inverse-fg/75 sm:text-lg">
          「何をAI化すべきか分からない」「ツールにするべきか判断できない」といった段階でも構いません。
        </p>
        <div className="mt-10 flex flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
          <Link
            href="/contact"
            className="lp-cta inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-sm font-bold text-dark"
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
      </div>
    </section>
  );
}
