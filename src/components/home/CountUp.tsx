/**
 * 「16年」「約10年」「1,500+」のような表示値を、数字部分だけカウントアップさせる。
 * - HTML には最終値をそのまま出す（JS なし・動きを止めた状態でも正しい値が見える）
 * - 動かすのは LpMotion（[data-lp-count] を画面に入ったときに数える）
 * - 読み上げには最終値だけを渡し、途中の数字は aria-hidden にする
 */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  if (!match) return <>{value}</>;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));

  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden data-lp-count={target} data-lp-prefix={prefix} data-lp-suffix={suffix}>
        {value}
      </span>
    </>
  );
}
