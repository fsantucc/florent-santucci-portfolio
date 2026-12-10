/** Deux tours de chiffres : chaque colonne fait au moins un tour complet avant de se poser. */
const STRIP = "01234567890123456789".split("");

/**
 * Nombre qui « roule » jusqu'à sa valeur, comme un compteur mécanique, quand
 * son bloc [data-reveal] apparaît à l'écran (animation 100 % CSS : cv.css, « Compteur »).
 * Sans mouvement (préférence système, impression) : la valeur s'affiche directement.
 * Les lecteurs d'écran lisent seulement la valeur.
 */
export function Odometer({ value }: { value: string }) {
  return (
    <span className="odo">
      <span className="sr-only">{value}</span>
      <span className="odo__digits" aria-hidden="true">
        {Array.from(value).map((char, k) =>
          /\d/.test(char) ? (
            <span key={k} className="odo__col" style={{ "--d": Number(char), "--k": k } as React.CSSProperties}>
              <span className="odo__ghost">{char}</span>
              <span className="odo__strip">
                {STRIP.map((digit, j) => (
                  <span key={j}>{digit}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={k}>{char}</span>
          ),
        )}
      </span>
    </span>
  );
}
