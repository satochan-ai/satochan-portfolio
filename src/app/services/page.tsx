import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";

import { AiWorkflow } from "@/components/sections/AiWorkflow";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Section } from "@/components/ui/Section";
import {
  featuredServices,
  formatServiceNumber,
  otherConsultation,
  otherConsultationAnchorId,
  otherServices,
  serviceFaq,
  supportProcess,
  useCaseCategories,
  type Service,
} from "@/content/services";
import { getSiteUrl } from "@/content/site";
import { socialMetadata } from "@/lib/social-metadata";

const title = "営業・採用のAI活用・業務改善支援｜ポートフォリオ";
const description =
  "SES営業・採用の現場経験をもとに、AI活用、業務フロー整理、営業・採用業務の仕組み化、小規模な業務ツール試作について個人でのご相談・協業を受け付けています。";
const siteUrl = getSiteUrl();

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return {
    title: { absolute: title },
    description,
    ...(siteUrl ? { alternates: { canonical: "/services" } } : {}),
    ...(await socialMetadata(parent, { title, description, path: "/services" })),
  };
}

/** サービスの一覧。アンカー（#service-XX）は services.ts の no を使い、画面の番号は表示順から作る。 */
function ServiceList({
  services,
  numbered = false,
}: {
  services: Service[];
  numbered?: boolean;
}) {
  const columns = numbered
    ? "lg:grid-cols-[5rem_minmax(0,0.8fr)_minmax(0,1.2fr)]"
    : "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]";


  return (
    <ol className="border-t border-line">
      {services.map((service, index) => (
        <li key={service.no} id={`service-${service.no}`} className={`scroll-mt-24 grid gap-5 border-b border-line py-8 lg:gap-8 ${columns}`}>
          {numbered && <span className="font-mono text-sm text-accent">{formatServiceNumber(index)}</span>}
          <div>
            <h3 className="text-h3 font-bold [word-break:auto-phrase]">{service.title}</h3>
            <p className="mt-3 text-sm font-medium leading-relaxed text-fg">{service.problem}</p>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-muted">{service.support}</p>

            <div className="mt-3.5">
              <span className="font-mono text-xs text-accent">目指す状態</span>
              <p className="mt-1 text-sm font-medium leading-relaxed text-fg [word-break:auto-phrase]">
                {service.after}
              </p>
            </div>

            <div className="mt-3.5">
              <span className="font-mono text-xs text-accent">成果物の例</span>
              <p className="mt-1 text-xs leading-relaxed text-muted">範囲はご相談内容に応じて決めます</p>
              <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-fg">
                {service.deliverables.map((item) => (
                  <li key={item} className="[word-break:auto-phrase]">{item}</li>
                ))}
              </ul>
            </div>

            {service.principle && (
              <p className="mt-3 text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                {service.principle}
              </p>
            )}

            {service.examples.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-fg">
                {service.examples.map((example) => <li key={example}>{example}</li>)}
              </ul>
            )}
            <div className="mt-4">
              <span className="font-mono text-xs text-muted">関連実績</span>
              <ul className="mt-2 space-y-1.5">
                {service.relatedWorks.map((work) => (
                  <li key={work.name} className="text-xs leading-relaxed text-muted [word-break:auto-phrase]">
                    <Link href={work.href ?? "/works"} className="font-medium text-accent hover:text-accent-hover hover:underline">
                      {work.name}
                    </Link>
                    {work.reason && (
                      <>
                        <span className="mx-1.5 text-line" aria-hidden>/</span>
                        {work.reason}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section aria-labelledby="services-title" className="border-t border-line/70 bg-bg py-20 sm:py-28">
        <div className="mx-auto w-full max-w-page px-5 sm:px-8">
          <p className="text-eyebrow font-medium uppercase text-accent">サービス／相談</p>
          <h1 id="services-title" className="mt-5 max-w-[19ch] text-display font-bold [text-wrap:balance] [word-break:auto-phrase]">
            現場業務の整理から、<br />AI活用・仕組み化・小さな実装まで。
          </h1>
          <p className="mt-7 max-w-prose text-base leading-loose text-muted sm:text-lg">
            営業・採用などの実務課題を整理し、AIを使える工程、人が判断する工程、仕組みにした方がよい工程を切り分けます。必要な場合は、小さな業務ツールの試作まで対応します。
          </p>
          <p className="mt-6 text-sm leading-relaxed text-muted">個人でのご相談・協業についてご案内しています。</p>
        </div>
      </section>

      <Section
        id="service-areas"
        eyebrow="サービス"
        title="ご相談いただけるサービス"
        lead="困りごとを起点に、現場で続けられる形を考えます。"
        tone="surface"
      >
        <ServiceList services={featuredServices} numbered />

        <div className="mt-10 border-l-2 border-accent pl-5">
          <h3 className="text-h3 font-bold">研修・勉強会のご相談にも対応しています。</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">SES営業、生成AI活用、業務でのAI利用をテーマに、実務で使える形で共有します。</p>
          <Link href="/profile#speaking" className="mt-4 inline-flex text-sm font-medium text-accent hover:text-accent-hover hover:underline">
            登壇実績を見る →
          </Link>
        </div>
      </Section>

      <Section
        id={otherConsultationAnchorId}
        eyebrow="その他の相談"
        title="その他のご相談"
      >
        <div className="max-w-prose border-l-2 border-accent pl-5">
          <h3 className="text-h3 font-bold [word-break:auto-phrase]">{otherConsultation.heading}</h3>
          {otherConsultation.paragraphs.map((text) => (
            <p key={text} className="mt-3 text-sm leading-relaxed text-fg">{text}</p>
          ))}
          <p className="mt-3 text-xs leading-relaxed text-muted">{otherConsultation.note}</p>
        </div>
        <div className="mt-10">
          <ServiceList services={otherServices} />
        </div>
      </Section>

      <Section
        id="use-cases"
        eyebrow="活用事例"
        title="業務のこんな場面から、改善できます。"
        lead="「AIを導入したい」から考えるのではなく、日々の業務で手間や属人化が起きている場面から整理します。"
      >
        <ol className="grid border-t border-line sm:grid-cols-2">
          {useCaseCategories.map((category) => (
            <li
              key={category.no}
              className="border-b border-line py-2 sm:px-6 sm:[&:nth-child(odd)]:border-r"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">{category.no}</span>
                <h3 className="text-h3 font-bold [word-break:auto-phrase]">{category.title}</h3>
              </div>
              <ul className="mt-2 space-y-1 text-sm leading-normal text-muted">
                {category.cases.map((useCase) => (
                  <li key={useCase} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    <span className="[word-break:auto-phrase]">{useCase}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="service-process"
        title="進め方"
        note="お客様との仕事の進め方です。"
        lead="いきなりツールを作るのではなく、現場の状況を整理するところから始めます。"
        tone="surface"
      >
        <ol className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {supportProcess.map((step, index) => (
            <li key={step} className="border-t border-line pt-4">
              <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-h3 font-bold">{step}</h3>
            </li>
          ))}
        </ol>
      </Section>

      <AiWorkflow />

      <Section
        id="service-contact"
        eyebrow="お問い合わせ"
        title="まずは、課題整理からご相談ください。"
        lead="「何をAI化すべきか分からない」「ツールにするべきか判断できない」といった段階でも構いません。"
        tone="dark"
      >
        <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-accent-on-dark px-6 py-3.5 text-sm font-medium text-fg transition-colors hover:bg-inverse-fg">
          相談する
        </Link>
      </Section>
      <Section id="service-faq" title="よくある質問">
        <FaqAccordion items={serviceFaq} />
      </Section>
    </>
  );
}
