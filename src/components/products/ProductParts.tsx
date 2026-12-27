import Image from "next/image";
import Link from "next/link";

import { LpDrift } from "@/components/home/LpDrift";
import { productStageLabels, type Product, type ProductStage } from "@/content/products";

/** 開発状況のラベル。色だけに頼らず、常に文字で示す。 */
export function StageLabel({ stage, onDark = false }: { stage: ProductStage; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
        onDark ? "border-gold/60 text-gold" : "border-accent/40 bg-accent-soft text-accent"
      }`}
    >
      {productStageLabels[stage]}
    </span>
  );
}

/** 製品名。仮称の間は、名称の後ろに必ず「仮称」を添える。 */
export function ProductName({ product }: { product: Pick<Product, "name" | "nameNote"> }) {
  return (
    <>
      {product.name}
      {product.nameNote && <span className="ml-1 text-[0.6em] font-medium">（{product.nameNote}）</span>}
    </>
  );
}

export function ProductScreen({ image, imageAlt, imageNote, priority = false }: { image: string; imageAlt: string; imageNote?: string; priority?: boolean }) {
  return (
    <figure className="self-start overflow-hidden rounded-card border border-line bg-surface">
      <div className="relative aspect-16/10 w-full">
        <Image src={image} alt={imageAlt} fill priority={priority} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
      </div>
      {imageNote && <figcaption className="border-t border-line px-5 py-3 text-xs leading-relaxed text-muted">{imageNote}</figcaption>}
    </figure>
  );
}

/** ページ末尾の案内。申込や購入の窓口ではなく、近い課題の相談として案内する。 */
export function ProductCta({ sub }: { sub: { label: string; href: string } }) {
  return (
    <section aria-label="ご相談への案内" className="lp-on-dark relative isolate overflow-hidden border-t border-gold/40 bg-dark py-14 text-inverse-fg sm:py-16">
      <LpDrift variant="b" />
      <div data-svc-reveal className="mx-auto w-full max-w-page px-5 sm:px-8">
        <span aria-hidden className="svc-line svc-line-x block h-0.5 w-full bg-gold" />
        <p className="mt-8 max-w-prose text-sm leading-relaxed text-inverse-fg/85 sm:text-base">
          製品の申込や購入は受け付けていません。営業や採用で近い課題をお持ちでしたら、課題の整理からご相談いただけます。
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contact" className="svc-press inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold text-dark sm:text-base">
            近い課題について相談する <span aria-hidden>&rarr;</span>
          </Link>
          <Link href={sub.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            {sub.label} <span aria-hidden>&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
