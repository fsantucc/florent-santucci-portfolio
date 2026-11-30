import Image from "next/image";
import type { Locale } from "@/lib/i18n";

/**
 * PyCraft — de vraies captures du jeu (public/projects/pycraft/), prises dans
 * PyCraft lui-même avec Playwright, sur les démonstrations des niveaux.
 */
const DIR = "/projects/pycraft";

function Shot({ src, width, height, alt, bar, sizes, cover }: { src: string; width: number; height: number; alt: string; bar: string; sizes: string; cover?: boolean }) {
  return (
    <figure className="pc-shot">
      <div className="pc-shot__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{bar}</span>
      </div>
      <Image src={src} width={width} height={height} alt={cover ? "" : alt} sizes={sizes} />
    </figure>
  );
}

/** L'écran du jeu : l'éditeur, le monde qui rejoue le programme, la leçon. */
export function PycraftInterface({ locale, cover = false }: { locale: Locale; cover?: boolean }) {
  const fr = locale === "fr";
  return (
    <Shot
      src={cover ? `${DIR}/interface-cover.webp` : `${DIR}/interface.webp`}
      width={cover ? 1200 : 2400}
      height={cover ? 675 : 1350}
      cover={cover}
      sizes={cover ? "(max-width: 860px) 90vw, 50vw" : "(max-width: 860px) 100vw, 1100px"}
      bar={fr ? "PyCraft — 4.1 Le moule et la créature" : "PyCraft — 4.1 The mould and the creature"}
      alt={
        fr
          ? "Capture de PyCraft. À gauche, l'éditeur : une classe Zombie, deux objets zombie_1 et zombie_2 et leurs attributs. Au centre, le monde en blocs : le plan holographique « class Zombie » et les deux zombies étiquetés. À droite, la leçon et ses sept étapes."
          : "PyCraft screenshot. Left, the editor: a Zombie class, two objects zombie_1 and zombie_2 and their attributes. Centre, the block world: the holographic “class Zombie” blueprint and the two labelled zombies. Right, the lesson and its seven steps."
      }
    />
  );
}

/** Trois scènes du monde : objets, héritage, structures de données. */
export function PycraftScenes({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const scenes = [
    {
      src: "monde-objets",
      code: "zombie_1 = Zombie()",
      text: fr ? "Deux objets sortent du même plan, chacun avec son étiquette." : "Two objects come out of the same blueprint, each with its label.",
      alt: fr ? "Le plan holographique class Zombie et deux zombies étiquetés zombie_1 et zombie_2." : "The holographic class Zombie blueprint and two zombies labelled zombie_1 and zombie_2.",
    },
    {
      src: "monde-heritage",
      code: "class Wolf(Animal)",
      text: fr ? "Un fil doré « hérite de » relie le plan Wolf au plan Animal." : "A golden “inherits from” thread links the Wolf blueprint to Animal.",
      alt: fr ? "Les plans class Animal et class Wolf reliés par un fil doré, et l'objet rex : Wolf près de la forge." : "The class Animal and class Wolf blueprints linked by a golden thread, and the rex : Wolf object by the forge.",
    },
    {
      src: "monde-donnees",
      code: "set · list",
      text: fr ? "Les sets deviennent des sacs sans ordre, la liste une étagère indexée." : "Sets become unordered bags, the list an indexed shelf.",
      alt: fr ? "Deux sets alex et noor posés comme des sacs, et la liste doublons rangée sur une étagère avec les index 0 à 3." : "Two sets, alex and noor, laid out as bags, and the doublons list on a shelf with indexes 0 to 3.",
    },
  ];
  return (
    <div className="pc-scenes">
      {scenes.map((s) => (
        <figure key={s.src} className="pc-scene-card">
          <Image src={`${DIR}/${s.src}.webp`} width={1500} height={1000} alt={s.alt} sizes="(max-width: 860px) 100vw, 400px" />
          <figcaption>
            <code>{s.code}</code>
            <span>{s.text}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** La carte du monde : les actes, leurs régions et leurs niveaux. */
export function PycraftMap({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <Shot
      src={`${DIR}/carte-du-monde.webp`}
      width={1800}
      height={1260}
      sizes="(max-width: 860px) 100vw, 900px"
      bar={fr ? "PyCraft — Carte du monde" : "PyCraft — World map"}
      alt={
        fr
          ? "La carte du monde de PyCraft : l'Acte I (La Prairie des Premiers Pas, Les Mines de l'Écho) terminé, l'Acte II en cours avec ses régions, niveaux, boss et récompenses."
          : "PyCraft's world map: Act I (La Prairie des Premiers Pas, Les Mines de l'Écho) completed, Act II in progress with its regions, levels, bosses and rewards."
      }
    />
  );
}
