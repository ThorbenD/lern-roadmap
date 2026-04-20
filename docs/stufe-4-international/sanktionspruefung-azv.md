---
title: "Sanktionsprüfung im Außenwirtschaftlichen Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "OFAC SDN List (Office of Foreign Assets Control)"
  - "BaFin: Sanktionsrechtliche Anforderungen"
  - "EU 2024/886 — Instant Payments Regulation Art. 5c"
verwandte_themen:
  - "awv-meldepflichten.md"
  - "../stufe-5-compliance/sanktionslisten-screening.md"
  - "../stufe-3-europa/sepa-verordnung.md"
---

# Sanktionsprüfung im Außenwirtschaftlichen Zahlungsverkehr

## Lernziel

> - SDN-Liste und 50%-Regel erklären.
> - Extraterritoriale Wirkung US-amerikanischer OFAC-Sanktionen für europäische Banken verstehen.
> - Transaktionsbasiertes vs. listenbasiertes Screening (EU 2024/886 Art. 5c) unterscheiden.

## Einordnung

Sanktionsprüfung ist eine der kritischsten Compliance-Anforderungen im internationalen Zahlungsverkehr. Verstöße können Milliardenstrafen auslösen (BNP Paribas 2014: 8,9 Mrd. USD).

## Inhalt

### Sanktionsregime

Deutsche Banken müssen mehrere Regime einhalten:

- **UN-Sanktionen:** Bindend für alle UN-Mitglieder (Al-Qaida, Iran, Nordkorea)
- **EU-Sanktionen:** EU Consolidated Financial Sanctions List (CFSL) — direkt anwendbar
- **US OFAC:** SDN-Liste — extraterritoriale Wirkung (s.u.)

### SDN-Liste und 50%-Regel

**SDN (Specially Designated Nationals):** ~15.000–20.000 Einträge (Personen, Unternehmen, Schiffe, Flugzeuge), ständig aktualisiert durch OFAC.

**50%-Regel:** Unternehmen, die zu ≥50% von einem SDN gehalten werden, gelten selbst als SDN — auch ohne Listeneintrag. Eigentumsketten müssen geprüft werden.

### Extraterritoriale Wirkung US-Sanktionen

US-Sanktionen treffen auch europäische Banken, wenn:
1. **USD-Transaktionen:** Laufen durch US-Bankensystem (Fedwire/CHIPS) → US-Gerichtsbarkeit greift
2. **US-Korrespondenzbank:** Amerikanische Korrespondenzbank kann Beziehung kündigen
3. **Secondary Sanctions:** OFAC kann non-US-Personen für Geschäfte mit sanktionierten Parteien sanktionieren

**BNP Paribas (2014):** 8,9 Mrd. USD Strafe für USD-Transaktionen zugunsten Sudan, Kuba, Iran — obwohl EU-Recht diese Transaktionen teilweise erlaubte. Schlüssel: USD-Settlement über US-Korrespondenzbanken.

### Transaktionsbasiert vs. Listenbasiert (EU 2024/886 Art. 5c)

| Aspekt | Transaktionsbasiert (klassisch) | Listenbasiert (EU 2024/886) |
|---|---|---|
| Zeitpunkt | Pro Transaktion in Echtzeit | Täglich für Gesamtkundenstamm |
| Instant-kompatibel | Kaum (10-Sekunden-Limit) | Ja |
| Neukunden | — | Prüfung bei Kontoeröffnung |
| Geltungsbereich | Alle Zahlungen | SEPA/EU-Instant-Zahlungen |

**Hinweis:** Art. 5c gilt nur für SEPA-Zahlungen. Für USD-Zahlungen und OFAC-Compliance bleibt transaktionsbasiertes Screening erforderlich.

### Screening-Ergebnisse

- **No Match:** Zahlung freigeben
- **Potential Match (Alert):** Stopp + manuelle Prüfung (95–99% sind False Positives)
- **False Positive:** Nach Prüfung kein Sanktionsfall → Zahlung freigeben + dokumentieren
- **True Positive:** Blockieren → Einfrieren → Behördenmeldung (BaFin / OFAC binnen 10 Tagen)

## Ablauf / Prozess

```mermaid
graph TD
    A[Zahlungsauftrag eingeht] --> B[Sanktions-Screening]
    B --> C{Match-Ergebnis?}

    C -- No Match --> D[Zahlung freigeben]
    C -- Potential Match --> E[Alert — Manuelle Prüfung]
    C -- True Positive --> F[Zahlung blockieren]

    E --> G{Manuelle Entscheidung}
    G -- False Positive --> D
    G -- True Positive --> F

    F --> H[Gelder einfrieren]
    F --> I[Behördenmeldung:<br/>BaFin / OFAC]
    F --> J[Dokumentation]
```

## Häufige Missverständnisse

**„EU-Sanktionen und US-OFAC-Sanktionen sind dasselbe."** Sie überlappen, sind aber nicht identisch. Europäische Banken müssen beide Regime einhalten — bei Konflikten (Blocking Statute) entsteht ein rechtliches Dilemma.

**„Das listenbasierte Screening nach EU 2024/886 reicht für alle Zahlungen."** Art. 5c gilt nur für SEPA-Instant. Für USD-Zahlungen und OFAC bleibt transaktionsbasiertes Echtzeit-Screening erforderlich.

## Querverweise

- Voraussetzung: [AWV-Meldepflichten](awv-meldepflichten.md)
- Vertiefung: [Sanktionslisten-Screening](../stufe-5-compliance/sanktionslisten-screening.md)
- Verwandte Themen: [SEPA-Verordnung](../stufe-3-europa/sepa-verordnung.md), [AML-Grundlagen](../stufe-5-compliance/aml-grundlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [OFAC: Sanctions Programs and Information](https://ofac.treasury.gov/) | US-Behörde | ⭐⭐⭐⭐⭐ |
| [EU: Consolidated Financial Sanctions List](https://data.europa.eu/data/datasets/consolidated-list-of-persons-groups-and-entities-subject-to-eu-financial-sanctions) | EU-Behörde | ⭐⭐⭐⭐⭐ |
| [BaFin: Finanzsanktionen](https://www.bafin.de/DE/Aufsicht/Geldwaeschebekaempfung/Finanzsanktionen/finanzsanktionen_node.html) | BaFin-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist die SDN-Liste, und was bedeutet die 50%-Regel?
2. Erklären Sie die extraterritoriale Wirkung von US OFAC-Sanktionen für eine europäische Bank.
3. Warum hat EU 2024/886 das transaktionsbasierte durch ein listenbasiertes Screening ersetzt — und warum gilt es nicht für USD-Zahlungen?
