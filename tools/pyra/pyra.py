#!/usr/bin/env python3
"""
Pyra — consolidation d'exports CSV hétérogènes (concept personnel).

Problème : une petite structure reçoit ses demandes de rendez-vous depuis
plusieurs sources (formulaire du site, outil de réservation, tableur tenu à la
main). Chaque export a son séparateur, son format de date et ses doublons.

Pyra lit chaque source avec un « adaptateur », normalise les champs, valide,
déduplique, puis écrit un fichier propre et un rapport d'anomalies.

Bibliothèque standard uniquement — aucune dépendance.
Usage :  python3 pyra.py samples/ --out output/
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from dataclasses import asdict, dataclass, field
from datetime import datetime
from pathlib import Path

# ── Modèle ──────────────────────────────────────────────────────────────

@dataclass(frozen=True)
class Booking:
    name: str
    email: str
    phone: str
    date: str  # ISO 8601 (AAAA-MM-JJ)
    service: str
    source: str


@dataclass
class Report:
    read: int = 0
    kept: int = 0
    duplicates: int = 0
    rejected: list[dict] = field(default_factory=list)


# ── Adaptateurs : un par format de source ───────────────────────────────

SOURCES = {
    "site": {"delimiter": ",", "date_formats": ["%Y-%m-%d"],
             "columns": {"name": "nom", "email": "email", "phone": "telephone",
                         "date": "date", "service": "prestation"}},
    "agenda": {"delimiter": ";", "date_formats": ["%d.%m.%Y"],
               "columns": {"name": "Client", "email": "Mail", "phone": "Tel",
                           "date": "Jour", "service": "Type"}},
    "tableur": {"delimiter": ",", "date_formats": ["%d/%m/%Y", "%d/%m/%y"],
                "columns": {"name": "Nom complet", "email": "E-mail", "phone": "Numéro",
                            "date": "Date RDV", "service": "Service"}},
}

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[a-z]{2,}$", re.IGNORECASE)


# ── Normalisation ────────────────────────────────────────────────────────

def normalize_phone(raw: str) -> str:
    """Ramène un numéro suisse au format +41 XX XXX XX XX."""
    digits = re.sub(r"\D", "", raw)
    if digits.startswith("0041"):
        digits = digits[4:]
    elif digits.startswith("41") and len(digits) == 11:
        digits = digits[2:]
    elif digits.startswith("0"):
        digits = digits[1:]
    if len(digits) != 9:
        raise ValueError(f"téléphone invalide « {raw} »")
    return f"+41 {digits[0:2]} {digits[2:5]} {digits[5:7]} {digits[7:9]}"


def normalize_date(raw: str, formats: list[str]) -> str:
    for fmt in formats:
        try:
            return datetime.strptime(raw.strip(), fmt).date().isoformat()
        except ValueError:
            continue
    raise ValueError(f"date illisible « {raw} »")


def normalize_name(raw: str) -> str:
    return " ".join(part.capitalize() for part in raw.strip().split())


def parse_row(row: dict, source: str) -> Booking:
    spec = SOURCES[source]
    col = spec["columns"]
    email = row[col["email"]].strip().lower()
    if not EMAIL_RE.match(email):
        raise ValueError(f"e-mail invalide « {email} »")
    return Booking(
        name=normalize_name(row[col["name"]]),
        email=email,
        phone=normalize_phone(row[col["phone"]]),
        date=normalize_date(row[col["date"]], spec["date_formats"]),
        service=row[col["service"]].strip().lower(),
        source=source,
    )


# ── Pipeline ─────────────────────────────────────────────────────────────

def consolidate(folder: Path) -> tuple[list[Booking], Report]:
    report = Report()
    seen: set[tuple[str, str]] = set()
    bookings: list[Booking] = []

    for source, spec in SOURCES.items():
        path = folder / f"{source}.csv"
        with path.open(encoding="utf-8", newline="") as handle:
            for line, row in enumerate(csv.DictReader(handle, delimiter=spec["delimiter"]), start=2):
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
                bookings.append(booking)

    bookings.sort(key=lambda b: (b.date, b.name))
    report.kept = len(bookings)
    return bookings, report


def write_outputs(bookings: list[Booking], report: Report, out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    with (out / "reservations.csv").open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(Booking.__dataclass_fields__))
        writer.writeheader()
        writer.writerows(asdict(b) for b in bookings)
    (out / "rapport.json").write_text(json.dumps(asdict(report), ensure_ascii=False, indent=2), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Consolide des exports CSV hétérogènes.")
    parser.add_argument("folder", type=Path)
    parser.add_argument("--out", type=Path, default=Path("output"))
    args = parser.parse_args()

    bookings, report = consolidate(args.folder)
    write_outputs(bookings, report, args.out)

    print(f"pyra · {len(SOURCES)} sources · {report.read} lignes lues")
    print(f"  ✓ {report.kept} réservations conservées")
    print(f"  ⧉ {report.duplicates} doublons fusionnés")
    print(f"  ✕ {len(report.rejected)} lignes rejetées")
    for item in report.rejected:
        print(f"      {item['source']}:{item['line']}  {item['reason']}")
    print(f"→ {args.out / 'reservations.csv'}")


if __name__ == "__main__":
    main()
