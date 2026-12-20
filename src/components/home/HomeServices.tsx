"use client";

import Link from "next/link";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import { formatServiceNumber, otherConsultationAnchorId, type Service } from "@/content/services";

import { useLpMotion } from "./LpMotion";

type Product = { no: string; steps: string[]; service: Service };

const staggerMs = [0, 70, 130, 180];

/**
 * 3. できること：サービスを商品カードで見せ、選んだカードの詳細（対象・できること・進め方）を下に表示する。
 * - タブの操作（WAI-ARIA Tabs）：クリック・Enter/Space、左右キーで移動、Home/End で端へ
 * - 詳細パネルは全サービス分を HTML に出し、選んでいないものは hidden にする（JS なしでも1件目は読める）
 * - 文言は services.ts の home / support / after / deliverables をそのまま使う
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
      className="scroll-mt-16 border-t border-line/70 bg-surface py-24 text-fg sm:py-32"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-lp-reveal className="max-w-prose">
          <p className="text-eyebrow font-medium uppercase text-accent">できること</p>
          <h2 id="services-title" className="mt-4 text-h2 font-bold [word-break:auto-phrase]">
            ご相談いただけるサービス
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            SES営業と採用の実務経験をもとに、次の4つの領域でご相談を受けています。カードを選ぶと、下に詳しい内容が切り替わります。
          </p>
        </header>

        <div role="tablist" aria-label="サービス" className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => {
            const selected = index === active;
            return (
              <div key={product.no} data-lp-reveal style={{ "--lp-delay": `${staggerMs[index] ?? 0}ms` } as CSSProperties}>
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
                  className={`lp-card flex h-full w-full flex-col border-2 p-6 text-left ${
                    selected ? "border-accent bg-bg" : "border-transparent bg-bg hover:border-gold"
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-accent">{formatServiceNumber(index)}</span>
                  <span className="mt-2 text-h3 font-bold text-fg [word-break:auto-phrase]">
                    {product.service.home.title}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                    {product.service.home.example}
                  </span>
                  <span
                    className={`mt-auto pt-4 text-sm font-medium ${selected ? "text-accent" : "text-muted"}`}
                    aria-hidden
                  >
                    {selected ? "表示中 ↓" : "詳しく見る"}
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
              className="mt-6 scroll-mt-24 rounded-card border border-line bg-bg p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
                <div>
                  <p className="font-mono text-xs font-bold text-accent">{formatServiceNumber(index)}</p>
                  <h3 className="mt-2 text-h2 font-bold [word-break:auto-phrase]">{service.home.title}</h3>

                  <h4 className="mt-6 text-sm font-bold text-fg">こんなときに</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{service.problem}</p>

                  <h4 className="mt-5 text-sm font-bold text-fg">できること</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{service.home.support}</p>

                  <h4 className="mt-5 text-sm font-bold text-fg">目指す状態</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{service.after}</p>
                </div>

                <div className="flex flex-col gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-fg">進め方</h4>
                    <ol className="mt-3 space-y-2">
                      {product.steps.map((step, stepIndex) => (
                        <li key={step} className="flex items-start gap-3 text-sm text-fg">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-inverse-fg">
                            {stepIndex + 1}
                          </span>
                          <span className="pt-0.5 [word-break:auto-phrase]">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {service.deliverables.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-fg">お渡しするものの例</h4>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-sm">
                    <Link href={`/services#service-${service.no}`} className="font-medium text-accent hover:underline">
                      相談内容を見る <span aria-hidden>&rarr;</span>
                    </Link>
                    {service.home.links.map((link) => (
                      <Link key={link.href} href={link.href} className="text-muted hover:text-accent hover:underline">
                        {service.home.relatedLabel}：{link.label}
                      </Link>
                    ))}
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
