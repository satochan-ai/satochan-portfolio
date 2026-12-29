import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { LpDrift } from "@/components/home/LpDrift";
import { ProductCta, ProductName, ProductScreen, StageLabel } from "@/components/products/ProductParts";
import { SvcMotion } from "@/components/services/SvcMotion";
import { SvcSection } from "@/components/services/SvcSection";
import { productsAsOf, productsPublished } from "@/content/products";
import { getSiteUrl } from "@/content/site";
import { getProductScreen, getProductStaticParams, getProductTestResults, getVisibleProductDetails } from "@/lib/products";
import { socialMetadata } from "@/lib/social-metadata";

// 一覧にない slug と、公開前の本番では 404 にする。
export const dynamicParams = false;

export function generateStaticParams() {
  return getProductStaticParams();
}

const findProduct = (slug: string) => getVisibleProductDetails().find((product) => product.slug === slug);

export async function generateMetadata({ params }: PageProps<"/products/[slug]">, parent: ResolvingMetadata): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  const title = `${product.name}${product.nameNote ? `（${product.nameNote}）` : ""}｜SATOCHAN Works`;
  const description = `${product.detail.lead}${product.category}の製品紹介です。${product.status}`;
  const path = `/products/${product.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: getSiteUrl() && productsPublished ? path : null },
    ...(productsPublished ? {} : { robots: { index: false, follow: false } }),
    ...(await socialMetadata(parent, { title, description, path: productsPublished ? path : undefined })),
  };
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm leading-relaxed sm:text-base">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TitledList({ items, columns }: { items: { title: string; body: string }[]; columns: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-6 ${columns}`}>
      {items.map((item) => (
        <li key={item.title} data-svc-reveal className="border-t border-line pt-4">
          <h3 className="text-base font-bold [word-break:auto-phrase] sm:text-lg">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

function StatusBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div data-svc-reveal className="rounded-card border border-line bg-bg p-5 sm:p-7">
      <h3 className="mb-4 text-base font-bold text-accent">{title}</h3>
      {children}
    </div>
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const { detail } = product;
  const screen = getProductScreen(detail);
  const tests = getProductTestResults(detail);

  return (
    <SvcMotion>
      <section aria-labelledby="product-title" className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-14 text-inverse-fg sm:py-20">
        <div className="absolute inset-0 -z-10 opacity-60">
          <LpDrift />
        </div>
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <Link href="/products" className="text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            <span aria-hidden>&larr;</span> 製品の一覧
          </Link>
          <div className="mt-6">
            <StageLabel stage={product.stage} onDark />
          </div>
          <h1 id="product-title" className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.15] tracking-[-0.02em]">
            <ProductName product={product} />
          </h1>
          <p className="mt-5 max-w-[24em] text-lg font-bold leading-relaxed text-gold [word-break:auto-phrase] sm:text-2xl">{detail.lead}</p>
          <p className="mt-5 max-w-prose text-sm leading-relaxed text-inverse-fg/85 sm:text-base">{product.status}</p>
        </div>
      </section>

      <SvcSection id="product-problem" title="解決したい課題" space="lp">
        <BulletList items={detail.problems} />
      </SvcSection>

      <SvcSection id="product-value" title="この製品の価値" tone="surface" space="lp">
        <div className="max-w-prose space-y-4 text-base leading-loose">
          {detail.value.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </SvcSection>

      <SvcSection id="product-features" title="主な機能" space="lp">
        <TitledList items={detail.features} columns="sm:grid-cols-2 lg:grid-cols-3" />
      </SvcSection>

      {screen && (
        <SvcSection id="product-screen" title="製品画面" lead={detail.screenLead} tone="surface" space="lp">
          <div className="max-w-4xl">
            <ProductScreen {...screen} />
          </div>
        </SvcSection>
      )}

      <SvcSection id="product-users" title="想定している利用者" space="lp">
        <TitledList items={detail.users} columns="sm:grid-cols-2" />
      </SvcSection>

      <SvcSection id="product-principles" title="設計で大切にしたこと" tone="surface" space="lp">
        <TitledList items={detail.principles} columns="sm:grid-cols-3" />
      </SvcSection>

      <SvcSection id="product-safety" title="品質と安全性への取り組み" space="lp">
        <BulletList items={detail.safety} />
        {tests && (
          <div data-svc-reveal className="mt-8 max-w-3xl rounded-card border border-line bg-surface p-5 sm:p-7">
            <h3 className="text-sm font-bold">自動テストの結果</h3>
            <dl className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {tests.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-xs leading-relaxed text-muted">{metric.label}</dt>
                  <dd className="mt-1 text-h3 font-bold">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-muted">{tests.note}</p>
          </div>
        )}
      </SvcSection>

      <SvcSection id="product-status" title="現在の開発状況" lead={`${productsAsOf}時点の状況です。提供・販売はしていません。`} tone="surface" space="lp">
        <div className="grid gap-5 md:grid-cols-2">
          <StatusBox title="できていること">
            <BulletList items={detail.done} />
          </StatusBox>
          <StatusBox title="これからのこと">
            <BulletList items={detail.remaining} />
          </StatusBox>
        </div>
      </SvcSection>

      <SvcSection id="product-related" title="関連情報" space="lp">
        <ul className="border-t border-line">
          {detail.related.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link href={link.href} className="group flex items-baseline gap-4 py-4 text-sm sm:gap-6">
                <span className="w-20 shrink-0 text-xs text-muted">{link.kind}</span>
                <span className="font-bold group-hover:text-accent group-hover:underline [word-break:auto-phrase]">{link.label}</span>
                <span aria-hidden className="ml-auto text-accent">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </SvcSection>

      <ProductCta sub={{ label: "製品の一覧へ戻る", href: "/products" }} />
    </SvcMotion>
  );
}
