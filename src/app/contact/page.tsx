import type { Metadata } from "next";

import { Contact } from "@/components/sections/Contact";
import { getSiteUrl } from "@/content/site";

const title = "お問い合わせ｜Portfolio";
const description =
  "採用、営業・業務改善、AI活用、Web・業務ツール制作についてのご相談を受け付けています。課題がまだ整理できていない段階でも構いません。";
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...(siteUrl ? { alternates: { canonical: "/contact" } } : {}),
  openGraph: { title, description },
  twitter: { title, description },
};

export default function ContactPage() {
  return <Contact titleAs="h1" />;
}
