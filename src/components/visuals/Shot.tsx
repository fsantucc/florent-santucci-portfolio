import Image from "next/image";

/**
 * Une vraie capture d'écran dans une fenêtre (barre à trois points + titre).
 * Sombre pour PyCraft, claire pour nextline.ch. En vignette (pv--cover), la barre disparaît.
 */
export function Shot({
  src,
  width,
  height,
  alt,
  bar,
  sizes,
  cover = false,
  tone = "dark",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  bar: string;
  sizes: string;
  /** Vignette décorative : texte alternatif vide (le titre du projet est déjà lu). */
  cover?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <figure className={`shot${tone === "light" ? " shot--light" : ""}`}>
      <div className="shot__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{bar}</span>
      </div>
      <Image src={src} width={width} height={height} alt={cover ? "" : alt} sizes={sizes} />
    </figure>
  );
}
