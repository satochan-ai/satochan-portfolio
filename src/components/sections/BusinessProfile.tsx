import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { businessProfile, profileStatement } from "@/content/site";

/** 事業者情報の表。文言は site.ts の businessProfile をそのまま表示する。 */
function BusinessProfileTable() {
  return (
    <dl className="max-w-3xl border-t border-line">
      {businessProfile.map((row) => (
        <div
          key={row.label}
          className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
        >
          <dt className="text-sm font-medium text-muted">{row.label}</dt>
          <dd className="text-sm leading-relaxed text-fg [word-break:auto-phrase]">
            {row.href ? (
              <Link href={row.href} className="font-medium text-accent hover:text-accent-hover hover:underline">
                {row.value}
              </Link>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** /profile 冒頭の事業者情報。ページの見出し（h1）を兼ねる。 */
export function BusinessProfile() {
  return (
    <Section id="business-profile" eyebrow="プロフィール" title="プロフィール" titleAs="h1">
      <div className="mb-10 max-w-prose">
        {/* 氏名は事業者情報の表と同じデータを使う */}
        <p className="text-h3 font-bold">{businessProfile.find((row) => row.label === "事業者")?.value}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted [word-break:auto-phrase] sm:text-base">
          {profileStatement}
        </p>
      </div>
      <BusinessProfileTable />
    </Section>
  );
}

/** トップの「プロフィール」要約。/profile と同じ表を置き、詳細ページへ案内する。 */
export function BusinessProfileSummary() {
  return (
    <Section id="home-business-profile" eyebrow="プロフィール" title="プロフィール" tone="surface" roomy>
      <BusinessProfileTable />
      <Link
        href="/profile"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
      >
        経歴・実績を見る <span aria-hidden>&rarr;</span>
      </Link>
    </Section>
  );
}
