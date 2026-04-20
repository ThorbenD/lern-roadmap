---
title: "TARGET2 / T2 — Vertieft"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB: T2 User Detailed Functional Specifications (2023)"
  - "EZB: TARGET2 Annual Report"
  - "EZB: Consolidation project (T2/T2S/TIPS)"
verwandte_themen:
  - "../stufe-1-fundamentals/rtgs-grundlagen.md"
  - "tips-instant-settlement.md"
  - "target2-salden.md"
---

# TARGET2 / T2 — Vertieft

## Lernziel

> - Entwicklung TARGET → TARGET2 → T2 und T2-Architektur (CLM, PM, TIPS, T2S) erläutern.
> - Teilnehmertypen (Direct, Indirect, Addressable BIC) unterscheiden.
> - Intraday-Kredit und Öffnungszeiten kennen.

## Einordnung

T2 (seit März 2023, früher TARGET2) ist das RTGS-System des Eurosystems für Euro-Großbetragszahlungen und der Kern der europäischen Zahlungsinfrastruktur. Als Single Shared Platform technisch zentral betrieben, löst es das frühere dezentrale TARGET ab.

## Inhalt

### Entwicklungslinie

| System | Jahr | Innovation |
|---|---|---|
| TARGET | 1999 | Dezentral: NZBs mit Interlinking |
| TARGET2 | 2007 | Single Shared Platform (SSP, Banca d'Italia + Banque de France) |
| T2 | März 2023 | Konsolidierung T2/T2S/TIPS + natives ISO 20022 |

### T2-Architektur (seit März 2023)

- **CLM (Central Liquidity Management):** Zentrales Liquiditätsmanagement, Innertageskredite
- **PM (Payments Module):** RTGS-Großbetragszahlungen, PM-Accounts der Direktteilnehmer
- **TIPS:** Instant-Payment-Settlement 24/7 (integriert)
- **T2S:** Wertpapierabwicklung (integriert)

### Teilnehmertypen

| Typ | PM-Account | Zahlungen initiieren |
|---|---|---|
| **Direct Participant** | Ja, direkt bei NZB | Ja, direkt |
| **Indirect Participant** | Nein (über Sponsor) | Über Sponsor |
| **Addressable BIC** | Nein | Nein (nur empfangen) |

Ca. 90 % aller deutschen Banken sind indirekte Teilnehmer.

### Intraday-Kredit (Innertagskredit)

Banken können nicht alle Tagesausgaben vorab finanzieren. Die EZB gewährt **kostenfreie** Innertageskredite:
1. Bank hinterlegt ESCB-Sicherheiten (Staatsanleihen, Pfandbriefe) beim CLM
2. Credit Line bis zur Höhe der bewerteten Sicherheiten
3. Bis **19:00 Uhr** obligatorische Rückzahlung
4. Nicht zurückgezahlte Beträge → **Marginal Lending Facility (MLF)** zu höherem Zins

### Öffnungszeiten T2

| Zeit | Ereignis |
|---|---|
| 06:45 | Start Tagesbetrieb |
| 18:00 | Buchungsschluss Kundenzahlungen |
| 18:45 | Buchungsschluss Interbank-Zahlungen |
| 19:00 | Tagesabschluss, Intraday-Kredit Rückzahlung |

T2-Feiertage: nur 25./26. Dezember und 1. Januar.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Deutsche Bank (Direct)
    participant CLM as CLM (Liquidität)
    participant PM as PM (Zahlung)
    participant BB as Commerzbank (Direct)

    BA->>PM: pacs.009 Zahlungsauftrag
    Note over PM: PM-Account gedeckt?

    alt Gedeckt
        PM->>PM: Belastung DB / Gutschrift CB
        PM->>BB: Bestätigung (FINAL)
    else Intraday-Kredit nötig
        PM->>CLM: Kreditanfrage
        CLM->>PM: Kredit gewährt (Collateral vorhanden)
        PM->>PM: Settlement mit Kredit
        Note over CLM: Rückzahlung bis 19:00 Uhr
    end
```

## Häufige Missverständnisse

**„TARGET2 und T2 sind verschiedene Systeme."** T2 ist das neue System (März 2023), das TARGET2 ersetzt. In der Fachwelt werden beide Namen synonym verwendet.

**„T2 ist immer geöffnet."** T2-PM hat definierte Öffnungszeiten (6:45–19:00 Uhr). TIPS hingegen ist 24/7 offen.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [Giralgeld vs. Zentralbankgeld](../stufe-1-fundamentals/giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md), [Gridlock Resolution](../stufe-7-experten/gridlock-resolution.md)
- Verwandte Themen: [TIPS und Instant Settlement](tips-instant-settlement.md), [TARGET2-Salden](target2-salden.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: T2 UDFS](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [Bundesbank: TARGET2 / T2](https://www.bundesbank.de/de/aufgaben/zahlungsverkehr/target2) | Bundesbank-Information | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was änderte sich bei der Migration von TARGET2 auf T2 im März 2023?
2. Was ist der Unterschied zwischen einem Direct Participant und einem Indirect Participant in T2?
3. Erklären Sie, wie Intraday-Kredite funktionieren und was passiert, wenn sie nicht bis 19:00 Uhr zurückgezahlt werden.
