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
};

const delay = (index: number) => ({ "--lp-delay": `${index * 40}ms` }) as CSSProperties;

/** ラベル。hover しなくても常に読める位置と大きさで置く */
function Label({ children, tone }: { children: string; tone: "live" | "speaking" | "sample" | "prototype" }) {
  const styles = {
    live: "bg-accent-on-dark text-dark",
    speaking: "border border-accent-on-dark text-accent-on-dark",
    sample: "border border-gold text-gold",
    prototype: "border border-inverse-fg/50 text-inverse-fg",
  } as const;
  return <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-bold ${styles[tone]}`}>{children}</span>;
}

/**
 * 4-6 実績（証明の序列）。濃緑。
 * 1 大カード2枚（実運用の交流会・申込サイト／生成AI講座）→ 2 現場実績の帯（businessImpactMetrics）→ 3 小カード3枚（デモ・試作・制作見本）。
 * - 順次表示は DOM の順（大カード → 帯 → 小カード）で、画面に入った順に現れる
 * - 数字・ラベルはすべてテキストで持ち、動きを止めても読み上げでも読める
 * - 制作見本は「架空／受注実績ではありません」をカード内に常に出す。講師登録は講座カード内の小さな補足に留める
 */
export function HomeProof({
  meetup,
  seminar,
  seminarHref,
  small,
}: {
  meetup: ProofImage | null;
  seminar: ProofImage | null;
  seminarHref: string;
  small: ProofSmallCard[];
}) {
  const { meetup: m, seminar: s } = homeProof;
  return (
    <section id="works" aria-labelledby="works-title" className="lp-on-dark border-t border-inverse-fg/10 bg-dark py-16 text-inverse-fg sm:py-24 lg:py-28">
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

        {/* 1 大カード2枚 */}
        <div className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          <article data-lp-reveal style={delay(0)} aria-labelledby="proof-meetup" className="flex flex-col overflow-hidden rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04]">
            {meetup && (
              <div className="relative aspect-[16/9] bg-surface">
                <Image src={meetup.image} alt={meetup.imageAlt} fill sizes="(min-width: 768px) 36rem, 90vw" className="object-cover object-top" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <Label tone="live">{m.label}</Label>
                <h3 id="proof-meetup" className="text-sm font-bold text-inverse-fg/85 [word-break:auto-phrase]">{m.title}</h3>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">
                {m.figure}
                <span className="block text-sm font-medium tracking-normal text-inverse-fg/80 sm:ml-1 sm:inline">{m.figureNote}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-inverse-fg/85 sm:text-base [word-break:auto-phrase]">{m.line}</p>
              <Link href={`/works#work-${m.slug}`} className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                申込サイトの詳細を見る <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </article>

          <article data-lp-reveal style={delay(1)} aria-labelledby="proof-seminar" className="flex flex-col overflow-hidden rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04]">
            {seminar && (
              <div className="relative aspect-[16/9] bg-surface">
                <Image src={seminar.image} alt={seminar.imageAlt} fill sizes="(min-width: 768px) 36rem, 90vw" className="object-cover object-top" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <Label tone="speaking">{s.label}</Label>
                <h3 id="proof-seminar" className="text-sm font-bold text-inverse-fg/85 [word-break:auto-phrase]">{s.title}</h3>
              </div>
              <p className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight">{s.figure}</p>
              <p className="mt-3 text-sm leading-relaxed text-inverse-fg/85 sm:text-base [word-break:auto-phrase]">{s.line}</p>
              {/* 直近の講座の参加者・実演・アンケート（数字はすべて homeSeminarRecord から） */}
              <p className="mt-2 text-sm leading-relaxed text-accent-on-dark [word-break:auto-phrase]">{s.recent}</p>
              {/* 講師チーム登録は実施実績ではないため、小さな補足に留める */}
              <p className="mt-4 border-t border-inverse-fg/15 pt-3 text-xs leading-relaxed text-inverse-fg/75 [word-break:auto-phrase]">{s.registration}</p>
              <Link href={seminarHref} className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
                講座の記録を見る <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </article>
        </div>

        {/* 2 現場実績の帯（正本：site.ts businessImpactMetrics。/profile と同じ表現） */}
        <div data-lp-reveal className="mt-6 flex flex-col gap-4 border-y border-inverse-fg/15 py-5 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 text-xs font-bold text-inverse-fg/80">SES営業の現場実績</p>
          <dl className="grid flex-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {businessImpactMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="text-xs text-inverse-fg/75">{metric.label}</dt>
                <dd className="order-first text-lg font-bold leading-snug text-gold sm:text-xl [word-break:auto-phrase]">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/profile#business-impact" className="shrink-0 text-sm font-bold text-accent-on-dark underline-offset-4 hover:underline">
            経歴を見る <span aria-hidden>&rarr;</span>
          </Link>
        </div>

        {/* 3 小カード3枚（デモ・試作・制作見本）。課題／確認できていること／未検証の境界を必ず書く */}
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {small.map((card, index) => (
            <li key={card.slug} data-lp-reveal style={delay(index)} className="flex flex-col overflow-hidden rounded-card border border-inverse-fg/15 bg-inverse-fg/[0.04]">
              {/* スマホでは画像を出さず、課題・確認・境界の文で読ませる（ページを長くしない） */}
              <div className="relative hidden aspect-[16/9] bg-surface sm:block">
                <Image src={card.image} alt={card.imageAlt} fill sizes="(min-width: 768px) 24rem, 90vw" className="object-cover object-top" />
              </div>
              {/* 画像の補足。画像を出さないスマホでは、補足も出さない */}
              {card.imageNote && (
                <p className="hidden border-b border-inverse-fg/15 px-5 py-2.5 text-xs leading-relaxed text-inverse-fg/75 sm:block">{card.imageNote}</p>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Label tone={card.sample ? "sample" : "prototype"}>{card.status}</Label>
                  {card.sample && <span className="text-xs font-bold text-gold">架空／受注実績ではありません</span>}
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug [word-break:auto-phrase]">{card.title}</h3>
                <dl className="mt-3 grid gap-2 text-sm leading-relaxed">
                  {[
                    ["課題", card.problem],
                    ["確認できていること", card.confirmed],
                    ["未検証の境界", card.boundary],
                  ].map(([term, text]) => (
                    <div key={term}>
                      <dt className="text-[0.6875rem] font-bold text-inverse-fg/75">{term}</dt>
                      <dd className="text-inverse-fg/90 [word-break:auto-phrase]">{text}</dd>
                    </div>
                  ))}
                </dl>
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
