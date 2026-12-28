"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

import { useLpMotion } from "./LpMotion";

/**
 * 案A「整列」：困りごとの札が、ヒーローの置き場（[data-slip-zone]）で散らばり、
 * スクロールに合わせて、下の「困りごと」の一覧へそろう。
 * - HTML では最初から一覧に並んでいる。JS なし・動きを減らす設定・「動きを止める」では、並んだまま動かさない
 * - 動かすのは transform のみ。位置の計算は、画面の大きさ・内容の高さが変わったときだけやり直す
 */

/** 散らばった位置：[横, 縦, 角度]（置き場の幅・高さに対する割合） */
const PILE = [
  [0.04, 0.06, -11],
  [0.38, 0.14, 9],
  [0.1, 0.3, 6],
  [0.42, 0.42, -12],
  [0.02, 0.54, -5],
  [0.34, 0.66, 13],
] as const;

/** 0〜1 の進み具合を、始めと終わりがなめらかな「残りの量」（1→0）に変える */
function remaining(t: number) {
  const p = Math.min(1, Math.max(0, t));
  return 1 - (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
}

type Offset = { x: number; y: number; angle: number; scale: number };

export function HomeSlips({ className, children }: { className?: string; children: ReactNode }) {
  const listRef = useRef<HTMLUListElement>(null);
  const motionOn = useLpMotion();

  useLayoutEffect(() => {
    const list = listRef.current;
    const zone = document.querySelector<HTMLElement>("[data-slip-zone]");
    if (!list || !zone || !motionOn) return;

    const slips = Array.from(list.querySelectorAll<HTMLElement>("[data-slip]"));
    let offsets: Offset[] = [];
    let start = 0;
    let end = 1;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
      slips.forEach((slip, index) => {
        // 1枚ずつ少し遅らせて動かす
        const t = Math.min(1, Math.max(0, progress * 1.35 - index * 0.07));
        // 先に下り、そのあと横へ動く（一覧の見出しに重なるのを避ける）
        const down = remaining(t / 0.7);
        const rest = remaining((t - 0.45) / 0.55);
        const { x, y, angle, scale } = offsets[index];
        slip.style.transform =
          rest > 0
            ? `translate3d(${(x * rest).toFixed(1)}px, ${(y * down).toFixed(1)}px, 0) rotate(${(angle * rest).toFixed(2)}deg) scale(${(1 - (1 - scale) * rest).toFixed(3)})`
            : "";
      });
    };

    const measure = () => {
      slips.forEach((slip) => {
        slip.style.transform = "";
      });
      const area = zone.getBoundingClientRect();
      const top = area.top + window.scrollY;
      offsets = slips.map((slip, index) => {
        const box = slip.getBoundingClientRect();
        const [px, py, angle] = PILE[index % PILE.length];
        return {
          x: area.left + px * area.width - box.left,
          y: area.top + py * (area.height - box.height * 0.6) - box.top,
          angle,
          scale: Math.min(1, (area.width * 0.56) / box.width),
        };
      });
      // 置き場が画面に入ってから動き始め、一覧が画面の中ほどに来るまでに並び終える
      start = Math.max(0, top + area.height * 0.9 - window.innerHeight);
      end = Math.max(start + 240, list.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55);
      draw();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    measure();
    list.dataset.slips = "on";
    zone.dataset.slips = "on";
    const observer = new ResizeObserver(measure);
    observer.observe(zone);
    observer.observe(list);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
      delete list.dataset.slips;
      delete zone.dataset.slips;
      slips.forEach((slip) => {
        slip.style.transform = "";
      });
    };
  }, [motionOn]);

  return (
    <ul ref={listRef} className={className}>
      {children}
    </ul>
  );
}
