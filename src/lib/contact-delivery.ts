import type { ValidContactPayload } from "@/lib/contact";

/**
 * お問い合わせを Google Apps Script（GAS）のウェブアプリへ送る。サーバー側だけで使う。
 *
 * - 送り先と合言葉は環境変数から読む。クライアント・ログ・エラー表示には出さない
 * - GAS はリクエストヘッダーを読めないため、合言葉は本文に入れる
 * - GAS は処理に失敗しても HTTP 200 を返すため、必ず本文の ok で判定する
 */

/** 記録とメール送信を終えてから応答するため、GAS の起動の遅れも含めて長めに待つ */
const GAS_TIMEOUT_MS = 30_000;
const MIN_SECRET_LENGTH = 32;

export type DeliveryResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

type GasResponse = {
  ok?: boolean;
  data?: { notified?: boolean };
  error?: { code?: string };
};

/** 設定の誤りで別の宛先へ個人情報を送らないよう、GAS の公開用 URL だけを受け付ける。 */
function readGasUrl(): string | null {
  const value = process.env.CONTACT_GAS_URL?.trim();
  return value && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(value) ? value : null;
}

function readSecret(): string | null {
  const value = process.env.CONTACT_GAS_SECRET?.trim();
  return value && value.length >= MIN_SECRET_LENGTH ? value : null;
}

export async function deliverContact(
  contact: Omit<ValidContactPayload, "website" | "category">,
  categoryLabel: string,
): Promise<DeliveryResult> {
  const url = readGasUrl();
  const secret = readSecret();
  if (!url || !secret) {
    const missing = [!url && "CONTACT_GAS_URL", !secret && "CONTACT_GAS_SECRET"].filter(Boolean);
    console.error(`${missing.join(", ")} is not configured or invalid.`);
    return { ok: false, reason: "not_configured" };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "contact",
        secret,
        payload: {
          name: contact.name,
          company: contact.company,
          email: contact.email,
          category: categoryLabel,
          message: contact.message,
          // 本番以外（Preview・ローカル）からの送信を、シートとメールで見分けられるようにする
          environment: process.env.VERCEL_ENV === "production" ? "production" : "test",
        },
      }),
      signal: AbortSignal.timeout(GAS_TIMEOUT_MS),
      cache: "no-store",
    });

    const result = (await response.json().catch(() => null)) as GasResponse | null;
    if (!response.ok || result?.ok !== true) {
      console.error("Contact delivery failed.", {
        status: response.status,
        code: result?.error?.code ?? "INVALID_RESPONSE",
      });
      return { ok: false, reason: "failed" };
    }

    // シートには記録済み。通知メールだけが失敗した場合は、送信者には成功として返し、ログに残す
    if (result.data?.notified === false) {
      console.warn("Contact was recorded, but the notification email was not sent.");
    }
    return { ok: true };
  } catch (error) {
    console.error("Contact delivery failed.", { name: error instanceof Error ? error.name : "unknown" });
    return { ok: false, reason: "failed" };
  }
}
