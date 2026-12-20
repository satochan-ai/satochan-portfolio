/**
 * 濃緑のセクションの背景（装飾）。金色の細い線と輪がゆっくり漂い、その奥で緑の明るみが緩やかに流れる。
 * - 色は既存トークン（--color-accent・--color-gold）だけ。線は細く薄く、文字より十分に弱くする
 * - 動かすのは transform のみ（globals.css の .lp-drift-*）。JS は使わない
 * - 動きは .lp[data-motion="on"] のときだけ。停止ボタン・動きを減らす設定では静止した背景として残る
 * - スマホでは要素を減らし（sm 未満で一部を出さない）、ぼかし（filter）は使わない
 * 置く側のセクションに relative isolate overflow-hidden を付けること。
 */
export function LpDrift({ variant = "a" }: { variant?: "a" | "b" }) {
  // セクションごとに線の向きを変える（同じ絵の繰り返しに見せない）
  const flip = variant === "b" ? "scale(-1, 1) translate(-1200, 0)" : undefined;
  return (
    <div aria-hidden className="lp-drift pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* 緑の明るみ（2つの柔らかい円）。大きめに置いてゆっくり流す */}
      <div className="lp-drift-glow absolute -inset-[20%]" />

      <svg className="absolute inset-0 size-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <g transform={flip}>
          {/* 金色の線（なだらかな曲線） */}
          <g className="lp-drift-a" stroke="var(--color-gold)" strokeWidth="1" strokeLinecap="round">
            <path d="M-40 620 C 220 520, 420 700, 700 560 S 1120 420, 1260 500" strokeOpacity="0.45" />
            <path d="M-40 680 C 260 600, 460 760, 760 620 S 1140 500, 1260 580" strokeOpacity="0.28" />
          </g>
          <g className="lp-drift-b hidden sm:block" stroke="var(--color-gold)" strokeWidth="1" strokeLinecap="round">
            <path d="M860 -40 C 820 160, 1000 260, 940 460" strokeOpacity="0.26" />
          </g>

          {/* 輪と点 */}
          <g className="lp-drift-c" stroke="var(--color-gold)" strokeWidth="1">
            <circle cx="1010" cy="170" r="120" strokeOpacity="0.22" />
            <circle cx="1010" cy="170" r="64" strokeOpacity="0.16" />
          </g>
          <g className="lp-drift-d hidden sm:block" fill="var(--color-gold)">
            <circle cx="180" cy="210" r="3" fillOpacity="0.45" />
            <circle cx="640" cy="120" r="2" fillOpacity="0.35" />
            <circle cx="420" cy="470" r="2.5" fillOpacity="0.3" />
          </g>
        </g>
      </svg>
    </div>
  );
}
