/** 画面の選択肢（6サービス＋その他）。並びとサービスの対応は services.ts の serviceAreaGroups と同じ。 */
export const contactCategories = [
  { value: "ses", label: "SES営業・採用コンサルティング／実行支援" },
  { value: "ses_launch", label: "SES事業立ち上げ・伴走支援" },
  { value: "ai", label: "AI導入・業務改善コンサルティング" },
  { value: "web", label: "Webサイト・LP制作" },
  { value: "sales_training", label: "SES営業研修・人材育成" },
  { value: "lecture", label: "生成AI講座・企業向けAI研修" },
  { value: "other", label: "その他（採用・お仕事のご相談など）" },
] as const;

/** 画面には出さない旧値。改修前に開いたページからの送信を受け付けるために残す。 */
const legacyContactCategories = [
  { value: "job", label: "採用・お仕事について" },
  { value: "improvement", label: "業務改善について" },
] as const;

export const acceptedContactCategories = [...contactCategories, ...legacyContactCategories];

export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  category: string;
  message: string;
  website: string;
};

export type ContactField = keyof ContactPayload;
export type ContactErrors = Partial<Record<Exclude<ContactField, "website">, string>>;

export type ValidContactPayload = Omit<ContactPayload, "category"> & {
  category: (typeof acceptedContactCategories)[number]["value"];
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeLineBreaks(value: string) {
  return value.replace(/\r\n?/g, "\n");
}

export function validateContactPayload(
  value: unknown,
): { data: ValidContactPayload; errors: ContactErrors } | { data: null; errors: ContactErrors } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { data: null, errors: { message: "入力内容を確認してください。" } };
  }

  const payload = value as Partial<ContactPayload>;
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const category = typeof payload.category === "string" ? payload.category.trim() : "";
  const message =
    typeof payload.message === "string"
      ? normalizeLineBreaks(payload.message).trim()
      : "";
  const website = typeof payload.website === "string" ? payload.website.trim() : "";
  const errors: ContactErrors = {};

  if (name.length < 1 || name.length > 100) {
    errors.name = "お名前は1〜100文字で入力してください。";
  }
  if (company.length > 150) {
    errors.company = "会社名・組織名は150文字以内で入力してください。";
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    errors.email = "メールアドレスを正しく入力してください。";
  }
  if (!acceptedContactCategories.some((item) => item.value === category)) {
    errors.category = "お問い合わせ種別を選択してください。";
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = "お問い合わせ内容は10〜3000文字で入力してください。";
  }

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }

  return {
    data: {
      name,
      company,
      email,
      category: category as ValidContactPayload["category"],
      message,
      website,
    },
    errors,
  };
}
