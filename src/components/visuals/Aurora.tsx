import { BrowserFrame, PhoneFrame } from "./Frame";

/** Lignes d'horizon qui se courbent — motif d'identité d'Aurora (concept). */
function Horizon({ lines = 14, className = "" }: { lines?: number; className?: string }) {
  return (
    <svg className={`au-horizon ${className}`} viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => {
        const y = 40 + i * 12;
        const lift = 70 - i * 4.2;
        const opacity = 0.18 + (i / lines) * 0.7;
        return (
          <path
            key={i}
            d={`M0 ${y + 60} C 160 ${y + 60 - lift * 0.2}, 260 ${y - lift}, 600 ${y - lift * 0.6}`}
            fill="none"
            stroke={i === lines - 4 ? "#b9e4c9" : "#efe9df"}
            strokeOpacity={i === lines - 4 ? 1 : opacity}
            strokeWidth={i === lines - 4 ? 1.6 : 0.8}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

export function AuroraIdentity() {
  return (
    <div className="au-id">
      <div className="au-id__main">
        <Horizon />
        <p className="au-id__logo">Aurora</p>
        <p className="au-id__sub">Studio de création — Genève</p>
      </div>
      <div className="au-id__side">
        <div className="au-id__swatches">
          {[
            ["#15120F", "Nuit"],
            ["#EFE9DF", "Craie"],
            ["#A59D91", "Pierre"],
            ["#B9E4C9", "Aube"],
          ].map(([c, n]) => (
            <span key={c} style={{ "--c": c } as React.CSSProperties}>
              <i />
              {n}
              <small>{c}</small>
            </span>
          ))}
        </div>
        <div className="au-id__type">
          <p className="au-id__specimen">Aa</p>
          <p className="au-id__specimen-meta">
            Serif de titrage
            <br />
            Grotesque pour l&apos;information
          </p>
        </div>
      </div>
    </div>
  );
}

const auroraProjects = [
  ["Maison Vale", "Identité", "2026"],
  ["Festival Lumen", "Site web", "2025"],
  ["Atelier Nord", "Campagne", "2025"],
  ["Revue Seuil", "Édition", "2024"],
];

export function AuroraHome() {
  return (
    <BrowserFrame url="aurora.studio — concept" tone="dark">
      <div className="au-site">
        <div className="au-site__nav">
          <span className="au-site__logo">Aurora</span>
          <span>Work</span>
          <span>Studio</span>
          <span>Contact</span>
        </div>
        <p className="au-site__manifesto">
          We shape the moment <em>things appear</em> — identities, sites and stories for cultural houses.
        </p>
        <div className="au-site__index">
          {auroraProjects.map(([name, kind, year], i) => (
            <div key={name} className={`au-site__row${i === 1 ? " is-active" : ""}`}>
              <span className="au-site__n">0{i + 1}</span>
              <span className="au-site__name">{name}</span>
              <span className="au-site__kind">{kind}</span>
              <span className="au-site__year">{year}</span>
            </div>
          ))}
          <div className="au-site__reveal" aria-hidden="true">
            <Horizon lines={9} className="au-site__reveal-art" />
            <span>Festival Lumen</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function AuroraMobile() {
  return (
    <div className="au-mobile">
      <PhoneFrame>
        <div className="au-m">
          <div className="au-m__nav">
            <span>Aurora</span>
            <span>Menu</span>
          </div>
          <p className="au-m__title">
            We shape the moment <em>things appear.</em>
          </p>
          {auroraProjects.slice(0, 3).map(([name, kind], i) => (
            <div key={name} className="au-m__card">
              <div className="au-m__img">{i === 0 && <Horizon lines={7} />}</div>
              <span>{name}</span>
              <small>{kind}</small>
            </div>
          ))}
        </div>
      </PhoneFrame>
      <PhoneFrame>
        <div className="au-m">
          <div className="au-m__nav">
            <span>Aurora</span>
            <span>Fermer</span>
          </div>
          <div className="au-m__menu">
            <span>Work</span>
            <span>Studio</span>
            <span>Contact</span>
          </div>
          <p className="au-m__foot">hello@aurora.studio (fictif)</p>
        </div>
      </PhoneFrame>
    </div>
  );
}
