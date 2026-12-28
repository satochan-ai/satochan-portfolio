import type { SVGProps } from "react";

/** SW の札。S は1枚、W は4枚。最後の1枚（accent）だけが上へ抜ける */
const MONOGRAM = [
  "M0 8L27 8L27 17.4L9.4 17.4L9.4 23.3L27 23.3L27 48L0 48L0 38.6L17.6 38.6L17.6 32.7L0 32.7Z",
  "M31 8L41 8L50 48L40 48Z",
  "M61.4 8L71.4 8L62.4 48L52.4 48Z",
  "M73.8 8L83.8 8L92.8 48L82.8 48Z",
];
const MONOGRAM_ACCENT = "M106 0L116 0L105.2 48L95.2 48Z";

/** 文字「SATOCHAN Works」。[横位置, 線] の組。既存の書体は使わず、線で作図している */
const WORDMARK: [number, string][] = [
  [0, "M52 25C47 13 39 8 29 8C16 8 8 16 8 28C8 42 19 46 30 50C43 54 53 59 53 73C53 85 43 92 30 92C17 92 9 86 5 73"],
  [66, "M0 108L37 0L74 108M15 70H59"],
  [136, "M0 8H64M32 8V100"],
  [204, "M46 8A38 42 0 1 0 46 92A38 42 0 1 0 46 8Z"],
  [304, "M76 26A38 42 0 1 0 76 74"],
  [398, "M8 0V100M66 0V100M8 50H66"],
  [478, "M0 108L37 0L74 108M15 70H59"],
  [560, "M8 100V0L70 100V0"],
  [682, "M4 -8L30 100L56 0L82 100 M82 100L108 -8"],
  [794, "M35 36A27 28 0 1 0 35 92A27 28 0 1 0 35 36Z"],
  [877, "M8 28V100M8 64C8 46 20 35 40 36"],
  [928, "M8 0V100M54 22L10 70M24 54L58 106"],
  [990, "M43 49C39 40 33 36 25 36C15 36 9 41 9 48C9 57 17 60 25 63C35 66 43 69 43 78C43 87 35 92 25 92C15 92 8 88 5 79"],
];

/**
 * 正式ロゴ（シンボル＋文字）。「SW Works」とは略さない。
 * 色は currentColor と、最後の1枚の Pioneer Gold だけ。図形の正本は Phase 1 のロゴ A+B。
 * 名称は呼び出し側のリンクなどで読み上げるため、図そのものは装飾として扱う。
 */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 391.6 40" fill="none" aria-hidden focusable="false" {...props}>
      <g transform="scale(0.8)" fill="currentColor">
        {MONOGRAM.map((d) => (
          <path key={d} d={d} />
        ))}
        <path d={MONOGRAM_ACCENT} fill="var(--color-gold)" />
      </g>
      {/* 内側の svg は、斜めの線の端を文字の高さで切りそろえるため */}
      <svg x="108.72" y="10" width="282.96" height="27" viewBox="-4 0 1048 100" stroke="currentColor" strokeWidth="16" strokeMiterlimit="12">
        {WORDMARK.map(([x, d]) => (
          <path key={x} d={d} transform={`translate(${x} 0)`} />
        ))}
      </svg>
    </svg>
  );
}
