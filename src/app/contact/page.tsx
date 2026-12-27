import type { Metadata, ResolvingMetadata } from "next";

import { Contact } from "@/components/sections/Contact";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

const title = "お問い合わせ｜SATOCHAN Works";
const description =
  "採用、営業・業務改善、AI活用、Web・業務ツール制作についてのご相談を受け付けています。課題がまだ整理できていない段階でも構いません。";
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
