import type { ProjectStatus } from "@/content/types";

/** Badge d'authenticité — toujours visible sur les projets. */
export function StatusTag({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className={`status-tag status-tag--${status}`}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}
