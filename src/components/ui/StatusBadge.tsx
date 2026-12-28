import type { WorkStatusKind } from "@/content/works";

const dotClass: Record<WorkStatusKind, string> = {
  live: "bg-accent",
  development: "bg-gold",
  speaking: "bg-accent-on-dark",
  personal: "bg-fg",
};

export function StatusBadge({
  kind,
  label,
}: {
  kind: WorkStatusKind;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
      <span
        aria-hidden
        className={`inline-block size-1.5 rounded-full ${dotClass[kind]}`}
      />
      {label}
    </span>
  );
}
