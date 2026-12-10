import { Section } from "@/components/ui/Section";
import { currentActivities } from "@/content/site";

/** /profile の「現在の取り組み」。Speaking の直後、Skills の前に置く。文言は site.ts の currentActivities をそのまま表示する。 */
export function CurrentActivities() {
  return (
    <Section id="current-activities" title="現在の取り組み">
      <ul className="border-t border-line">
        {currentActivities.map((item) => (
          <li key={item.label} className="border-b border-line py-7">
            <p className="max-w-prose text-sm leading-relaxed text-muted">
              <span className="font-medium text-fg">{item.label}</span>：
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
