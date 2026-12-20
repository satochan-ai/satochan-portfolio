"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { homeFinal, homeFlowSteps, homeProblems } from "@/content/home";

type FlowWork = { title: string; image: string; imageAlt: string; status: string };

/** 散らばった状態のずれ（整列した位置からの移動量と角度）。付箋6枚分 */
const scatter = [
  { x: "-18%", y: "-30%", r: "-9deg" },
  { x: "22%", y: "-12%", r: "7deg" },
  { x: "-6%", y: "26%", r: "-4deg" },
  { x: "14%", y: "-34%", r: "10deg" },
  { x: "-24%", y: "8%", r: "6deg" },
  { x: "20%", y: "30%", r: "-8deg" },
];

/**
 * 4-2 困りごとから解決までの流れ（このページ最大の動き）。
 * 以前の「困りごと」セクションはここへ統合し、困りごとは最初の場面のカードとして見せる
 * （パネルは装飾のため、読み上げ用に段階1へ同じ文の一覧を置く）。
 * 左の画面パネルを固定し、右の4段階をスクロールすると中身が切り替わる：
 * 1 困りごと（散らばったカード）→ 2 課題を整理（カードが整列）→ 3 試作（実在の制作画面）→ 4 使える形へ（流れ図）。
 * - 段階の判定は IntersectionObserver（画面の中央の帯に入った段階）。動かすのは transform / opacity のみ
 * - 金色の縦線が進んだ段階まで伸びる
 * - スマホは上部に固定パネル、その下に各段階（同じ方式）
 * - パネルは装飾（aria-hidden）。内容は右の各段階の文で伝え、相談ボタンも右側に置く
 */
export function HomeFlow({ work }: { work: FlowWork | null }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scattered = active === 0;

  return (
    <section
      id="flow"
      aria-labelledby="flow-title"
      className="lp-on-dark relative border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-24 lg:pb-28 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <header data-lp-reveal className="lp-mask-host max-w-3xl">
          <p className="text-eyebrow font-medium uppercase text-gold">お悩みと解決の流れ</p>
          <h2 id="flow-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
            <span className="lp-mask"><span>止まっている仕事が、</span></span>
            <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>動き出すまで。</span></span>
          </h2>
        </header>

        <div className="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          {/* 固定パネル（装飾） */}
          <div className="sticky top-14 z-10 -mx-5 bg-dark px-5 pb-4 pt-3 sm:-mx-8 sm:px-8 lg:top-24 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0">
            <div
              aria-hidden
              className="relative h-[32svh] min-h-[220px] overflow-hidden rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04] lg:h-[min(28rem,calc(100svh-12rem))]"
            >
              {/* 場面1・2：付箋（散らばり → 整列） */}
              <div className="lp-scene absolute inset-0 grid grid-cols-2 content-center gap-2 p-4 sm:grid-cols-3 sm:gap-3 sm:p-8" data-active={active <= 1}>
                {homeProblems.map((text, index) => (
                  <span
                    key={text}
                    className="lp-chip rounded-lg bg-inverse-fg px-3 py-2.5 text-[0.6875rem] font-bold leading-snug text-dark shadow-lg sm:px-4 sm:py-4 sm:text-sm"
                    style={
                      {
                        "--lp-i": index,
                        transform: scattered ? `translate(${scatter[index].x}, ${scatter[index].y}) rotate(${scatter[index].r})` : "none",
                      } as CSSProperties
                    }
                  >
                    {text}
                  </span>
                ))}
              </div>

              {/* 場面3：実在の制作画面 */}
              <div className="lp-scene absolute inset-0 flex items-center justify-center p-4 sm:p-8" data-active={active === 2}>
                {work && (
                  <div className="w-full max-w-xl overflow-hidden rounded-lg border border-inverse-fg/20 bg-bg shadow-2xl">
                    <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
                      <span className="size-2 rounded-full bg-line" />
                      <span className="size-2 rounded-full bg-line" />
                      <span className="size-2 rounded-full bg-line" />
                      <span className="ml-2 truncate text-[0.625rem] text-muted">{work.title}（{work.status}）</span>
                    </div>
                    <div className="relative aspect-[16/9]">
                      <Image src={work.image} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />
                    </div>
                  </div>
                )}
              </div>

              {/* 場面4：整った流れ図 */}
              <div className="lp-scene absolute inset-0 flex items-center justify-center p-4 sm:p-8" data-active={active === 3}>
                <div className="flex w-full max-w-xl items-center justify-between gap-2">
                  {["困りごと", "整理", "試作", "運用"].map((label, index, all) => (
                    <div key={label} className="flex flex-1 items-center gap-2">
                      <span className={`flex size-14 shrink-0 items-center justify-center rounded-full text-xs font-bold sm:size-20 sm:text-sm ${
                        index === all.length - 1 ? "bg-gold text-dark" : "border-2 border-accent-on-dark text-accent-on-dark"
                      }`}>
                        {label}
                      </span>
                      {index < all.length - 1 && <span className="h-0.5 flex-1 bg-gold" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* 段階のしるし */}
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
                {homeFlowSteps.map((step, index) => (
                  <span key={step.title} className={`h-1.5 rounded-full transition-all ${index === active ? "w-6 bg-gold" : "w-1.5 bg-inverse-fg/30"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* 4段階（見出し＋1行） */}
          <ol className="relative pl-8 sm:pl-10">
            <span aria-hidden className="absolute bottom-0 left-2 top-0 w-px bg-inverse-fg/15 sm:left-3" />
            <span
              aria-hidden
              className="lp-flow-line absolute bottom-0 left-2 top-0 w-0.5 bg-gold sm:left-3"
              style={{ "--lp-flow": (active + 1) / homeFlowSteps.length } as CSSProperties}
            />
            {homeFlowSteps.map((step, index) => (
              <li
                key={step.title}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                data-step={index}
                className="relative flex min-h-[30svh] flex-col justify-center py-6 lg:min-h-[46svh]"
              >
                <span
                  aria-hidden
                  className={`absolute -left-[1.6rem] top-1/2 size-3 -translate-y-1/2 rounded-full sm:-left-[1.85rem] ${
                    index <= active ? "bg-gold" : "bg-inverse-fg/30"
                  }`}
                />
                <p className="font-mono text-sm font-bold text-gold">0{index + 1}</p>
                <h3 className="mt-2 text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-tight [word-break:auto-phrase]">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-inverse-fg/80 [word-break:auto-phrase]">{step.line}</p>
                {/* 困りごとのカードはパネル（装飾）に出しているため、読み上げ用に同じ文をここへ置く */}
                {index === 0 && (
                  <ul className="sr-only">
                    {homeProblems.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
                {index === homeFlowSteps.length - 1 && (
                  <a
                    href="/contact"
                    className="lp-cta mt-7 inline-flex items-center justify-center self-start rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark"
                  >
                    {homeFinal.cta}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
