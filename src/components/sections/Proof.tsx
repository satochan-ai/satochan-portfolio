import Link from "next/link";

import {
  businessImpactMetrics,
  proofPoints,
  proofRegistrations,
} from "@/content/site";

export function Proof() {
  const footnotes = proofPoints.filter((point) => point.footnote);

  return (
    <section
      id="proof"
      aria-label="実績サマリー"
      className="border-t border-line/70 bg-bg py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="mb-10 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
          営業と採用の現場で、どこで仕事が止まるか、どんな例外が起きるかを見てきました。
        </p>
        {/* 実績の帯。読み上げ順はラベル → 数値のまま、見た目だけ数値を先に出す */}
        <dl className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {proofPoints.map((point, index) => (
            <div key={point.label} className="group flex min-w-0 flex-col py-7 sm:px-8 sm:py-10 sm:first:pl-0">
              <dt className="mt-3 flex items-baseline gap-2 text-sm font-medium text-fg">
                <span aria-hidden className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {point.label}
              </dt>
              <dd className="order-first text-[clamp(2.75rem,6vw,4.25rem)] font-bold leading-none tracking-tight text-accent transition-colors duration-200 group-hover:text-accent-hover">
                {point.value}
                {point.unit && (
                  <span className="ml-0.5 align-super text-[0.45em] font-semibold text-muted">
                    {point.unit}
                  </span>
                )}
                {point.footnote && (
                  <a
                    href="#proof-note"
                    aria-label={`※${footnotes.indexOf(point) + 1} の注記へ`}
                    className="ml-1 align-super font-sans text-[0.3em] font-medium text-muted hover:text-fg"
                  >
                    ※{footnotes.indexOf(point) + 1}
                  </a>
                )}
              </dd>
              {point.note && (
                <dd className="mt-2 text-xs leading-relaxed text-muted">
                  {point.note}
                </dd>
              )}
            </div>
          ))}
        </dl>

        {proofRegistrations.length > 0 && (
          <ul className="mt-8 space-y-1">
            {proofRegistrations.map((item) => (
              <li key={item} className="flex gap-2 text-sm font-medium text-fg">
                <span
                  aria-hidden
                  className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        )}

        {footnotes.length > 0 && (
          <ul id="proof-note" className="mt-8 space-y-1 scroll-mt-24">
            {footnotes.map((point) => (
              <li key={point.label} className="text-xs leading-relaxed text-muted">
                ※{footnotes.indexOf(point) + 1} {point.footnote}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Business Impact。立ち上げ・仕組み化まで担った範囲を示す（/profile に表示）。 */
export function BusinessImpact() {
  return (
    <section
      id="business-impact"
      aria-labelledby="business-impact-title"
      className="border-t border-line/70 bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="text-eyebrow font-medium uppercase text-accent">
          営業実績
        </p>
        <h2 id="business-impact-title" className="mt-3 text-h3 font-bold">
          営業チームの立ち上げから、
          <br />
          教育・KPI管理まで。
        </h2>
        <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
          新規開拓の立ち上げから、打ち合わせ創出、若手教育、KPI管理まで、営業が継続して動く状態をつくってきました。
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-0">
          {businessImpactMetrics.map((metric) => (
            <div key={metric.label} className="group min-w-0">
              <dt className="text-sm font-medium text-fg">{metric.label}</dt>
              <dd className="mt-2 text-xl font-bold tracking-tight text-accent transition-colors duration-200 group-hover:text-accent-hover sm:text-2xl">
                {metric.value}
              </dd>
              <dd className="mt-2 text-xs leading-relaxed text-muted">
                {metric.description}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-prose text-sm leading-relaxed text-muted sm:text-base">
          営業組織の立ち上げ、人材育成、KPI管理に携わってきた経験をもとに、AIを活用した業務改善や仕組みづくりに取り組んでいます。個人の業務で実践・検証した仕組みを、営業・採用業務の標準化や組織全体の業務改善につなげていくことを目指しています。
        </p>
      </div>
    </section>
  );
}

/**
 * トップ用の Business Impact 要点。/profile の Business Impact から、数字を含む項目だけを抜粋する。
 */
const businessImpactHighlightLabels = ["営業立ち上げ", "打ち合わせ創出"];

export function BusinessImpactHighlights() {
  const highlights = businessImpactMetrics.filter((metric) =>
    businessImpactHighlightLabels.includes(metric.label),
  );

  return (
    <section
      id="business-impact-summary"
      aria-labelledby="business-impact-summary-title"
      className="border-t border-line/70 bg-bg py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <p className="text-eyebrow font-medium uppercase text-accent">
          営業実績
        </p>
        <h2 id="business-impact-summary-title" className="mt-3 text-h3 font-bold">
          営業チームの立ち上げから、
          <br />
          教育・KPI管理まで。
        </h2>

        <dl className="mt-8 grid grid-cols-1 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-0">
          {highlights.map((metric) => (
            <div key={metric.label} className="group min-w-0">
              <dt className="text-sm font-medium text-fg">{metric.label}</dt>
              <dd className="mt-2 text-xl font-bold tracking-tight text-accent transition-colors duration-200 group-hover:text-accent-hover sm:text-2xl">
                {metric.value}
              </dd>
              <dd className="mt-2 text-xs leading-relaxed text-muted">
                {metric.description}
              </dd>
            </div>
          ))}
        </dl>

        <Link
          href="/profile#business-impact"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          プロフィール <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
