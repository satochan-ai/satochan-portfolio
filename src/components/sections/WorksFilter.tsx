"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

const ALL = "all";
const SCOPE_ID = "works-filter";

/**
 * /works の制作物の絞り込み。操作は Insights のカテゴリ絞り込みに合わせ、見た目は TOP のボタンの決まり
 * （角丸の全幅ボタン、選んだものは Verdy Green の塗り＋太字＋影、押すと少し沈む）に揃える。
 * カードはサーバー側で全件描画し、ここでは CSS で出し分けるだけにする。
 * - カード：data-work-categories（空白区切りの分類）
 * - 見出しを含むまとまり：data-work-group（該当カードがなければまとまりごと隠す）
 */
export function WorksFilter({
  options,
  total,
  children,
}: {
  options: { value: string; label: string; count: number }[];
  total: number;
  children: ReactNode;
}) {
  const [selected, setSelected] = useState<string>(ALL);
  const scopeRef = useRef<HTMLDivElement>(null);
  const count = options.find((option) => option.value === selected)?.count ?? total;
  const match = `[data-work-categories~="${selected}"]`;

  // 絞り込みで隠れている場所へのページ内リンクは、「すべて」に戻してから移動する。
  useEffect(() => {
    const reveal = (hash: string) => {
      const target = document.getElementById(hash.slice(1));
      if (!target || !scopeRef.current?.contains(target) || target.getClientRects().length > 0) {
        return null;
      }
      flushSync(() => setSelected(ALL));
      return target;
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href^="#"]');
      if (link) reveal(link.getAttribute("href") ?? "");
    };
    const onHashChange = () => reveal(window.location.hash)?.scrollIntoView();

    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <div id={SCOPE_ID} ref={scopeRef}>
      {selected !== ALL && (
        <style>{`#${SCOPE_ID} [data-work-categories]:not(${match}), #${SCOPE_ID} [data-work-group]:not(:has(${match})) { display: none; }`}</style>
      )}

      <div className="border-y border-line/70 bg-bg py-5">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <div role="group" aria-label="制作物を分類で絞り込む" className="flex flex-wrap gap-2.5">
            {[{ value: ALL, label: "すべて" }, ...options].map((option) => {
              const active = option.value === selected;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(option.value)}
                  className={`svc-press min-h-11 rounded-full border px-5 py-2.5 text-sm transition-colors ${
                    active
                      ? "border-accent bg-accent font-bold text-inverse-fg shadow-[0_8px_18px_-10px_color-mix(in_srgb,var(--color-dark)_60%,transparent)]"
                      : "border-line bg-bg font-medium text-fg hover:border-accent hover:text-accent"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {count}件の制作物を表示しています
          </p>
        </div>
      </div>

      {children}
    </div>
  );
}
