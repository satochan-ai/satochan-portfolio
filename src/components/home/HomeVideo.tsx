"use client";

import { useEffect, useRef } from "react";

import { portfolioVideo } from "@/content/works";

import { useLpMotion } from "./LpMotion";

/**
 * ヒーローの主役パネル：既存の30秒紹介動画（音声なし）。
 * - 動きが有効なとき（動きを減らす設定なし・停止ボタン未操作）だけ、ミュート・ループで自動再生する
 * - 「動きを止める」・動きを減らす設定では一時停止し、ポスター画像のまま止まる
 * - 画面外に出たとき・タブが隠れたときは一時停止し、戻ったら再開する
 * - 縦横比は 16:9 に固定してレイアウトのずれを防ぐ
 */
export function HeroVideoPanel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const motionOn = useLpMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = true;
    const sync = () => {
      if (motionOn && visible && !document.hidden) {
        video.play().catch(() => {
          // 自動再生できない環境では、ポスター画像のまま止めておく
        });
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [motionOn]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-card border border-inverse-fg/15 bg-dark shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--color-dark)_70%,transparent)]">
      <video
        ref={videoRef}
        src={portfolioVideo.src}
        poster={portfolioVideo.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="ポートフォリオ紹介動画（30秒・音声なし）"
        aria-describedby="portfolio-video-description"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <p id="portfolio-video-description" className="sr-only">
        {portfolioVideo.description}
      </p>
    </div>
  );
}
