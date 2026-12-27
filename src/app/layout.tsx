import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteUrl, site } from "@/content/site";
import { sharedOpenGraph, sharedTwitter } from "@/lib/social-metadata";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

const title = "現場を知っているから、AIを実務に変えられる。｜SATOCHAN Works";
const description =
  "SES営業16年、採用経験約10年の実務経験を起点に、営業・採用支援、AI活用、業務改善、製品開発、教育活動に取り組む本田暁の公式ブランドサイトです。";

export const metadata: Metadata = {
  // 本番URLが未確定の間は metadataBase / canonical を出力しない（架空URLを作らない）
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }
    : {}),
  title: {
    default: title,
    template: `%s｜${site.name}`,
  },
  description,
  applicationName: site.name,
  robots: { index: true, follow: true },
  openGraph: {
    ...sharedOpenGraph,
    title,
    description,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    ...sharedTwitter,
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJp.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
