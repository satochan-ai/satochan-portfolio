import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";

import { LpDrift } from "@/components/home/LpDrift";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { CaseWorks, WorksList } from "@/components/sections/SelectedWorks";
import { WorksFilter } from "@/components/sections/WorksFilter";
import { SvcMotion } from "@/components/services/SvcMotion";
import { caseStudies } from "@/content/caseStudies";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";
import { publicTools, workFilters, works } from "@/content/works";

const title = "制作物・取り組み事例｜SATOCHAN Works";
const description =
  "SES営業・採用の経験をもとに制作した業務ツールやWebサイト、公開ツール、詳しい取り組み事例を、運用中・デモ・試作といった公開状況とともに掲載しています。";
const siteUrl = getSiteUrl();

// 絞り込みの対象は、制作物と公開ツール。詳しい取り組み事例は常に表示する。
const filterTargets = [...works, ...publicTools];
const filterOptions = workFilters.map((filter) => ({
  ...filter,
  count: filterTargets.filter((item) => item.filters.includes(filter.value)).length,
}));

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/works" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/works" })),
  };
}

/**
 * /works。TOP・/services と地続きの見せ方（濃緑のページヘッダー、白と薄緑の交互、濃緑の CTA 帯）。
 * 文言・構成・セクション順・リンク先・アンカーは変えない。動きは SvcMotion（順次表示・背景の漂い・停止ボタン）。
 */
export default function WorksPage() {
  return (
    <SvcMotion>
      {/* ページヘッダー：濃緑の色面。背景で TOP と同じ金色の線を弱く漂わせる */}
      <section aria-labelledby="works-page-title" className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-20 lg:py-24">
        <div className="absolute inset-0 -z-10 opacity-60">
          <LpDrift />
        </div>
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">制作物／事例紹介</p>
          <h1 id="works-page-title" className="mt-4 max-w-[19ch] text-[clamp(2.125rem,4.2vw,3.75rem)] font-bold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]">
            制作物・取り組み事例
          </h1>
          <p className="mt-5 max-w-prose text-base leading-loose text-inverse-fg/85 sm:text-lg">
            SES営業・採用の経験をもとに、業務ツールやWebサイトを制作しています。実際に運用しているものから、検証中の試作まで掲載しています。
          </p>

          <nav aria-label="ページ内目次" className="mt-6 max-w-prose border-t border-inverse-fg/20 pt-4">
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#case-works" className="font-bold text-accent-on-dark underline-offset-4 hover:underline">
                  制作実績
                </a>
              </li>
              <li>
                <a href="#works" className="font-bold text-accent-on-dark underline-offset-4 hover:underline">
                  その他の制作物
                </a>
              </li>
              <li>
                <a href="#case-study" className="font-bold text-accent-on-dark underline-offset-4 hover:underline">
                  詳しい取り組み事例
                </a>
                {/* 768px 以上は1行に固定する（書体の読み込み前だけ2行になり、下の内容がずれるのを防ぐ）。事例を増やすときは幅を見直す */}
                <ul className="mt-1.5 flex flex-wrap md:flex-nowrap md:whitespace-nowrap gap-x-5 gap-y-1.5 text-inverse-fg/80">
                  {caseStudies.map((study) => (
                    <li key={study.id}>
                      <a href={`#${study.id}`} className="underline-offset-4 hover:text-inverse-fg hover:underline [word-break:auto-phrase]">
                        {study.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      <WorksFilter options={filterOptions} total={filterTargets.length}>
        <CaseWorks />

        <WorksList />
      </WorksFilter>

      <CaseStudy />

      {/* CTA：TOP の最終 CTA と同じ濃緑の帯。背景で金色の線が漂い、金色の線とボタンで締める */}
      <section aria-label="ご相談への案内" className="lp-on-dark relative isolate overflow-hidden border-t border-gold/40 bg-dark py-14 text-inverse-fg sm:py-16">
        <LpDrift variant="b" />
        <div data-svc-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
          <span aria-hidden className="svc-line svc-line-x block h-0.5 w-full bg-gold" />
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/services"
              className="svc-press inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark sm:text-base"
            >
              相談内容を見る <span aria-hidden>&rarr;</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline"
            >
              お問い合わせ <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </SvcMotion>
  );
}
