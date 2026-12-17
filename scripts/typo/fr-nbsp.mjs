/**
 * Typographie française : remplace l'espace ordinaire par une espace insécable (U+00A0)
 *   - avant : ; ? ! et », après « (le signe ne part jamais seul à la ligne) ;
 *   - entre « CHF » et le montant, entre un nombre et « % ».
 * Seuls les textes français des fichiers de contenu sont touchés ; le code (blocs de code
 * des études de cas, commentaires) et les textes anglais restent tels quels.
 * Sans danger si on le relance : à lancer après avoir modifié des textes.
 *
 *   npm run typo:fr
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CONTENT = join(ROOT, "src", "content");
const NB = "\u00a0";

function fix(text) {
  return text
    .replace(/[ \u202f]+([:;?!»])/g, `${NB}$1`)
    .replace(/«[ \u202f]+/g, `«${NB}`)
    .replace(/\bCHF (?=\d)/g, `CHF${NB}`)
    .replace(/(\d) %/g, `$1${NB}%`);
}

/**
 * Parcourt un fichier TypeScript de contenu et applique `fix` aux chaînes que
 * `isFrench(position, quote)` désigne. Commentaires et `${…}` sont recopiés tels quels.
 */
function transform(src, isFrench) {
  let out = "";
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    const d = src[i + 1];
    if (c === "/" && d === "/") {
      const end = src.indexOf("\n", i) === -1 ? n : src.indexOf("\n", i);
      out += src.slice(i, end);
      i = end;
    } else if (c === "/" && d === "*") {
      const end = src.indexOf("*/", i + 2) === -1 ? n : src.indexOf("*/", i + 2) + 2;
      out += src.slice(i, end);
      i = end;
    } else if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      const body = src.slice(i + 1, j);
      out += c + (isFrench(i, c) ? fix(body) : body) + c;
      i = j + 1;
    } else if (c === "`") {
      const french = isFrench(i, c);
      let j = i + 1;
      let text = "";
      out += "`";
      while (j < n && src[j] !== "`") {
        if (src[j] === "\\") {
          text += src.slice(j, j + 2);
          j += 2;
        } else if (src[j] === "$" && src[j + 1] === "{") {
          let depth = 1;
          let k = j + 2;
          while (k < n && depth > 0) {
            if (src[k] === "{") depth++;
            else if (src[k] === "}") depth--;
            k++;
          }
          out += (french ? fix(text) : text) + src.slice(j, k);
          text = "";
          j = k;
        } else {
          text += src[j];
          j++;
        }
      }
      out += (french ? fix(text) : text) + "`";
      i = j + 1;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

const before = (src, i) => src.slice(Math.max(0, i - 40), i);

/** Fichiers entièrement en français : toutes les chaînes "…" (les blocs de code sont en `…`). */
const allFrench = (src) => transform(src, (_i, quote) => quote !== "`");

/** Fichiers bilingues : la valeur de `fr: "…"` et le premier argument de `s("fr", "en")`. */
const bilingual = (src) =>
  transform(src, (i, quote) => {
    if (quote === "`") return false;
    const head = before(src, i);
    if (/\bfr:\s*$/.test(head)) return true;
    if (/\bs\(\s*$/.test(head)) {
      // s("fr", "en") seulement : avec un seul argument, le texte sert aux deux langues
      let j = i + 1;
      while (j < src.length && src[j] !== src[i]) j += src[j] === "\\" ? 2 : 1;
      return /^\s*,\s*["']/.test(src.slice(j + 1, j + 8));
    }
    return false;
  });

/** Pages légales : tout ce qui est dans un bloc `fr: { … }`, y compris les `…${site.email}`. */
const legalFrench = (src) => {
  const ranges = [];
  for (const match of src.matchAll(/\bfr:\s*\{/g)) {
    let depth = 0;
    let k = match.index + match[0].length - 1;
    do {
      if (src[k] === "{") depth++;
      else if (src[k] === "}") depth--;
      k++;
    } while (k < src.length && depth > 0);
    ranges.push([match.index, k]);
  }
  return transform(src, (i) => ranges.some(([a, b]) => i > a && i < b));
};

const projectDirs = readdirSync(join(CONTENT, "projects"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(CONTENT, "projects", entry.name, "fr.ts"));

const experienceFiles = readdirSync(join(CONTENT, "experiences"))
  .filter((name) => name.endsWith(".fr.ts"))
  .map((name) => join(CONTENT, "experiences", name));

const jobs = [
  [join(CONTENT, "dictionaries", "fr.ts"), allFrench],
  ...projectDirs.map((file) => [file, allFrench]),
  ...experienceFiles.map((file) => [file, allFrench]),
  [join(CONTENT, "legal.ts"), legalFrench],
  [join(CONTENT, "profile.ts"), bilingual],
  [join(CONTENT, "experiments.ts"), bilingual],
  [join(CONTENT, "skills.ts"), bilingual],
];

let changed = 0;
for (const [file, run] of jobs) {
  const src = readFileSync(file, "utf8");
  const next = run(src);
  if (next !== src) {
    writeFileSync(file, next);
    const count = [...next].filter((ch) => ch === NB).length - [...src].filter((ch) => ch === NB).length;
    console.log(`${relative(ROOT, file)} : ${count} espace(s) insécable(s) ajoutée(s)`);
    changed++;
  }
}
console.log(changed ? "Terminé." : "Rien à corriger.");
