import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";

import { CaseStudy } from "@/components/sections/CaseStudy";
import { CaseWorks, WorksList } from "@/components/sections/SelectedWorks";
import { WorksFilter } from "@/components/sections/WorksFilter";
import { caseStudies } from "@/content/caseStudies";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";
import { publicTools, workFilters, works } from "@/content/works";

const title = "制作物・取り組み事例｜ポートフォリオ";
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

export default function WorksPage() {
  return (
    <>
      <section aria-labelledby="works-page-title" className="border-t border-line/70 bg-bg py-4">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-accent">制作物／事例紹介</p>
          <h1 id="works-page-title" className="mt-3 max-w-[19ch] text-display font-bold [text-wrap:balance] [word-break:auto-phrase]">
            制作物・取り組み事例
          </h1>
          <p className="mt-4 max-w-prose text-base leading-loose text-muted sm:text-lg">
            SES営業・採用の経験をもとに、業務ツールやWebサイトを制作しています。実際に運用しているものから、検証中の試作まで掲載しています。
          </p>

          <nav aria-label="ページ内目次" className="mt-3 max-w-prose border-t border-line pt-2">
            <ul className="space-y-1 text-sm">
              <li>
                <a href="#case-works" className="font-medium text-accent hover:underline">
                  制作実績
                </a>
              </li>
              <li>
                <a href="#works" className="font-medium text-accent hover:underline">
                  その他の制作物
                </a>
              </li>
              <li>
                <a href="#case-study" className="font-medium text-accent hover:underline">
                  詳しい取り組み事例
                </a>
                <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-muted">
                  {caseStudies.map((study) => (
                    <li key={study.id}>
                      <a href={`#${study.id}`} className="hover:text-fg hover:underline [word-break:auto-phrase]">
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

      <section aria-label="ご相談への案内" className="border-t border-line/70 bg-surface py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-page flex-wrap items-center gap-x-6 gap-y-3 px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-fg/20 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/50"
          >
            相談内容を見る <span aria-hidden>&rarr;</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            お問い合わせ <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
