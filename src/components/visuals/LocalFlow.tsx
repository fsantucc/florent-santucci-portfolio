/** Illustration générique d'une page de résultats (pas l'interface d'un moteur réel). */
export function LocalFlowSerp() {
  return (
    <div className="lf-serp">
      <div className="lf-serp__search">
        <span className="lf-serp__icon" aria-hidden="true" />
        réparation vélo vevey
      </div>
      <div className="lf-serp__body">
        <div className="lf-serp__pack">
          <div className="lf-serp__map" aria-hidden="true">
            <svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice">
              <rect width="300" height="140" fill="#e6ebe2" />
              <path d="M0 95 C 80 80, 160 110, 300 70 L300 140 L0 140 Z" fill="#cfe0ea" />
              <path d="M20 0 L60 140 M140 0 L120 140 M0 40 L300 55 M210 0 L250 140" stroke="#fff" strokeWidth="5" />
              <circle cx="128" cy="62" r="9" fill="#1c7a4c" />
              <circle cx="205" cy="38" r="6" fill="#545c55" />
              <circle cx="60" cy="48" r="6" fill="#545c55" />
            </svg>
          </div>
          {[
            ["Atelier Rouage", "Réparation de vélos · Vevey", "Ouvert · Ferme à 18:30", true],
            ["Cycles du Léman", "Magasin de vélos · Vevey", "Ouvert · Ferme à 19:00", false],
            ["Vélo Riviera", "Atelier · La Tour-de-Peilz", "Fermé · Ouvre mardi", false],
          ].map(([name, kind, hours, me]) => (
            <div key={name as string} className={`lf-serp__place${me ? " is-target" : ""}`}>
              <b>{name}</b>
              <span>{kind}</span>
              <span className="lf-serp__hours">{hours}</span>
              {me && <span className="lf-serp__actions">Appeler · Itinéraire · Site web</span>}
            </div>
          ))}
        </div>
        <div className="lf-serp__organic">
          <span className="lf-serp__url">atelier-rouage.ch › services › reparation</span>
          <b className="lf-serp__title">Réparation de vélos à Vevey — Atelier Rouage</b>
          <span className="lf-serp__desc">
            Crevaison, freins, dérailleur : réparation de tous vélos à Vevey, souvent le jour même. Devis gratuit, prix affichés.
          </span>
        </div>
        <div className="lf-serp__organic is-dim" aria-hidden="true">
          <span className="lf-serp__url">annuaire-exemple.ch › vevey › velos</span>
          <b className="lf-serp__title">Magasins de vélos à Vevey — Annuaire</b>
          <span className="lf-serp__desc">Liste des commerces…</span>
        </div>
      </div>
      <span className="lf-serp__label">Illustration — entreprise et résultats fictifs</span>
    </div>
  );
}

export function LocalFlowStructure() {
  const services = ["Réparation", "Révision", "Vélo électrique"];
  const posts = ["Changer sa chaîne", "Crevaison : que faire ?", "Révision de printemps"];
  return (
    <div className="lf-tree">
      <div className="lf-tree__root">Accueil</div>
      <div className="lf-tree__level">
        <div className="lf-tree__col">
          <div className="lf-tree__node lf-tree__node--hub">Services</div>
          {services.map((s) => (
            <div key={s} className="lf-tree__node lf-tree__node--leaf">
              {s}
            </div>
          ))}
        </div>
        <div className="lf-tree__col">
          <div className="lf-tree__node lf-tree__node--hub">Tarifs</div>
        </div>
        <div className="lf-tree__col">
          <div className="lf-tree__node lf-tree__node--hub">Blog</div>
          {posts.map((p) => (
            <div key={p} className="lf-tree__node lf-tree__node--post">
              {p}
              <span aria-hidden="true">→ Service</span>
            </div>
          ))}
        </div>
        <div className="lf-tree__col">
          <div className="lf-tree__node lf-tree__node--hub">Contact</div>
          <div className="lf-tree__node lf-tree__node--leaf">Carte · horaires</div>
        </div>
      </div>
    </div>
  );
}
