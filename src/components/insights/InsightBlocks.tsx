import type { ReactNode } from "react";

import type { InsightBlock } from "@/content/insights";

/** `**強調**` を <strong> にする。それ以外の記法は使わない。 */
export function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-fg">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function InsightBlocks({ blocks }: { blocks: InsightBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className="mt-5 leading-loose text-fg/90 first:mt-0">
                {renderInline(block.text)}
              </p>
            );
          case "h3":
            return (
              <h3 key={index} className="mt-10 text-h3 font-bold text-fg [word-break:auto-phrase]">
                {renderInline(block.text)}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="mt-5 space-y-2.5 pl-1 first:mt-0">
                {block.items.map((item) => (
                  <li key={item} className="relative pl-5 leading-relaxed text-fg/90">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" />
                    {renderInline(item)}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index} className="mt-5 space-y-3 first:mt-0">
                {block.items.map((item, itemIndex) => (
                  <li key={item} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 leading-relaxed text-fg/90">
                    <span className="font-mono text-sm leading-[1.75] text-accent">{itemIndex + 1}.</span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            );
          case "flow":
            return (
              <ol
                key={index}
                aria-label="流れ"
                className="mt-6 flex flex-col gap-2 rounded-card border border-line bg-surface p-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:p-5"
              >
                {block.steps.map((step, stepIndex) => (
                  <li key={step} className="flex items-center gap-3 text-sm font-bold text-fg">
                    {stepIndex > 0 && (
                      <span aria-hidden className="text-accent">
                        <span className="sm:hidden">&darr;</span>
                        <span className="hidden sm:inline">&rarr;</span>
                      </span>
                    )}
                    <span className="[word-break:auto-phrase]">{step}</span>
                  </li>
                ))}
              </ol>
            );
        }
      })}
    </>
  );
}
