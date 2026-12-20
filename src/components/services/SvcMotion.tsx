"use client";

import { useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

/**
 * /services・/works の動きをまとめて管理する（TOP の LpMotion と同じ考え方を、TOP 以外のページ用に小さく持つ）。
 * - 動きを出すのは「JS が動いている」「動きを減らす設定がない」「動きを止めるボタンが押されていない」ときだけ。
 *   それ以外は data-motion="off" のままで、内容はすべて最初から表示される（globals.css の .svc を参照）
 * - 順次表示（[data-svc-reveal]）と、ページヘッダー・CTA の背景の漂い（LpDrift）を扱う
 * - 停止ボタンは1つだけ。押した状態はこのタブを閉じるまで保持する（TOP と同じ sessionStorage のキー）
 * - TOP 専用の共通ヘッダーの差し替えや、ページを通る金色の線は持たない（他ページへ影響させない）
 */

const STORAGE_KEY = "lp-motion-paused";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia(REDUCE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const getReduced = () => window.matchMedia(REDUCE_QUERY).matches;
const getReducedOnServer = () => true;

const pausedListeners = new Set<() => void>();
function subscribePaused(onChange: () => void) {
  pausedListeners.add(onChange);
  return () => {
    pausedListeners.delete(onChange);
  };
}
function getPaused() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
const getPausedOnServer = () => false;
function setPausedValue(next: boolean) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, next ? "1" : "0");
  } catch {
    // 保持できない環境では切り替えられないため、何もしない
  }
  pausedListeners.forEach((listener) => listener());
}

export function SvcMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedOnServer);
  const paused = useSyncExternalStore(subscribePaused, getPaused, getPausedOnServer);
  const motionOn = !reduced && !paused;

  // 順次表示：画面に入ったら表示済みにする。速いスクロールで通り過ぎた要素も表示済みにする
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motionOn) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-svc-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          observer.unobserve(entry.target);
          entry.target.classList.add("is-visible");
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      items.forEach((el) => el.classList.remove("is-visible"));
    };
  }, [motionOn]);

  return (
    <div ref={rootRef} className="svc" data-motion={motionOn ? "on" : "off"}>
      {children}
      {/* 動きを減らす設定の環境では、そもそも動かないためボタンを出さない */}
      {!reduced && (
        <button
          type="button"
          onClick={() => setPausedValue(!paused)}
          aria-pressed={paused}
          className="svc-press fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-inverse-fg/20 bg-dark px-4 py-2.5 text-xs font-bold text-inverse-fg sm:bottom-6 sm:right-6 sm:text-sm"
        >
          <span aria-hidden className="text-accent-on-dark">
            {paused ? "▶" : "❚❚"}
          </span>
          {paused ? "動きを再開する" : "動きを止める"}
        </button>
      )}
    </div>
  );
}
