"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";

/**
 * トップページ（LP）の動きをまとめて管理する。
 * - 動きを出すのは「JS が動いている」「動きを減らす設定がない」「動きを止めるボタンが押されていない」ときだけ。
 *   それ以外は data-motion="off" のままで、内容はすべて最初から表示される（globals.css の .lp を参照）
 * - 順次表示（[data-lp-reveal]）、数字のカウントアップ（[data-lp-count]）、背景の小さな視差（[data-lp-parallax]）、
 *   ページ上端の進み具合の線を、この1か所で扱う
 * - 停止ボタンは1つだけ。押した状態はこのタブを閉じるまで保持する（sessionStorage）
 */

const STORAGE_KEY = "lp-motion-paused";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

// 動きを減らす設定。サーバーでは「減らす」とみなし、動きを出さない状態で描画する
function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia(REDUCE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const getReduced = () => window.matchMedia(REDUCE_QUERY).matches;
const getReducedOnServer = () => true;

// 停止ボタンの状態（このタブの間だけ保持）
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

const MotionContext = createContext(false);

/** 子要素（タイプ表示など）が、いま動いてよいかを知るためのフック。 */
export function useLpMotion() {
  return useContext(MotionContext);
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function runCountUp(el: HTMLElement) {
  const target = Number(el.dataset.lpCount);
  if (!Number.isFinite(target)) return;
  const prefix = el.dataset.lpPrefix ?? "";
  const suffix = el.dataset.lpSuffix ?? "";
  const duration = 1400;
  const start = performance.now();
  const format = (value: number) => `${prefix}${Math.round(value).toLocaleString("ja-JP")}${suffix}`;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.textContent = format(target * easeOutCubic(t));
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = format(0);
  requestAnimationFrame(step);
}

export function LpMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedOnServer);
  const paused = useSyncExternalStore(subscribePaused, getPaused, getPausedOnServer);
  const motionOn = !reduced && !paused;

  // 順次表示とカウントアップ
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motionOn) return;

    const reveals = Array.from(root.querySelectorAll<HTMLElement>("[data-lp-reveal]"));
    const counters = Array.from(root.querySelectorAll<HTMLElement>("[data-lp-count]"));
    const finalTexts = new Map(counters.map((el) => [el, el.textContent ?? ""]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // 速いスクロールやページ内リンクで一気に通り過ぎた要素（画面より上にある）も、表示済みにする
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.dataset.lpCount !== undefined) {
            runCountUp(el);
          } else {
            el.classList.add("is-visible");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    reveals.forEach((el) => observer.observe(el));
    counters.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      reveals.forEach((el) => el.classList.remove("is-visible"));
      // 途中で止めた場合も、数字は最終値に戻す
      finalTexts.forEach((text, el) => {
        el.textContent = text;
      });
    };
  }, [motionOn]);

  // 視差と進み具合の線（スクロールは rAF で間引く）
  useEffect(() => {
    const root = rootRef.current;
    const progress = progressRef.current;
    if (!root || !progress) return;

    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-lp-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--lp-progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      if (!motionOn) return;
      const y = window.scrollY;
      // ヒーローが見えている間だけ動かす
      if (y > window.innerHeight * 1.5) return;
      for (const layer of layers) {
        const factor = Number(layer.dataset.lpParallax) || 0;
        layer.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      layers.forEach((layer) => {
        layer.style.transform = "";
      });
    };
  }, [motionOn]);

  const toggle = () => setPausedValue(!paused);

  return (
    <MotionContext.Provider value={motionOn}>
      <div ref={rootRef} className="lp" data-motion={motionOn ? "on" : "off"}>
        <div
          ref={progressRef}
          aria-hidden
          className="lp-progress pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-gold"
        />
        {children}
        {/* 動きを減らす設定の環境では、そもそも動かないためボタンを出さない */}
        {!reduced && (
          <button
            type="button"
            onClick={toggle}
            aria-pressed={paused}
            className="lp-cta fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-inverse-fg/20 bg-dark px-4 py-2.5 text-xs font-bold text-inverse-fg sm:bottom-6 sm:right-6 sm:text-sm"
          >
            <span aria-hidden className="text-accent-on-dark">
              {paused ? "▶" : "❚❚"}
            </span>
            {paused ? "動きを再開する" : "動きを止める"}
          </button>
        )}
      </div>
    </MotionContext.Provider>
  );
}
