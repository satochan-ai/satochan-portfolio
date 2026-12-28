import { ImageResponse } from "next/og";

// ロゴのシンボル。Verdy Green の地に白1色。16px で線がにじまないよう、16マスの整数で作図し、札の間を1マス空けている。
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
          d="M0 10h6v4h-6zM4 5h6v4h-6zM8 0h6v4h-6z"
          fill="#ffffff"
        />
      </svg>
    ),
    size,
  );
}
