import type { Locale } from "@/lib/i18n";

export function NexusSystem({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const colors = [
    ["--nx-ink", "#0E1116"],
    ["--nx-muted", "#545B69"],
    ["--nx-line", "#D2D6DE"],
    ["--nx-surface", "#FFFFFF"],
    ["--nx-accent", "#3B55F6"],
    ["--nx-risk", "#C2410C"],
    ["--nx-ok", "#15803D"],
  ];
  return (
    <div className="nxs">
      <div className="nxs__col">
        <span className="nxs__title">{fr ? "Couleurs" : "Colours"}</span>
        <div className="nxs__colors">
          {colors.map(([name, hex]) => (
            <span key={name} className="nxs__color">
              <i style={{ background: hex }} />
              <code>{name}</code>
              <small>{hex}</small>
            </span>
          ))}
        </div>
      </div>
      <div className="nxs__col">
        <span className="nxs__title">{fr ? "Statuts" : "Statuses"}</span>
        <div className="nxs__row">
          <span className="nx__status nx__status--ok">
            <i aria-hidden="true">✓</i>
            {fr ? "En bonne voie" : "On track"}
          </span>
          <span className="nx__status nx__status--late">
            <i aria-hidden="true">!</i>
            {fr ? "En retard" : "Late"}
          </span>
          <span className="nx__status nx__status--risk">
            <i aria-hidden="true">!</i>
            {fr ? "À risque" : "At risk"}
          </span>
        </div>
        <span className="nxs__title">{fr ? "Actions" : "Actions"}</span>
        <div className="nxs__row">
          <span className="nxs__btn nxs__btn--primary">{fr ? "Réassigner" : "Reassign"}</span>
          <span className="nxs__btn">{fr ? "Annuler" : "Cancel"}</span>
          <span className="nxs__btn nxs__btn--focus">{fr ? "Focus clavier" : "Keyboard focus"}</span>
        </div>
        <span className="nxs__title">{fr ? "Champ" : "Field"}</span>
        <div className="nxs__field">
          <span>{fr ? "Rechercher un projet" : "Search a project"}</span>
          <kbd>⌘K</kbd>
        </div>
      </div>
      <div className="nxs__col">
        <span className="nxs__title">{fr ? "Espacements (base 4)" : "Spacing (base 4)"}</span>
        <div className="nxs__spacing">
          {[4, 8, 12, 16, 24, 32, 48].map((s) => (
            <span key={s}>
              <i style={{ width: `${s / 16}em` }} />
              {s}
            </span>
          ))}
        </div>
        <span className="nxs__title">{fr ? "Typographie" : "Type"}</span>
        <p className="nxs__type">
          <b>24 / Semibold</b>
          <span>14 / Regular — {fr ? "texte d'interface" : "interface text"}</span>
          <small>12 / Medium — {fr ? "libellés" : "labels"}</small>
        </p>
      </div>
    </div>
  );
}
