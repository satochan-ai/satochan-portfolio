import type { Metadata, ResolvingMetadata } from "next";

import { getSiteUrl, site } from "@/content/site";

/** 全ページ共通の OGP / Twitterカードの値。 */
export const sharedOpenGraph = { type: "website", locale: "ja_JP", siteName: site.name } as const;
export const sharedTwitter = { card: "summary_large_image" } as const;

type SocialMetadataInput = {
  title: string;
  description: string;
  /** og:url にするパス。URL を出さないページ（下書きなど）は省略する。 */
  path?: string;
  /** 記事ページだけ指定する（og:type が article になる）。 */
  article?: { publishedTime?: string; modifiedTime?: string; authors: string[]; section: string };
};

/**
 * ページ固有の値に共通の値を足して openGraph / twitter を作る。
 * Next.js は openGraph / twitter をページ側で指定すると親の指定を丸ごと置き換えるため、
 * 共有用画像（app/opengraph-image.png など）は親の解決結果から引き継ぐ。
 */
export async function socialMetadata(
  parent: ResolvingMetadata,
  { title, description, path, article }: SocialMetadataInput,
): Promise<Pick<Metadata, "openGraph" | "twitter">> {
  const inherited = await parent;
  const siteUrl = getSiteUrl();
  const shared = {
    ...sharedOpenGraph,
    title,
    description,
    images: inherited.openGraph?.images,
    ...(siteUrl && path ? { url: `${siteUrl}${path}` } : {}),
  };

  return {
    openGraph: article ? { ...shared, ...article, type: "article" } : shared,
    twitter: { ...sharedTwitter, title, description, images: inherited.twitter?.images },
  };
}
