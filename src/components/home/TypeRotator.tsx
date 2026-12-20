"use client";

import { useEffect, useState } from "react";

import { useLpMotion } from "./LpMotion";

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1800;

/**
 * サービス名を1文字ずつ表示して切り替える（ヒーローの1行）。
 * - 読み上げには、全サービス名を並べた文を常に渡す（動く文字は aria-hidden）
 * - 動きを止めているとき・動きを減らす設定では、最初のサービス名を静止表示する
 *   （全サービス名は直後の「できること」で一覧できるため、ここは1行の高さを保つことを優先する）
 */
export function TypeRotator({ items }: { items: string[] }) {
  const motionOn = useLpMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!motionOn) return;
    const word = items[index];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length === word.length) delay = HOLD_MS;

    const timer = window.setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % items.length);
      } else {
        setLength(length + (deleting ? -1 : 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [motionOn, items, index, length, deleting]);

  const all = items.join("／");

  return (
    <>
      <span className="sr-only">{all}</span>
      {motionOn ? (
        <span aria-hidden className="whitespace-nowrap">
          {items[index].slice(0, length)}
          <span className="lp-caret" />
        </span>
      ) : (
        <span aria-hidden className="whitespace-nowrap">
          {items[0]}
        </span>
      )}
    </>
  );
}
