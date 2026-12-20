"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { portfolioVideo } from "@/content/works";

import { LpIcon } from "./LpIcon";
import { useLpMotion } from "./LpMotion";

/**
 * LP の紹介動画（30秒・音声なし）。ポスター画像を大きく見せ、再生ボタンを押したときだけ動画を読み込む。
 * - 自動再生しない（押すまで動画は読み込まない）。再生後はブラウザ標準の操作で止められる
 * - 画面外に出たとき・タブが隠れたとき・「動きを止める」が押されたときは一時停止する
 * - 動画の内容に関する注記（portfolioVideo.note）は、事実の補足として小さく残す
 */
export function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const motionOn = useLpMotion();

  // ページの「動きを止める」ボタンでも動画を止める（停止ボタンを1つにまとめる）
  useEffect(() => {
    if (!motionOn) videoRef.current?.pause();
  }, [motionOn]);

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!started || !video || !frame) return;
    const pause = () => video.pause();
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(frame);
    document.addEventListener("visibilitychange", onVisibility);
    video.play().catch(() => {
      // 自動で再生できない環境では、標準の操作から再生してもらう
    });
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      video.pause();
    };
  }, [started]);

  return (
    <section
      id="portfolio-video"
      aria-labelledby="portfolio-video-title"
      className="scroll-mt-16 border-t border-line/70 bg-bg py-28 sm:py-40"
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-lp-reveal className="max-w-prose">
          <p className="text-eyebrow font-medium uppercase text-accent">30秒で見る</p>
          <h2 id="portfolio-video-title" className="mt-4 text-h2 font-bold [word-break:auto-phrase]">
            現場経験から、制作・公開まで
          </h2>
        </header>

        <div data-lp-reveal className="mt-12 sm:mt-16">
          <div
            ref={frameRef}
            className="lp-card relative mx-auto aspect-video max-w-5xl overflow-hidden border border-line bg-dark"
          >
            {started && !failed ? (
              <video
                ref={videoRef}
                src={portfolioVideo.src}
                poster={portfolioVideo.poster}
                controls
                muted
                playsInline
                aria-label="ポートフォリオ紹介動画（30秒・音声なし）"
                aria-describedby="portfolio-video-description"
                className="absolute inset-0 h-full w-full object-contain"
                onError={() => setFailed(true)}
              />
            ) : (
              <button
                type="button"
                onClick={() => setStarted(true)}
                disabled={failed}
                className="group absolute inset-0 h-full w-full"
                aria-label={failed ? "動画を読み込めませんでした" : "紹介動画を再生する（30秒・音声なし）"}
              >
                <Image
                  src={portfolioVideo.poster}
                  alt={portfolioVideo.posterAlt}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 64rem, 100vw"
                  className="lp-zoom object-contain"
                />
                {!failed && (
                  <span className="lp-cta absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-dark sm:size-20">
                    <LpIcon name="play" className="ml-1 size-7 fill-current sm:size-8" />
                  </span>
                )}
              </button>
            )}
          </div>
          <p id="portfolio-video-description" className="sr-only">
            {portfolioVideo.description}
          </p>
          <p className="mx-auto mt-4 max-w-5xl text-xs leading-relaxed text-muted">{portfolioVideo.note}</p>
        </div>
      </div>
    </section>
  );
}
