import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { LpDrift } from "@/components/home/LpDrift";
import { ProductCta, ProductName, ProductScreen, StageLabel } from "@/components/products/ProductParts";
import { SvcMotion } from "@/components/services/SvcMotion";
import { SvcSection } from "@/components/services/SvcSection";
import { productPrinciples, products, productsAsOf, productsNotice, productsPublished } from "@/content/products";
import { getSiteUrl } from "@/content/site";
import { canShowProducts, getProductScreen } from "@/lib/products";
import { socialMetadata } from "@/lib/social-metadata";

const title = "製品（開発中・構想）｜SATOCHAN Works";
const description = `SES営業・採用の現場の課題から考えた製品の、開発状況を紹介します。${productsNotice}`;

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    // 公開前は検索エンジンに登録させず、ルートの canonical（"/"）も引き継がない
    alternates: { canonical: getSiteUrl() && productsPublished ? "/products" : null },
    ...(productsPublished ? {} : { robots: { index: false, follow: false } }),
    ...(await socialMetadata(parent, { title, description, path: productsPublished ? "/products" : undefined })),
  };
}

const delay = (index: number) => ({ "--svc-delay": `${Math.min(index, 3) * 60}ms` }) as CSSProperties;

export default function ProductsPage() {
  if (!canShowProducts()) notFound();

  const featured = products.filter((product) => product.placement === "featured");
  const development = products.filter((product) => product.placement === "development");
  const concepts = products.filter((product) => product.placement === "concept");

  return (
    <SvcMotion>
      <section aria-labelledby="products-title" className="lp-on-dark relative isolate overflow-hidden border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-20 lg:py-24">
        <div className="absolute inset-0 -z-10 opacity-60">
          <LpDrift />
        </div>
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-gold">製品</p>
          <h1 id="products-title" className="mt-4 max-w-[19ch] text-[clamp(2.125rem,4.2vw,3.75rem)] font-bold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] [word-break:auto-phrase]">
            現場の課題から考えた製品
          </h1>
          <p className="mt-5 max-w-prose text-base leading-loose text-inverse-fg/85 sm:text-lg">
            SES営業と採用の仕事で困る場面をもとに、業務で使うツールの製品化を進めています。
          </p>
          <p className="mt-5 max-w-prose border-l-2 border-gold pl-4 text-sm font-bold leading-relaxed text-inverse-fg sm:text-base">{productsNotice}</p>
        </div>
      </section>

      <SvcSection id="featured-product" eyebrow="代表製品" title="営業の判断を支えるCRM" tone="surface" space="lp">
        {featured.map((product) => {
          const screen = product.detail ? getProductScreen(product.detail) : null;
          return (
            <article key={product.slug} data-svc-reveal className="grid gap-8 rounded-card border border-line bg-bg p-5 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 lg:p-10">
              {screen && <ProductScreen {...screen} priority />}
              <div className="flex min-w-0 flex-col items-start">
                <StageLabel stage={product.stage} />
                <h3 className="mt-4 text-[clamp(1.5rem,2.6vw,2.125rem)] font-bold leading-snug">
                  <ProductName product={product} />
                </h3>
                <p className="mt-1 text-xs font-medium text-accent">{product.category}</p>
                {product.detail && <p className="mt-4 text-base font-bold leading-relaxed [word-break:auto-phrase] sm:text-lg">{product.detail.lead}</p>}
                <dl className="mt-5 w-full space-y-4 border-t border-line pt-5 text-sm leading-relaxed">
                  <div>
                    <dt className="font-bold text-accent">課題</dt>
                    <dd className="mt-1 text-muted">{product.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-accent">現在の状況</dt>
                    <dd className="mt-1 text-muted">{product.status}</dd>
                  </div>
                </dl>
                {product.detail && (
                  <Link href={`/products/${product.slug}`} className="svc-press mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-inverse-fg">
                    製品の詳細を見る <span aria-hidden>&rarr;</span>
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </SvcSection>

      <SvcSection id="products-development" eyebrow="開発中" title="検証を続けている製品" space="lp">
        <ul className="grid gap-4 md:grid-cols-3">
          {development.map((product, index) => (
            <li key={product.slug} data-svc-reveal style={delay(index)} className="flex flex-col items-start rounded-card border border-line bg-surface p-5 sm:p-6">
              <StageLabel stage={product.stage} />
              <h3 className="mt-3 text-base font-bold sm:text-lg">
                <ProductName product={product} />
              </h3>
              <p className="mt-0.5 text-xs font-medium text-accent">{product.category}</p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-fg">{product.problem}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{product.status}</p>
            </li>
          ))}
        </ul>

        <h3 data-svc-reveal className="mt-12 text-sm font-bold text-accent">構想段階</h3>
        <ul className="mt-3 border-t border-line">
          {concepts.map((product) => (
            <li key={product.slug} data-svc-reveal className="flex flex-col gap-2 border-b border-line py-5 text-sm sm:flex-row sm:items-baseline sm:gap-6">
              <span className="shrink-0 font-bold">
                <ProductName product={product} />
              </span>
              <span className="leading-relaxed text-muted">
                {product.problem}
                {product.status}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-muted">{productsAsOf}時点の状況です。（仮称）の製品は、今後、名称が変わることがあります。</p>
      </SvcSection>

      <SvcSection id="product-principles" eyebrow="開発の考え方" title="製品に共通する考え方" tone="surface" space="lp">
        <ul className="grid gap-4 md:grid-cols-3">
          {productPrinciples.map((item, index) => (
            <li key={item.title} data-svc-reveal style={delay(index)} className="border-t-2 border-gold pt-4">
              <h3 className="text-base font-bold [word-break:auto-phrase]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </SvcSection>

      <ProductCta sub={{ label: "制作の実績を見る", href: "/works" }} />
    </SvcMotion>
  );
}
