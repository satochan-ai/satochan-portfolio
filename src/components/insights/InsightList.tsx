"use client";

import Link from "next/link";
import { useState } from "react";

export type InsightListItem = {
  slug: string;
  title: string;
  category: string;
  /** 画面に表示するカテゴリ名 */
  categoryLabel: string;
  summary: string;
  /** 公開日（YYYY-MM-DD）と表示用の文字列。未公開（下書き）は null */
  publishedAt: string | null;
  publishedLabel: string | null;
  isDraft: boolean;
};

const ALL = "all";

/**
 * Insights 一覧とカテゴリ絞り込み。
 * 絞り込みは button（aria-pressed）で、Tab と Enter / Space で操作できる。
 * 受け取るのは、現在の環境で表示してよい記事の要約だけ。
 */
export function InsightList({
  items,
  categories,
}: {
  items: InsightListItem[];
  categories: { value: string; label: string }[];
}) {
  const [selected, setSelected] = useState<string>(ALL);
  const filtered = selected === ALL ? items : items.filter((item) => item.category === selected);
  const options = [{ value: ALL, label: "すべて" }, ...categories];

  return (
    <div>
      {categories.length > 1 && (
        <div role="group" aria-label="カテゴリで絞り込む" className="flex flex-wrap gap-2">
          {options.map((option) => {
            const active = option.value === selected;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(option.value)}
                className={`btn-press rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? "border-accent bg-accent text-bg"
                    : "border-line bg-bg text-muted hover:border-accent hover:text-fg"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {filtered.length}件の記事を表示しています
      </p>

      <ol className="mt-8 border-t border-line">
        {filtered.map((item) => (
          <li key={item.slug} className="border-b border-line">
            <article className="group relative grid gap-2 py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted sm:flex-col sm:items-start sm:gap-y-2">
                <span className="font-mono text-accent">{item.categoryLabel}</span>
                <span>
                  {item.publishedAt && item.publishedLabel ? (
                    <time dateTime={item.publishedAt}>{item.publishedLabel}</time>
                  ) : (
                    "公開日：未定"
                  )}
                </span>
                {item.isDraft && (
                  <span className="rounded border border-gold px-1.5 py-0.5 text-[0.6875rem] text-fg">下書き</span>
                )}
              </div>
              <div>
                <h2 className="text-h3 font-bold text-fg [word-break:auto-phrase]">
                  <Link
                    href={`/insights/${item.slug}`}
                    className="after:absolute after:inset-0 group-hover:text-accent group-hover:underline"
                  >
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
                <span aria-hidden className="mt-3 inline-block text-sm font-medium text-accent">
                  記事を読む &rarr;
                </span>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
