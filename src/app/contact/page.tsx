import type { Metadata, ResolvingMetadata } from "next";

import { Contact } from "@/components/sections/Contact";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

const title = "お問い合わせ｜SATOCHAN Works";
const description =
  "営業・採用支援、AI導入・業務改善、Webサイト・LP制作、研修・講座、採用・お仕事についてのご相談を受け付けています。課題がまだ整理できていない段階でも構いません。";
const siteUrl = getSiteUrl();

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/contact" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/contact" })),
  };
}

export default function ContactPage() {
  return <Contact titleAs="h1" />;
}
