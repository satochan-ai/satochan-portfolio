import {
  acceptedContactCategories,
  validateContactPayload,
} from "@/lib/contact";
import { deliverContact } from "@/lib/contact-delivery";

/** GAS の応答待ち（最長30秒）が途中で打ち切られないようにする */
export const maxDuration = 45;

const MAX_PAYLOAD_BYTES = 16 * 1024;
const GENERIC_ERROR_MESSAGE =
  "送信できませんでした。時間を置いて、もう一度お試しください。";

function json(body: object, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ message: "不正なリクエストです。" }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
    return json({ message: "入力内容が長すぎます。" }, 413);
  }

  let body: string;
  try {
    body = await request.text();
  } catch {
    return json({ message: "不正なリクエストです。" }, 400);
  }

  if (new TextEncoder().encode(body).byteLength > MAX_PAYLOAD_BYTES) {
    return json({ message: "入力内容が長すぎます。" }, 413);
  }

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return json({ message: "不正なリクエストです。" }, 400);
  }

  const result = validateContactPayload(input);
  if (!result.data) {
    return json({ message: "入力内容を確認してください。", errors: result.errors }, 400);
  }

  if (result.data.website) {
    return json({ success: true });
  }

  const { name, company, email, category, message } = result.data;
  const categoryLabel =
    acceptedContactCategories.find((item) => item.value === category)?.label ?? category;

  const delivery = await deliverContact({ name, company, email, message }, categoryLabel);
  if (!delivery.ok) {
    return json(
      { message: GENERIC_ERROR_MESSAGE },
      delivery.reason === "not_configured" ? 503 : 502,
    );
  }

  return json({ success: true });
}
