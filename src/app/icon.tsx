import { ImageResponse } from "next/og";

// 正式ロゴのシンボル（小さい表示用の形）。Verdy Green の地に白1色。
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

const MONOGRAM_SMALL = [
  "M0 8L20 8L20 16.6L8.6 16.6L8.6 23.7L20 23.7L20 48L0 48L0 39.4L11.4 39.4L11.4 32.3L0 32.3Z",
  "M22.5 8L30.5 8L37 48L29 48Z",
  "M44.7 8L52.7 8L46.2 48L38.2 48Z",
  "M53.9 8L61.9 8L68.4 48L60.4 48Z",
  "M77.4 0L85.4 0L77.6 48L69.6 48Z",
];

export default function Icon() {
  return new ImageResponse(
    (
      <svg width="64" height="64" viewBox="0 0 64 64">
        <rect width="64" height="64" fill="#046a38" />
        <g transform="translate(4 16.26) scale(0.6557)">
          {MONOGRAM_SMALL.map((d) => (
            <path key={d} d={d} fill="#ffffff" />
          ))}
        </g>
      </svg>
    ),
    size,
  );
}
