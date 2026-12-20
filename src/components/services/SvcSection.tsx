import type { ReactNode } from "react";

type SvcTone = "default" | "surface";

const toneClass: Record<SvcTone, string> = {
  default: "bg-bg text-fg",
  surface: "bg-surface text-fg",
};

/**
 * /services・/works 専用のセクション枠。共通の Section（他ページでも使用）は変えずに、TOP の LP と同じ見せ方にする。
 * - 受け取る文言・id・見出しのレベル・aria は共通の Section と同じ。見出しの大きさと余白だけ TOP に揃える
 * - 見出しのまとまりは順次表示（data-svc-reveal）の対象
 * - space="lp" は TOP と同じ余白（ページを長くしたくない /works で使う）。既定は /services の余白
 */
export function SvcSection({
  id,
  eyebrow,
  title,
  note,
  lead,
  tone = "default",
  space = "wide",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  note?: string;
  lead?: string;
  tone?: SvcTone;
  space?: "wide" | "lp";
  children: ReactNode;
}) {
  const padding = space === "lp" ? "py-16 sm:py-24 lg:py-28" : "py-20 sm:py-28 lg:py-32";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${toneClass[tone]} border-t border-line/70 ${padding}`}>
      <div className="mx-auto w-full max-w-page px-5 sm:px-8">
        <header data-svc-reveal className="max-w-prose">
          {eyebrow && <p className="text-eyebrow font-medium uppercase text-accent">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.2] [text-wrap:balance] [word-break:auto-phrase]">
            {title}
          </h2>
          {note && <p className="mt-4 text-sm font-medium leading-relaxed text-fg">{note}</p>}
          {lead && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
        </header>
        <div className={space === "lp" ? "mt-8 sm:mt-12" : "mt-10 sm:mt-14"}>{children}</div>
      </div>
    </section>
  );
}
