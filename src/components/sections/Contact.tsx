import { Section } from "@/components/ui/Section";
import { contractTerms } from "@/content/services";
import { contactChannels, contactSteps, contactTopics } from "@/content/site";

import { ContactForm } from "./ContactForm";

export function Contact({ titleAs }: { titleAs?: "h1" | "h2" } = {}) {
  const availableChannels = contactChannels.filter(
    (channel) => channel.href !== null && channel.value !== null,
  );

  return (
    <Section
      titleAs={titleAs}
      id="contact"
      eyebrow="お問い合わせ"
      eyebrowVariant="code"
      title={
        <>
          仕事やAI活用について、
          <br className="sm:hidden lg:block" />
          お気軽にご相談ください。
        </>
      }
      lead="営業・採用支援、AI導入・業務改善、Webサイト・LP制作、研修・講座、採用・お仕事についてのご相談を受け付けています。課題がまだ整理できていない段階でも構いません。"
      tone="dark"
    >
      <div className="-mt-4 mb-8 sm:-mt-8 sm:mb-10">
        <a
          href="#contact-form"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent-on-dark px-6 py-3 text-sm font-medium text-fg transition-colors hover:bg-inverse-fg focus-visible:outline-accent-on-dark"
        >
          フォームへ進む
        </a>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-10">
        <div className="space-y-6">
          <div className="rounded-card border border-inverse-fg/15 p-7">
            <h2 className="text-h3 font-bold text-inverse-fg">
              ご相談いただける内容
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-inverse-fg/75">
              {contactTopics.map((topic) => (
                <li key={topic} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-inverse-fg/50"
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-inverse-fg/15 p-7">
            <h2 className="text-h3 font-bold text-inverse-fg">進め方</h2>
            <p className="mt-4 text-sm leading-relaxed text-inverse-fg/70">
              現状のヒアリングから始めます。いきなりツールを作る前に、どこに手間がかかっているのか、AIに任せる工程と人が判断する工程をどう分けるのかを整理するところからご一緒します。
            </p>
          </div>

          <section
            aria-labelledby="contact-flow-title"
            className="rounded-card border border-inverse-fg/15 p-7"
          >
            <h2 id="contact-flow-title" className="text-h3 font-bold text-inverse-fg">
              問い合わせ後の流れ
            </h2>
            <ol className="mt-4 list-decimal space-y-4 pl-5 text-sm marker:font-mono marker:text-gold">
              {contactSteps.map(({ title, description }) => (
                <li key={title} className="pl-1">
                  <h3 className="font-medium text-inverse-fg">{title}</h3>
                  <p className="mt-1 leading-relaxed text-inverse-fg/70">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {availableChannels.length > 0 && (
            <div className="rounded-card border border-inverse-fg/15 p-7">
              <h2 className="text-eyebrow font-medium uppercase text-gold">
                制作物／コード
              </h2>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
                {availableChannels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-2 py-1 text-sm text-inverse-fg hover:underline"
                    >
                      <span className="font-medium">{channel.label}</span>
                      <span className="text-inverse-fg/70">{channel.value}</span>
                      <span className="sr-only">（別タブで開きます）</span>
                      <span aria-hidden className="text-inverse-fg/70">
                        &#8599;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-card border border-inverse-fg/15 p-7">
            <h2 className="text-h3 font-bold text-inverse-fg">
              初回30分のご相談は無料
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-inverse-fg/70">
              調査・資料作成・ツール制作などの実作業は有料です。事前に内容とお見積もりをご提示し、合意いただいてから開始します。お見積もりなしに費用は発生しません。
            </p>
            <p className="mt-3 text-xs leading-relaxed text-inverse-fg/70">
              ※無料のご相談は相談内容の確認までとなり、詳細な分析や成果物の作成は含みません。
            </p>
            <p className="mt-3 text-xs leading-relaxed text-inverse-fg/70">
              ※{contractTerms.conflictNotice}
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
