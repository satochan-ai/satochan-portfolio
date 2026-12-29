import Image from "next/image";

import type { CSSProperties } from "react";

import { SvcSection } from "@/components/services/SvcSection";
import { Tag } from "@/components/ui/Tag";
import {
  publicTools,
  works,
  type MiniCase as MiniCaseData,
  type Work,
  type WorkStatusKind,
} from "@/content/works";

/** 順次表示のずらし（60ms 間隔、4つ目以降は積み上げない） */
const delay = (index: number) => ({ "--svc-delay": `${Math.min(index, 3) * 60}ms` }) as CSSProperties;

/**
 * 公開状況のラベル。hover しなくても常に見える位置に置き、色面で区別する（色は既存トークンだけ）。
 * 運用中＝Verdy Green の塗り、デモ・試作＝薄緑の面、講師・登壇＝緑の枠、個人利用＝薄い面。
 * 制作見本は濃緑の面に金の文字とし、「架空／受注実績ではありません」を常に並べて表示する。
 */
const labelTone: Record<WorkStatusKind, string> = {
  live: "bg-accent text-inverse-fg",
  development: "border border-accent bg-accent-soft text-accent",
  speaking: "border border-accent text-accent",
  personal: "border border-line bg-surface text-muted",
};

function WorkLabel({ work }: { work: Work }) {
  const sample = work.slug.startsWith("sample-");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${sample ? "bg-dark text-gold" : labelTone[work.statusKind]}`}>
        {work.statusLabelJa}
      </span>
      {sample && <span className="text-xs font-bold text-fg">架空／受注実績ではありません</span>}
    </div>
  );
}

/** PROBLEM → APPROACH → CHANGED STATE の要約。compact指定でカード内向けに視覚強度を下げる。 */
function MiniCase({
  data,
  compact,
}: {
  data: MiniCaseData;
  compact?: boolean;
}) {
  const items = [
    { label: "課題", text: data.problem },
    { label: "判断・設計", text: data.approach },
    { label: "現在確認できている状態", text: data.changedState },
  ];

  return (
    <dl
      className={
        compact
          ? "mt-2.5 space-y-1.5 border-t border-line pt-2.5"
          : "mt-3 space-y-2 border-t border-line pt-3"
      }
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt
            className={`font-mono text-[0.6875rem] uppercase tracking-wide ${
              compact ? "text-muted" : "text-accent"
            }`}
          >
            {item.label}
          </dt>
          <dd
            className={`mt-1 leading-relaxed text-fg [word-break:auto-phrase] ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {item.text}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function WorkThumb({ work }: { work: Work }) {
  if (work.image) {
    return (
      <div className="relative aspect-16/10 w-full overflow-hidden border-b border-line bg-surface">
        <Image
          src={work.image}
          alt={work.imageAlt ?? work.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="work-card-image object-cover"
        />
      </div>
    );
  }

  // 画像未設定のカードは、テキストを重複させない静かなカバーを表示する
  // （実物のスクリーンショットが用意でき次第、image を設定するだけで差し替わる）
  return (
    <div
      aria-hidden
      className="flex aspect-16/10 w-full flex-col justify-end border-b border-line bg-surface p-6"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 11px, var(--color-line) 11px 12px)",
      }}
    >
      <span className="block h-1 w-10 bg-accent" />
    </div>
  );
}

/** 制作物から相談できる業務への関連付け。納品実績ではないことが分かるラベルで表示する。 */
function RelatedConsultation({ text }: { text: string }) {
  return (
    <p className="mt-3 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
      <span className="mr-1.5 font-medium text-accent">関連するご相談</span>
      {text}
    </p>
  );
}

/** 制作でのAIの使い方。/works の一覧でだけ表示する。 */
function AiUsage({ text }: { text: string }) {
  return (
    <p className="mt-3 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
      <span className="mr-1.5 font-medium text-accent">AIの使い方</span>
      {text}
    </p>
  );
}

type CardOptions = {
  /** カードに付けるアンカーid。 */
  anchorId?: string;
  /** Case Studyへのリンクの前に付けるパス（トップでは "/works"、/works では空）。 */
  caseBase?: string;
  /** AIの使い方を表示するか。トップページの情報量を増やさないため既定は無効。 */
  showAiUsage?: boolean;
};

/** Secondary Works（Featured以外）は一覧性を優先し、余白と本文量をやや抑えて表示する。 */
function WorkCard({
  work,
  anchorId,
  caseBase = "",
  showAiUsage = false,
  index = 0,
}: { work: Work; index?: number } & CardOptions) {
  const cardStack = work.cardStack ?? work.stack.slice(0, 4);

  return (
    <li
      id={anchorId}
      data-work-categories={work.filters.join(" ")}
      data-svc-reveal
      style={delay(index)}
      className="work-card svc-card flex h-full scroll-mt-24 flex-col overflow-hidden rounded-card border border-line bg-bg"
    >
      <WorkThumb work={work} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {work.category && (
          <p className="mb-2 text-xs font-medium text-accent">{work.category}</p>
        )}
        <WorkLabel work={work} />

        <h3 className="mt-3 text-h3 font-bold [word-break:auto-phrase]">{work.title}</h3>

        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {work.summary}
        </p>

        {work.usedFor && (
          <dl className="mt-4 border-t border-line pt-3.5 text-sm">
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">
              Used for
            </dt>
            <dd className="mt-1 leading-relaxed text-fg">{work.usedFor}</dd>
          </dl>
        )}

        {work.highlights.length > 0 && (
          <ul className="mt-3.5 space-y-1.5 text-sm text-fg">
            {work.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-2 size-1 shrink-0 rounded-full bg-line"
                />
                <span className="text-muted">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {work.miniCase && <MiniCase data={work.miniCase} compact />}

        {showAiUsage && work.aiUsage && <AiUsage text={work.aiUsage} />}

        {work.relatedConsultation && (
          <RelatedConsultation text={work.relatedConsultation} />
        )}

        <div className="mt-auto pt-4">
          {cardStack.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {cardStack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          )}

          {(work.href || work.caseStudyHref) && (
            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {work.href && (
                <a
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  {work.hrefLabel ?? "サイトを見る"}
                  <span className="sr-only">（{work.title}・別タブで開く）</span>
                  <span aria-hidden className="work-card-arrow">&#8599;</span>
                </a>
              )}
              {work.caseStudyHref && (
                <a
                  href={`${caseBase}${work.caseStudyHref}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  {work.caseStudyLabel ?? "事例を見る"}
                  <span className="sr-only">（{work.title}）</span>
                  <span aria-hidden className="work-card-arrow">&rarr;</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

/**
 * /works の CASE 形式。大きめの画像・制作内容の箇条書き・技術タグ・状態ラベルを1件ずつ表示する。
 */
function CaseWorkCard({ work }: { work: Work }) {
  // デモURLがある作品は「デモを見る」、それ以外の公開URLは「サイトを見る」と表示する。
  const linkLabel = work.hrefLabel?.includes("Demo") ? "デモを見る" : "サイトを見る";

  return (
    <li id={`work-${work.slug}`} data-work-categories={work.filters.join(" ")} data-svc-reveal className="work-card svc-card scroll-mt-24 overflow-hidden rounded-card border border-line bg-bg">
      <article className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col border-b border-line bg-surface lg:border-b-0 lg:border-r">
          <div className={`relative aspect-16/10 w-full overflow-hidden ${work.screens ? "" : "lg:aspect-auto lg:flex-1"}`}>
          {work.image ? (
            <Image
              src={work.image}
              alt={work.imageAlt ?? work.title}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="work-card-image object-cover object-top"
            />
          ) : (
            <div
              aria-hidden
              className="flex h-full min-h-48 w-full flex-col justify-end p-6"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, transparent 0 11px, var(--color-line) 11px 12px)",
              }}
            >
              <span className="block h-1 w-10 bg-accent" />
            </div>
          )}
        </div>
          {work.screens?.map((screen) => (
            <div key={screen.src} className="relative aspect-16/10 w-full overflow-hidden border-t border-line">
              <Image src={screen.src} alt={screen.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="work-card-image object-cover object-top" />
            </div>
          ))}
          {work.imageNote && (
            <p className="border-t border-line px-6 py-3 text-xs leading-relaxed text-muted sm:px-7">
              {work.imageNote}
            </p>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-7 lg:p-10">
          <p className="font-mono text-sm font-bold tracking-[0.14em] text-accent">
            事例 {work.caseNo}
          </p>

          {work.category && (
            <p className="mt-3 text-xs font-medium text-accent">{work.category}</p>
          )}
          <div className="mt-2.5">
            <WorkLabel work={work} />
          </div>

          <h3 className="mt-3 text-h3 font-bold [word-break:auto-phrase] lg:text-h2">{work.title}</h3>

          <p className="mt-3 text-sm leading-relaxed text-muted lg:text-base">
            {work.summary}
          </p>

          {work.highlights.length > 0 && (
            <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-sm text-fg">
              {work.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                  />
                  <span className="[word-break:auto-phrase]">{item}</span>
                </li>
              ))}
            </ul>
          )}

          {work.miniCase && <MiniCase data={work.miniCase} />}

          {work.aiUsage && <AiUsage text={work.aiUsage} />}

          {work.relatedConsultation && (
            <RelatedConsultation text={work.relatedConsultation} />
          )}

          <div className="mt-auto pt-6">
            {work.stack.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {work.stack.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            )}

            {(work.href || work.caseStudyHref) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                {work.href && (
                  <a
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    {linkLabel}
                    <span className="sr-only">（{work.title}・別タブで開く）</span>
                    <span aria-hidden className="work-card-arrow">&#8599;</span>
                  </a>
                )}
                {work.caseStudyHref && (
                  <a
                    href={work.caseStudyHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    {work.caseStudyLabel ?? "事例を見る"}
                    <span className="sr-only">（{work.title}）</span>
                    <span aria-hidden className="work-card-arrow">&rarr;</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
      {work.photos && (
        <ul className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
          {work.photos.map((photo) => (
            <li key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1184px) 560px, (min-width: 640px) 50vw, 100vw"
                className="aspect-16/10 h-auto w-full object-cover"
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Selected Works の従属コンテンツ。実際に公開している小規模ツールを、
 * 画像なしの軽いカードで並べて Featured / Secondary Works の主役性を崩さない。
 */
function PublicTools() {
  return (
    <div data-work-group className="mt-12 border-t border-line pt-10 sm:mt-14">
      <h3 className="font-mono text-eyebrow font-medium uppercase text-accent">
        公開ツール
      </h3>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted [word-break:auto-phrase]">
        営業・採用・AI活用の現場課題をもとに制作した、小規模な診断・チェックツールです。ブラウザ上で動作し、入力内容を外部へ送信しません。
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {publicTools.map((tool, index) => (
          <li key={tool.slug} data-work-categories={tool.filters.join(" ")} data-svc-reveal style={delay(index)} className="work-card svc-card rounded-card">
            <article className="flex h-full flex-col rounded-card border border-line bg-bg p-5 sm:p-6">
              <p className="text-xs font-medium text-accent [word-break:auto-phrase]">
                {tool.usedFor}
              </p>
              <h4 className="mt-2 text-base font-semibold text-fg [word-break:auto-phrase]">
                {tool.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                {tool.description}
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-5">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full border border-accent bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
                    {tool.statusLabel}
                  </span>
                  {tool.statusNote && (
                    <span className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-bold text-muted">
                      {tool.statusNote}
                    </span>
                  )}
                </div>

                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-accent hover:underline"
                >
                  ツールを開く
                  <span className="sr-only">（{tool.title}・別タブで開く）</span>
                  <span aria-hidden className="work-card-arrow">
                    &#8599;
                  </span>
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** CASE 番号が付いた作品を番号順に返す。 */
export function getCaseWorks() {
  return works
    .filter((work) => work.caseNo)
    .sort((a, b) => (a.caseNo ?? "").localeCompare(b.caseNo ?? ""));
}

function PublicScopeNote() {
  return (
    <p className="mt-8 text-sm text-muted">
      ※ 掲載内容は公開可能な範囲に限定しています。
    </p>
  );
}

/** /works 上部：CASE 01〜 の制作実績。 */
export function CaseWorks() {
  return (
    <div data-work-group>
      <SvcSection id="case-works" eyebrow="事例" title="制作実績" tone="surface" space="lp">
        <ol className="space-y-6 sm:space-y-8">
          {getCaseWorks().map((work) => (
            <CaseWorkCard key={work.slug} work={work} />
          ))}
        </ol>
      </SvcSection>
    </div>
  );
}

/** /works：CASE 以外の作品を元の順序で表示し、公開ツールも続けて掲載する。 */
export function WorksList() {
  const otherWorks = works.filter((work) => !work.caseNo);

  return (
    <div data-work-group>
      <SvcSection id="works" eyebrow="制作物" title="その他の制作物" space="lp">
        <div data-work-group>
          <ul className="grid gap-6 sm:grid-cols-2">
            {otherWorks.map((work, index) => (
              <WorkCard
                key={work.slug}
                work={work}
                anchorId={`work-${work.slug}`}
                showAiUsage
                index={index}
              />
            ))}
          </ul>
        </div>

        <PublicTools />

        <PublicScopeNote />
      </SvcSection>
    </div>
  );
}
