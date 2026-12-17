import type { ProjectMeta } from "@/content/types";

export const meta: ProjectMeta = {
  slug: "pyra",
  index: "06",
  year: "2026",
  status: "concept",
  categories: ["programming", "dev"],
  variant: "pyra",
  cover: "pyra-terminal",
  // Le code complet, dans le dépôt public du portfolio
  externalUrl: "https://github.com/fsantucc/florent-santucci-portfolio/tree/main/tools/pyra",
  theme: {
    bg: "#0f1210",
    ink: "#e4ebe4",
    muted: "#8f9a91",
    accent: "#f2c14e",
    line: "#28302a",
    surface: "#161b17",
  },
};

/** Extraits copiés depuis tools/pyra/pyra.py — le code complet est dans le dépôt. */
export const pyraCode = {
  model: `@dataclass(frozen=True)
class Booking:
    name: str
    email: str
    phone: str
    date: str  # ISO 8601 (AAAA-MM-JJ)
    service: str
    source: str`,
  adapters: `SOURCES = {
    "site":    {"delimiter": ",", "date_formats": ["%Y-%m-%d"], ...},
    "agenda":  {"delimiter": ";", "date_formats": ["%d.%m.%Y"], ...},
    "tableur": {"delimiter": ",", "date_formats": ["%d/%m/%Y", "%d/%m/%y"], ...},
}`,
  phone: `def normalize_phone(raw: str) -> str:
    """Ramène un numéro suisse au format +41 XX XXX XX XX."""
    digits = re.sub(r"\\D", "", raw)
    if digits.startswith("0041"):
        digits = digits[4:]
    elif digits.startswith("41") and len(digits) == 11:
        digits = digits[2:]
    elif digits.startswith("0"):
        digits = digits[1:]
    if len(digits) != 9:
        raise ValueError(f"téléphone invalide « {raw} »")
    return f"+41 {digits[0:2]} {digits[2:5]} {digits[5:7]} {digits[7:9]}"`,
  dedupe: `for line, row in enumerate(csv.DictReader(handle, delimiter=spec["delimiter"]), start=2):
    report.read += 1
    try:
        booking = parse_row(row, source)
    except (ValueError, KeyError) as error:
        report.rejected.append({"source": source, "line": line, "reason": str(error)})
        continue
    key = (booking.email, booking.date)  # même personne, même jour = doublon
    if key in seen:
        report.duplicates += 1
        continue
    seen.add(key)
    bookings.append(booking)`,
};

/** Sortie réelle de `python3 pyra.py samples --out output` (données d'exemple fictives). */
export const pyraOutput = `$ python3 pyra.py samples --out output
pyra · 3 sources · 12 lignes lues
  ✓ 7 réservations conservées
  ⧉ 2 doublons fusionnés
  ✕ 3 lignes rejetées
      site:4  e-mail invalide « ines.ferraz@exemple »
      agenda:4  téléphone invalide « 079 88 41 »
      tableur:4  date illisible « 31/02/2026 »
→ output/reservations.csv`;
