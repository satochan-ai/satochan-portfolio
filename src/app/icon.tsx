import { ImageResponse } from "next/og";

// ロゴのシンボル。Verdy Green の地に白1色。16px で線がにじまないよう、16マスの整数で作図している。
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Icon() {
  return new ImageResponse(
    (
      <svg width="64" height="64" viewBox="0 0 16 16">
        <rect width="16" height="16" fill="#046a38" />
        <path
          transform="translate(1 1)"
          d="M0 3h4v6h-4zM5 3h4v6h-4zM0 10h14v3h-14zM10 0h4v6h-4z"
          fill="#ffffff"
        />
      </svg>
    ),
    size,
  );
}
