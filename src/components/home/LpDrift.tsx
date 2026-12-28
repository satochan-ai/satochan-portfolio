/**
 * 濃緑のセクションの背景（装飾）。緑の細い線と輪、金色の点がゆっくり漂い、その奥で濃い緑の円が緩やかに流れる。
 * - 色は凍結パレットだけ（透明度は使わない）。線は細くし、文字より十分に弱くする
 * - 動かすのは transform のみ（globals.css の .lp-drift-*）。JS は使わない
 * - 動きは .lp[data-motion="on"] のときだけ。停止ボタン・動きを減らす設定では静止した背景として残る
 * - スマホでは要素を減らし（sm 未満で一部を出さない）、ぼかし（filter）は使わない
 * - 明るい面では tone="light"（白い円と明るい緑の線）を使う
 * 置く側のセクションに relative isolate overflow-hidden を付けること。
 */
export function LpDrift({ variant = "a", tone = "dark" }: { variant?: "a" | "b"; tone?: "dark" | "light" }) {
  const line = tone === "light" ? "var(--color-accent-on-dark)" : "var(--color-accent)";
  // セクションごとに線の向きを変える（同じ絵の繰り返しに見せない）
  const flip = variant === "b" ? "scale(-1, 1) translate(-1200, 0)" : undefined;
  return (
    <div aria-hidden className={`lp-drift ${tone === "light" ? "lp-drift-light" : ""} pointer-events-none absolute inset-0 -z-10 overflow-hidden`}>
      {/* 円（2つ）。大きめに置いてゆっくり流す */}
      <div className="lp-drift-glow absolute -inset-[20%]" />

      <svg className="absolute inset-0 size-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none">
        <g transform={flip}>
          {/* 緑の線（なだらかな曲線） */}
          <g className="lp-drift-a" stroke={line} strokeWidth="1" strokeLinecap="round">
            <path d="M-40 620 C 220 520, 420 700, 700 560 S 1120 420, 1260 500" />
            <path d="M-40 680 C 260 600, 460 760, 760 620 S 1140 500, 1260 580" />
          </g>
          <g className="lp-drift-b hidden sm:block" stroke={line} strokeWidth="1" strokeLinecap="round">
            <path d="M860 -40 C 820 160, 1000 260, 940 460" />
          </g>

          {/* 輪と点 */}
          <g className="lp-drift-c" stroke={line} strokeWidth="1">
            <circle cx="1010" cy="170" r="120" />
            <circle cx="1010" cy="170" r="64" />
          </g>
          <g className="lp-drift-d hidden sm:block" fill="var(--color-gold)">
            <circle cx="180" cy="210" r="3" />
            <circle cx="640" cy="120" r="2" />
            <circle cx="420" cy="470" r="2.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
