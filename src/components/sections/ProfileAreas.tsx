import { Section } from "@/components/ui/Section";
import { profileAreas } from "@/content/site";

/** /profile の「5つの領域」。事業者情報の直後に置き、経歴・実績の全体像を示す。 */
export function ProfileAreas() {
  return (
    <Section id="profile-areas" title="5つの領域" compactTop={false}>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profileAreas.map((area) => (
          <li key={area.title} className="rounded-card border border-line border-t-4 border-t-accent bg-surface p-5">
            <h3 className="text-base font-bold text-fg">{area.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted [word-break:auto-phrase]">{area.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
