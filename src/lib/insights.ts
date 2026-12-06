import { caseStudies } from "@/content/caseStudies";
import type { Insight, InsightRelated } from "@/content/insights";
import { getVisibleInsights } from "@/content/insights";
import { services } from "@/content/services";
import { publicTools, works } from "@/content/works";

export type ResolvedRelatedLink = {
  /** 「制作物」「相談内容」などの区分 */
  kindLabel: string;
  label: string;
  href: string;
  /** 公開状態の補足（既存 content の表記をそのまま使う） */
  status?: string;
  external: boolean;
};

/**
 * 関連リンクを既存 content から解決する。
 * 参照先が見つからないものは表示しない（存在しないURLを作らない）。
 */
export function resolveRelatedLinks(related: InsightRelated[]): ResolvedRelatedLink[] {
  const links: ResolvedRelatedLink[] = [];
  for (const item of related) {
    switch (item.type) {
      case "work": {
        const work = works.find((w) => w.slug === item.slug);
        if (work) {
          links.push({
            kindLabel: "制作物",
            label: work.title,
            href: `/works#work-${work.slug}`,
            status: work.statusLabelJa ?? work.statusLabel,
            external: false,
          });
        }
        break;
      }
      case "tool": {
        const tool = publicTools.find((t) => t.slug === item.slug);
        if (tool) {
          links.push({
            kindLabel: "公開ツール",
            label: tool.title,
            href: tool.href,
            status: [tool.statusLabel, tool.statusNote].filter(Boolean).join("・"),
            external: true,
          });
        }
        break;
      }
      case "case": {
        const study = caseStudies.find((c) => c.id === item.id);
        if (study) {
          links.push({
            kindLabel: "取り組み事例",
            label: study.title,
            href: `/works#${study.id}`,
            status: study.statusLabel,
            external: false,
          });
        }
        break;
      }
      case "service": {
        const service = services.find((s) => s.no === item.no);
        if (service) {
          links.push({
            kindLabel: "相談内容",
            label: `${service.title}${item.labelSuffix ?? ""}`,
            href: `/services#service-${service.no}`,
            external: false,
          });
        }
        break;
      }
      case "link":
        links.push({ kindLabel: item.kindLabel, label: item.label, href: item.href, external: false });
        break;
    }
  }
  return links;
}

/** 表示中の記事だけから関連記事を返す（下書きを本番で露出させない）。 */
export function getRelatedInsights(insight: Insight): Insight[] {
  const visible = getVisibleInsights();
  return insight.relatedArticles
    .map((id) => visible.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is Insight => candidate !== undefined);
}

/** YYYY-MM-DD を「2026年12月6日」の形にする。未設定は null。 */
export function formatInsightDate(value: string | null): string | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return `${Number(match[1])}年${Number(match[2])}月${Number(match[3])}日`;
}

/** JSON-LD を <script> に埋め込むときの最低限のエスケープ */
export function toJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
