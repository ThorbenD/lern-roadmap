---
title: "Kartenzahlung und Girocard"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Deutsche Kreditwirtschaft: Girocard-Spezifikationen"
  - "EU-Verordnung 2015/751 (Interchange-Regulierung)"
  - "EMVCo: EMV Contactless Specifications"
verwandte_themen:
  - "../stufe-1-fundamentals/clearing-vs-settlement.md"
  - "sepa-instant-credit-transfer.md"
  - "../stufe-7-experten/kartenorganisationen-interchange.md"
---

# Kartenzahlung und Girocard

## Lernziel

> - Das Vier-Parteien-Modell im Kartenzahlungsverkehr erklären.
> - Interchange Fee und Merchant Service Charge (MSC) abgrenzen und EU-Regulierung einordnen.
> - Das Girocard-System und seine Besonderheiten kennen.

## Einordnung

Kartenzahlungen sind in Deutschland das am zweithäufigsten genutzte Zahlungsinstrument nach Bargeld. Die Girocard (früher: EC-Karte) ist das dominante Debit-Instrument im deutschen Inlandsverkehr.

## Inhalt

### Vier-Parteien-Modell

| Partei | Rolle |
|---|---|
| **Karteninhaber** | Initiiert Zahlung; Karte von Issuer ausgestellt |
| **Issuing Bank** | Autorisiert, trägt Kreditrisiko, erhält Interchange Fee |
| **Acquiring Bank** | Stellt Händler-Terminal bereit; zahlt Händler Betrag abzgl. MSC |
| **Kartennetzwerk** | Setzt Regeln, betreibt Routing-Infrastruktur, erhebt Scheme-Gebühren |

**Gebührenfluss:** Händler zahlt MSC an Acquirer. MSC = Interchange Fee + Scheme-Gebühren + Acquirer-Marge.

### Interchange-Regulierung (EU 2015/751)

| Kartentyp | EU-Cap |
|---|---|
| Debit (Verbraucher) | max. **0,2 %** |
| Kredit (Verbraucher) | max. **0,3 %** |

Commercial Cards sind ausgenommen. Girocard hat eigene Regelungen der Deutschen Kreditwirtschaft — fällt nicht unter EU-Verordnung.

### Girocard

- **PIN-basiert**, Online-Autorisierung nahezu immer Pflicht
- **Kontaktlos (NFC girogo):** bis 50 EUR ohne PIN-Eingabe
- **Nur Deutschland:** Co-Badge (Maestro/V-Pay) nötig für internationale Nutzung
- Debit — kein Kreditrisiko, Kontobelastung innerhalb max. 2 Bankarbeitstagen

### Chargeback

Rückbuchungsrecht des Karteninhabers bei: nicht gelieferter Ware, Betrug, Doppelbelastung, Händler-Insolvenz. Frist: typisch 60–120 Tage. Prozess: Issuer belastet Acquirer → Acquirer belastet Händler → Händler kann widersprechen (2nd Presentment).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant KI as Karteninhaber
    participant T as Terminal (Händler)
    participant ACQ as Acquirer
    participant VS as Kartennetzwerk
    participant ISS as Issuing Bank

    KI->>T: Karte + PIN
    T->>ACQ: Autorisierungsanfrage (ISO 8583)
    ACQ->>VS: Routing
    VS->>ISS: Autorisierungsanfrage
    Note over ISS: Deckung, PIN, Sperrliste, Betrug
    ISS-->>VS: Approval / Decline
    VS-->>ACQ: Weitergeleitet
    ACQ-->>T: Approval Code
    T->>KI: Zahlung akzeptiert
    Note over ACQ,ISS: End-of-Day: Clearing & Settlement<br/>Interchange-Verrechnung
```

## Häufige Missverständnisse

**„EC-Karte und Girocard sind verschieden."** EC-Karte ist der veraltete Begriff; heute offiziell Girocard (benannt nach dem electronic cash-Clearingsystem der Deutschen Kreditwirtschaft).

**„EU-Interchange-Caps gelten für alle Karten."** Nur für Consumer-Karten von Visa/Mastercard. Commercial Cards und Girocard haben eigene Regelungen und fallen nicht unter die EU-Obergrenzen.

## Querverweise

- Voraussetzung: [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [Kartenorganisationen und Interchange](../stufe-7-experten/kartenorganisationen-interchange.md)
- Verwandte Themen: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU 2015/751 — Interchange-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015R0751) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Deutsche Kreditwirtschaft: Girocard](https://die-dk.de/zahlungsverkehr/girocard/) | Branchenstandard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Nennen Sie die vier Parteien im Kartenzahlungsmodell und beschreiben Sie die Rolle jeder Partei.
2. Was ist der Unterschied zwischen Interchange Fee und Merchant Service Charge (MSC)?
3. Warum ist die Girocard im Ausland nicht einsetzbar, und wie wird dieses Problem gelöst?
