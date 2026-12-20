"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Slide = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  status: string;
  sample: boolean;
};

/**
 * 4-5 実績・制作見本。制作画面を PC で画面幅の約半分の大きさで、横スクロール（スナップ付き）で1件ずつ見せる。
 * - 実在の制作物（運用中・デモ・試作）は緑のラベル、架空の制作見本は金の枠ラベルと断り書きで分ける
 * - 進み具合のバーと前後ボタン。ホバーで画像がわずかに拡大（scale 1.02）、クリックで /works の該当箇所へ
 */
export function HomeShowcase({ slides, sampleNotice }: { slides: Slide[]; sampleNotice: string }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = rail.scrollWidth - rail.clientWidth;
      setProgress(max > 0 ? rail.scrollLeft / max : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const rail = railRef.current;
    const first = rail?.querySelector<HTMLElement>("li");
    if (!rail || !first) return;
    rail.scrollBy({ left: dir * (first.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="works" aria-labelledby="works-title" className="lp-on-dark border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-24 lg:py-28">
      <div className="mx-auto flex w-full max-w-[75rem] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <header data-lp-reveal className="lp-mask-host">
          <p className="text-eyebrow font-medium uppercase text-gold">実績・制作見本</p>
          <h2 id="works-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
            <span className="lp-mask"><span>作ったものを、</span></span>
            <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>大きな画面で。</span></span>
          </h2>
        </header>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label="前の制作物へ" className="lp-cta flex size-12 items-center justify-center rounded-full border border-inverse-fg/40 text-lg text-inverse-fg hover:bg-inverse-fg/10">
            <span aria-hidden>&larr;</span>
          </button>
          <button type="button" onClick={() => step(1)} aria-label="次の制作物へ" className="lp-cta flex size-12 items-center justify-center rounded-full border border-inverse-fg/40 text-lg text-inverse-fg hover:bg-inverse-fg/10">
            <span aria-hidden>&rarr;</span>
          </button>
          <Link href="/works" className="ml-2 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            すべて見る <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>

      <ul
        ref={railRef}
        className="lp-rail mt-8 flex gap-6 overflow-x-auto px-5 pb-4 sm:mt-12 sm:px-8 lg:px-[max(2rem,calc((100vw-75rem)/2+2rem))]"
        aria-label="制作物の一覧（横にスクロールできます）"
      >
        {slides.map((slide) => (
          <li key={slide.slug} className="lp-slide w-[85%] shrink-0 sm:w-[60%] lg:w-[min(52vw,44rem)]">
            <Link href={`/works#work-${slide.slug}`} className="lp-card group block overflow-hidden border border-inverse-fg/15 bg-inverse-fg/[0.04]">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 44rem, 85vw"
                  className="lp-zoom object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="min-w-0">
                  <p className="text-xs text-inverse-fg/75">{slide.category}</p>
                  <p className="mt-1 text-lg font-bold leading-snug sm:text-xl [word-break:auto-phrase]">{slide.title}</p>
                </div>
                {slide.sample ? (
                  <p className="rounded-lg border border-gold px-3 py-1.5 text-xs font-bold leading-snug text-gold sm:max-w-[17rem] [word-break:auto-phrase]">{sampleNotice}</p>
                ) : (
                  <p className="shrink-0 self-start rounded-full bg-accent-on-dark px-3 py-1 text-xs font-bold text-dark sm:self-auto">{slide.status}</p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* 進み具合のバー */}
      <div aria-hidden className="mx-auto mt-6 w-full max-w-[75rem] px-5 sm:px-8">
        <div className="h-0.5 w-full bg-inverse-fg/15">
          <div className="lp-progress h-full bg-gold" style={{ "--lp-progress": Math.max(0.08, progress) } as CSSProperties} />
        </div>
      </div>
    </section>
  );
}
