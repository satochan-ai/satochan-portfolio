import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { homeProof } from "@/content/home";
import { businessImpactMetrics } from "@/content/site";

type ProofImage = { image: string; imageAlt: string };

export type ProofSmallCard = ProofImage & {
  slug: string;
  title: string;
  status: string;
  /** 画像の版など、画像の下に出す補足 */
  imageNote?: string;
  sample: boolean;
  problem: string;
  confirmed: string;
  boundary: string;
  /** works.ts の summary の最初の一文 */
  lead: string;
};

const delay = (index: number) => ({ "--lp-delay": `${index * 40}ms` }) as CSSProperties;

/** ラベル。hover しなくても常に読める位置と大きさで置く */
function Label({ children, tone }: { children: string; tone: "live" | "speaking" | "sample" | "prototype" }) {
  const styles = {
    live: "bg-accent-on-dark text-dark",
    speaking: "border border-accent-on-dark text-accent-on-dark",
    sample: "border border-gold text-gold",
    prototype: "border border-inverse-fg text-inverse-fg",
  } as const;
  return <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-bold ${styles[tone]}`}>{children}</span>;
}

/** CRM の画面に付ける印。位置は画像（works.ts の matchpilot、16:10）に対する割合 */
const screenMarks = [
  { label: "関係値", left: "41.2%", width: "6%", border: "border-accent", fill: "border-2 border-inverse-fg bg-accent" },
  { label: "経過日数", left: "76.3%", width: "4.6%", border: "border-gold", fill: "border-2 border-inverse-fg bg-gold" },
] as const;

/** 課題／確認できていること／未検証の境界 */
function Facts({ card }: { card: ProofSmallCard }) {
  return (
    <dl className="mt-4 grid gap-2 text-sm leading-relaxed">
      {[
        ["課題", card.problem],
        ["確認できていること", card.confirmed],
        ["未検証の境界", card.boundary],
      ].map(([term, text]) => (
        <div key={term}>
          <dt className="text-xs font-bold text-accent-on-dark">{term}</dt>
          <dd className="[word-break:auto-phrase]">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * 4-6 実績（証明の序列）。濃緑。
 * 1 CRM（画面を大きく）→ 2 大カード2枚（実運用の交流会・申込サイト／生成AI講座）→ 3 現場実績の帯（businessImpactMetrics）→ 4 小カード（デモ・制作見本）。
 * - 順次表示は DOM の順（CRM → 大カード → 帯 → 小カード）で、画面に入った順に現れる
 * - 数字・ラベルはすべてテキストで持ち、動きを止めても読み上げでも読める
 * - 制作見本は「架空／受注実績ではありません」をカード内に常に出す。講師登録は講座カード内の小さな補足に留める
 */
export function HomeProof({
  meetup,
  seminar,
  seminarHref,
  featured,
  small,
}: {
  /** 画面を大きく見せる1件（CRM） */
  featured: ProofSmallCard | null;
  meetup: ProofImage | null;
  seminar: ProofImage | null;
  seminarHref: string;
  small: ProofSmallCard[];
}) {
  const { meetup: m, seminar: s } = homeProof;
  return (
    <section id="works" aria-labelledby="works-title" className="lp-on-dark border-t border-dark bg-dark py-16 text-inverse-fg sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <header data-lp-reveal className="lp-mask-host">
            <p className="text-eyebrow font-medium uppercase text-gold">実績・制作見本</p>
            <h2 id="works-title" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [word-break:auto-phrase]">
              <span className="lp-mask"><span>実際に動かして、</span></span>
              <span className="lp-mask" style={{ "--lp-line": 1 } as CSSProperties}><span>確かめたこと。</span></span>
            </h2>
          </header>
          <Link href="/works" className="text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            すべての実績を見る <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        {/* 1 CRM：画面を大きく見せる。印は、画面の列名だけを示す（説明や効果は足さない） */}
        {featured && (
          <article data-lp-reveal aria-labelledby="proof-featured" className="mt-8 grid items-start gap-8 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-12">
            <div>
              <Label tone="prototype">{featured.status}</Label>
              <h3 id="proof-featured" className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-black leading-tight">{featured.title}</h3>
              <p className="mt-3 text-base font-bold leading-relaxed sm:text-lg [word-break:auto-phrase]">{featured.lead}</p>
              <Facts card={featured} />
              <Link href={`/works#work-${featured.slug}`} className="inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                詳しく見る <span aria-hidden>&rarr;</span>
              </Link>
            </div>
            <figure>
              <div className="relative aspect-[16/10] bg-bg">
                <Image src={featured.image} alt={featured.imageAlt} fill sizes="(min-width: 1024px) 47rem, 92vw" className="object-cover object-top" />
                {screenMarks.map((mark) => (
                  <span key={mark.label} aria-hidden className={`absolute bottom-0 top-[50.4%] border-3 ${mark.border}`} style={{ left: mark.left, width: mark.width }} />
                ))}
              </div>
              <ul className="mt-3 flex gap-6 text-sm font-bold">
                {screenMarks.map((mark) => (
                  <li key={mark.label} className="flex items-center gap-2">
                    <span aria-hidden className={`size-3.5 ${mark.fill}`} />
                    {mark.label}
                  </li>
                ))}
              </ul>
              {featured.imageNote && <figcaption className="mt-2 text-xs leading-relaxed">{featured.imageNote}</figcaption>}
            </figure>
          </article>
        )}

        {/* 2 大カード2枚 */}
        <div className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2 md:gap-6">
          <article data-lp-reveal style={delay(0)} aria-labelledby="proof-meetup" className="flex flex-col overflow-hidden rounded-card border border-accent bg-dark">
            {meetup && (
              <div className="relative aspect-[16/9] bg-surface">
                <Image src={meetup.image} alt={meetup.imageAlt} fill sizes="(min-width: 768px) 36rem, 90vw" className="object-cover object-top" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <Label tone="live">{m.label}</Label>
                <h3 id="proof-meetup" className="text-sm font-bold text-inverse-fg [word-break:auto-phrase]">{m.title}</h3>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
                {m.figure}
                <span className="block text-sm font-medium tracking-normal text-inverse-fg sm:ml-1 sm:inline">{m.figureNote}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-inverse-fg sm:text-base [word-break:auto-phrase]">{m.line}</p>
              <Link href={`/works#work-${m.slug}`} className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                申込サイトの詳細を見る <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </article>

          <article data-lp-reveal style={delay(1)} aria-labelledby="proof-seminar" className="flex flex-col overflow-hidden rounded-card border border-accent bg-dark">
            {seminar && (
              <div className="relative aspect-[16/9] bg-surface">
                <Image src={seminar.image} alt={seminar.imageAlt} fill sizes="(min-width: 768px) 36rem, 90vw" className="object-cover object-top" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <Label tone="speaking">{s.label}</Label>
                <h3 id="proof-seminar" className="text-sm font-bold text-inverse-fg [word-break:auto-phrase]">{s.title}</h3>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">{s.figure}</p>
              <p className="mt-3 text-sm leading-relaxed text-inverse-fg sm:text-base [word-break:auto-phrase]">{s.line}</p>
              {/* 直近の講座の参加者・実演・アンケート（数字はすべて homeSeminarRecord から） */}
              <p className="mt-2 text-sm leading-relaxed text-accent-on-dark [word-break:auto-phrase]">{s.recent}</p>
              {/* 講師チーム登録は実施実績ではないため、小さな補足に留める */}
              <p className="mt-4 border-t border-accent pt-3 text-xs leading-relaxed text-inverse-fg [word-break:auto-phrase]">{s.registration}</p>
              <Link href={seminarHref} className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                講座の記録を見る <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </article>
        </div>

        {/* 3 現場実績の帯（正本：site.ts businessImpactMetrics。/profile と同じ表現） */}
        <div data-lp-reveal className="mt-6 flex flex-col gap-4 border-y border-accent py-5 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 text-xs font-bold text-inverse-fg">SES営業の現場実績</p>
          <dl className="grid flex-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {businessImpactMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="text-xs text-inverse-fg">{metric.label}</dt>
                <dd className="order-first text-lg font-bold leading-snug text-gold sm:text-xl [word-break:auto-phrase]">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/profile#business-impact" className="shrink-0 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            経歴を見る <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        {/* 4 小カード（デモ・制作見本）。課題／確認できていること／未検証の境界を必ず書く */}
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {small.map((card, index) => (
            <li key={card.slug} data-lp-reveal style={delay(index)} className="flex flex-col overflow-hidden rounded-card border border-accent bg-dark">
              {/* スマホでは画像を出さず、課題・確認・境界の文で読ませる（ページを長くしない） */}
              <div className="relative hidden aspect-[16/9] bg-surface sm:block">
                <Image src={card.image} alt={card.imageAlt} fill sizes="(min-width: 768px) 24rem, 90vw" className="object-cover object-top" />
              </div>
              {/* 画像の補足。画像を出さないスマホでは、補足も出さない */}
              {card.imageNote && (
                <p className="hidden border-b border-accent px-5 py-2.5 text-xs leading-relaxed text-inverse-fg sm:block">{card.imageNote}</p>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Label tone={card.sample ? "sample" : "prototype"}>{card.status}</Label>
                  {card.sample && <span className="text-xs font-bold text-gold">架空／受注実績ではありません</span>}
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug [word-break:auto-phrase]">{card.title}</h3>
                <Facts card={card} />
                <Link href={`/works#work-${card.slug}`} className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                  詳しく見る <span aria-hidden>&rarr;</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6">
          <Link href="/works" className="text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            ほかの制作見本はWorksで見る <span aria-hidden>&rarr;</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
