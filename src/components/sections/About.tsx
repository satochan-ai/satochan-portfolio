import Image from "next/image";

import { Section } from "@/components/ui/Section";
import { about } from "@/content/site";

/** プロフィール写真が用意できたらここにパスを設定する。null の間は表示しない。 */
const profilePhoto: { src: string; alt: string } | null = null;

export function About({ titleAs }: { titleAs?: "h1" | "h2" } = {}) {
  return (
    <Section
      titleAs={titleAs}
      id="about"
      eyebrow="About"
      title={
        <>
          SES営業・採用の経験を、
          <br />
          業務改善と仕組みづくりに。
        </>
      }
      lead="これまでの中心的な経験、最近取り組み始めた業務、個人での活動を分けて紹介します。"
      tone="surface"
    >
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          {about.paragraphs.map((text) => (
            <p key={text} className="text-sm leading-loose text-fg sm:text-base">
              {text}
            </p>
          ))}
        </div>

        <div className="space-y-8">
          {profilePhoto && (
            <div className="relative aspect-4/5 w-full max-w-64 overflow-hidden rounded-card border border-line bg-bg">
              <Image
                src={profilePhoto.src}
                alt={profilePhoto.alt}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          )}

          <div>
            <h3 className="text-eyebrow font-medium uppercase text-muted">
              Career
            </h3>
            <ul className="mt-5">
              {about.career.map((item, index) => (
                <li key={item.title} className="relative pb-8 pl-8 last:pb-0">
                  {/* この点から次の点までの縦線。最後のブロックには引かない。 */}
                  {index < about.career.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -bottom-2.5 left-[5px] top-2.5 w-0.5 bg-line"
                    />
                  )}
                  <span
                    aria-hidden
                    className="absolute left-0 top-1 size-3 rounded-full bg-accent"
                  />
                  <p className="text-sm font-medium leading-5 text-accent">
                    {item.period}
                  </p>
                  <p className="mt-1 font-bold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
