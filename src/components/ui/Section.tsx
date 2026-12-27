import type { ReactNode } from "react";

type SectionTone = "default" | "surface" | "dark";

const toneClass: Record<SectionTone, string> = {
  default: "bg-bg text-fg",
  surface: "bg-surface text-fg",
  dark: "section-dark bg-dark text-inverse-fg",
};

type SectionProps = {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  /** 見出し直下に置く、このブロックの位置づけを示す1文。lead より前に表示する。 */
  note?: string;
  lead?: string;
  /** 導入文の段落に付けるid（旧アンカーの受け皿などに使う）。 */
  leadId?: string;
  tone?: SectionTone;
  eyebrowVariant?: "default" | "code";
  /** ページの最初のセクションでは h1 にする。既定は h2。 */
  titleAs?: "h1" | "h2";
  /** 上の余白と見出し下の余白を詰める。最初の内容を早く見せたいセクションで使う。 */
  compactTop?: boolean;
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  note,
  lead,
  leadId,
  tone = "default",
  eyebrowVariant = "default",
  titleAs: Title = "h2",
  compactTop = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={`${toneClass[tone]} border-t border-line/70 ${
        compactTop ? "pb-20 pt-4 sm:pb-28" : "py-20 sm:py-28"
      }`}
    >
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        {(eyebrow || title || lead) && (
          <header className="max-w-prose">
            {eyebrow && (
              <p
                className={`text-eyebrow font-medium uppercase ${
                  eyebrowVariant === "code" ? "font-mono" : ""
                } ${
                  tone === "dark" ? "text-gold" : "text-accent"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <Title
                id={`${id}-title`}
                className="mt-4 text-h2 font-bold [text-wrap:balance]"
              >
                {title}
              </Title>
            )}
            {note && (
              <p
                className={`mt-4 text-sm font-medium leading-relaxed ${
                  tone === "dark" ? "text-inverse-fg/90" : "text-fg"
                }`}
              >
                {note}
              </p>
            )}
            {lead && (
              <p
                id={leadId}
                className={`mt-5 text-base leading-relaxed sm:text-lg ${
                  tone === "dark" ? "text-inverse-fg/70" : "text-muted"
                }`}
              >
                {lead}
              </p>
            )}
          </header>
        )}
        <div className={eyebrow || title || lead ? (compactTop ? "mt-4" : "mt-12 sm:mt-16") : ""}>
          {children}
        </div>
      </div>
    </section>
  );
}
