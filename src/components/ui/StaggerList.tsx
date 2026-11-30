"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

const STAGGER_MS = 80;

type StaggerListProps = {
  as?: "ul" | "ol";
  className?: string;
  children: ReactNode;
};

/**
 * 子要素（li）を、初めて画面に入ったときだけ上から順にフェードアップ表示する。
 * - 動かすのは opacity / transform のみ。要素の占有領域は変えないためレイアウトシフトは起きない。
 * - JS 無効・prefers-reduced-motion: reduce では何もせず、最初から表示する。
 * - 表示後は data-reveal と遅延を外し、カード本来の transition（hover 等）を壊さない。
 */
export function StaggerList({ as = "ul", className, children }: StaggerListProps) {
  const Tag: ElementType = as;
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const items = Array.from(list.children) as HTMLElement[];
    const timers: number[] = [];
    items.forEach((item) => item.setAttribute("data-reveal", "hidden"));

    const observer = new IntersectionObserver(
      (entries) => {
        // 同時に画面へ入った要素だけを DOM 順に並べ、80ms 間隔でずらす
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => items.indexOf(a) - items.indexOf(b));

        entering.forEach((item, index) => {
          const delay = index * STAGGER_MS;
          observer.unobserve(item);
          item.style.transitionDelay = `${delay}ms`;
          item.setAttribute("data-reveal", "shown");
          timers.push(
            window.setTimeout(() => {
              item.removeAttribute("data-reveal");
              item.style.transitionDelay = "";
            }, delay + 700),
          );
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      items.forEach((item) => {
        item.removeAttribute("data-reveal");
        item.style.transitionDelay = "";
      });
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
