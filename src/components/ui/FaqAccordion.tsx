"use client";

import { useId, useState } from "react";

type FaqItem = { question: string; answer: string };

/**
 * よくある質問の開閉式アコーディオン。
 * 回答は閉じていても DOM に残し（検索・読み上げ向け）、inert で操作・フォーカス対象から外す。
 */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ul className="max-w-prose border-t border-line">
      {items.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;

        return (
          <li key={question} className="border-b border-line">
            <h3 className="text-h3 font-bold [word-break:auto-phrase]">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="faq-trigger flex w-full items-start justify-between gap-4 py-6 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <span>
                  <span className="mr-2 text-accent">Q.</span>{" "}{question}
                </span>
                <span aria-hidden className="faq-icon mt-1.5 shrink-0 text-accent">
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              inert={!isOpen}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p className="pb-6 text-sm leading-relaxed text-muted [word-break:auto-phrase]">
                  <span className="mr-2 font-medium text-accent">A.</span>{" "}{answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
