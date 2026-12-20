"use client";

import Link from "next/link";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { formatServiceNumber, otherConsultationAnchorId, type Service } from "@/content/services";

import { LpIcon, type LpIconName } from "./LpIcon";
import { useLpMotion } from "./LpMotion";

type Product = { no: string; icon: LpIconName; steps: string[]; service: Service };

const staggerMs = [0, 70, 130, 180];

/**
 * 3. できること：サービスを商品カード（アイコンと名前だけ）で見せ、選んだカードの詳細を下のパネルで切り替える。
 * - パネルは「こんなときに（1行）」「進め方（3ステップの図）」「お渡しするものの例」と、/services への案内だけにする
 *   （関連作品へのリンクは /services の各サービス欄にある）
 * - タブの操作（WAI-ARIA Tabs）：クリック・Enter/Space、左右キーで移動、Home/End で端へ
 * - 詳細パネルは全サービス分を HTML に出し、選んでいないものは hidden にする（JS なしでも1件目は読める）
 */
export function HomeServices({ products }: { products: Product[] }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const motionOn = useLpMotion();

  // スマホ幅ではカードが縦に並び、詳細が画面外に出るため、選んだら詳細までスクロールする
  const select = (index: number) => {
    setActive(index);
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    requestAnimationFrame(() => {
      panelRefs.current[index]?.scrollIntoView({ behavior: motionOn ? "smooth" : "auto", block: "start" });
    });
  };

  const focusTab = (index: number) => {
    const next = (index + products.length) % products.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: products.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      focusTab(keys[event.key]);
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-16 border-t border-line/70 bg-bg py-28 text-fg sm:py-40"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-lp-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-prose">
            <p className="text-eyebrow font-medium uppercase text-accent">できること</p>
            <h2 id="services-title" className="mt-4 text-h2 font-bold [word-break:auto-phrase]">
              ご相談いただけるサービス
            </h2>
          </div>
          <Link href="/services" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-accent hover:underline">
            サービスの詳細を見る <span aria-hidden>&rarr;</span>
          </Link>
        </header>

        <div role="tablist" aria-label="サービス" className="mt-14 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {products.map((product, index) => {
            const selected = index === active;
            return (
              <div key={product.no} data-lp-reveal className="min-w-0" style={{ "--lp-delay": `${staggerMs[index] ?? 0}ms` } as CSSProperties}>
                <button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${index}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`lp-card flex h-full w-full flex-col items-start gap-5 border-2 p-4 text-left sm:gap-6 sm:p-7 ${
                    selected ? "border-accent bg-accent-soft" : "border-line bg-bg hover:border-gold"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex size-14 items-center justify-center rounded-2xl ${
                      selected ? "bg-accent text-inverse-fg" : "bg-accent-soft text-accent"
                    }`}
                  >
                    <LpIcon name={product.icon} className="size-7" />
                  </span>
                  <span className="text-sm font-bold leading-snug text-fg [overflow-wrap:anywhere] [word-break:auto-phrase] sm:text-h3">
                    {product.service.home.title}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {products.map((product, index) => {
          const { service } = product;
          return (
            <div
              key={product.no}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              role="tabpanel"
              id={`${baseId}-panel-${index}`}
              aria-labelledby={`${baseId}-tab-${index}`}
              hidden={index !== active}
              tabIndex={0}
              className="mt-6 scroll-mt-24 rounded-card border border-line bg-surface p-6 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
                <div>
                  <p className="font-mono text-xs font-bold text-accent">{formatServiceNumber(index)}</p>
                  <h3 className="mt-2 text-h3 font-bold [word-break:auto-phrase]">{service.home.title}</h3>
                  <p className="mt-5 text-xs font-bold text-muted">こんなときに</p>
                  <p className="mt-1.5 text-base font-bold leading-relaxed text-fg [word-break:auto-phrase]">
                    {service.home.example}
                  </p>
                  {service.deliverables.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="rounded-full border border-accent/30 bg-bg px-3 py-1 text-xs font-medium text-accent">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col justify-between gap-8">
                  {/* 進め方の図：3つの点を線でつなぐ */}
                  <ol className="relative grid grid-cols-3 gap-3">
                    <span aria-hidden className="absolute left-[16.6%] right-[16.6%] top-5 h-0.5 bg-accent/40" />
                    {product.steps.map((step, stepIndex) => (
                      <li key={step} className="relative flex flex-col items-center text-center">
                        <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-accent font-mono text-sm font-bold text-inverse-fg">
                          {stepIndex + 1}
                        </span>
                        <span className="mt-3 text-xs font-bold leading-snug text-fg sm:text-sm [word-break:auto-phrase]">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
                    <Link href={`/services#service-${service.no}`} className="font-bold text-accent hover:underline">
                      相談内容を見る <span aria-hidden>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <p data-lp-reveal className="mt-10 border-l-2 border-accent pl-5">
          <Link
            href={`/services#${otherConsultationAnchorId}`}
            className="text-sm font-medium text-accent hover:text-accent-hover hover:underline [word-break:auto-phrase]"
          >
            SES営業・採用分野のご相談にも対応しています <span aria-hidden>&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
