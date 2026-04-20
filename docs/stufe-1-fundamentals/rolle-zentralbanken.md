---
title: "Rolle der Zentralbanken im Zahlungsverkehr"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB: The role of the Eurosystem in payment and settlement systems (2023)"
  - "Deutsche Bundesbank: Aufgaben im Zahlungsverkehr (2023)"
  - "ESZB-Statut (Protokoll Nr. 4 des AEUV)"
verwandte_themen:
  - "deutsches-bankensystem.md"
  - "target2-vertieft.md"
  - "tips-instant-settlement.md"
---

# Rolle der Zentralbanken im Zahlungsverkehr

## Lernziel

> - ESZB und Eurosystem präzise unterscheiden.
> - Die Doppelrolle der EZB als Betreiberin und Aufseherin von Zahlungsinfrastrukturen verstehen.
> - Aufgaben der Deutschen Bundesbank im Zahlungsverkehr kennen.

## Einordnung

Zentralbanken nehmen eine Doppelrolle ein: Sie **betreiben** kritische Infrastruktur (T2, TIPS, T2S) und **beaufsichtigen** private Zahlungssysteme. Diese Kombination ist europaweit einzigartig.

## Inhalt

### ESZB vs. Eurosystem

- **ESZB:** EZB + alle 27 nationalen Zentralbanken der EU (inkl. Nicht-Euro-Länder wie Polen, Schweden)
- **Eurosystem:** EZB + 20 nationale Zentralbanken der Euro-Länder → betreibt gemeinsame Geldpolitik und Euro-Zahlungsinfrastruktur

### EZB-Infrastrukturen im Zahlungsverkehr

| System | Funktion | Settlement |
|---|---|---|
| **T2** (ehem. TARGET2) | RTGS für Euro-Großbeträge | Zentralbankgeld, sofort final |
| **TIPS** | Instant Payment Settlement, 24/7/365 | Zentralbankgeld |
| **T2S** | Europäische Wertpapierabwicklung | Zentralbankgeld (DvP) |

### Aufgaben der Deutschen Bundesbank

- **Bargeldversorgung:** Ausgabe, Qualitätsprüfung, Vernichtung von Euro-Banknoten
- **ZV-Infrastruktur:** SEPA-Clearing (EMZ), Mitbetrieb T2-Infrastruktur
- **Oversight:** Aufsicht über systemrelevante Zahlungssysteme und Girocard
- **Statistik:** Zahlungsverkehrsstatistik, AWV-Meldungen

### Doppelrolle: Betrieb und Oversight

| System | Betreiber | Aufseher |
|---|---|---|
| T2/TIPS/T2S | EZB/Eurosystem | EZB (beaufsichtigt sich selbst) |
| EURO1/STEP2 | EBA Clearing (privat) | EZB |
| Girocard | Deutsche Kreditwirtschaft | Bundesbank |

## Ablauf / Prozess

```mermaid
graph TD
    EZB[EZB - Europäische Zentralbank<br/>Frankfurt am Main]

    EZB -->|betreibt & beaufsichtigt| T2[T2 / TARGET2<br/>RTGS Euro-Großbeträge]
    EZB -->|betreibt & beaufsichtigt| TIPS[TIPS<br/>Instant Settlement 24/7]
    EZB -->|betreibt & beaufsichtigt| T2S[T2S<br/>Wertpapierabwicklung]
    EZB -->|beaufsichtigt| EURO1[EURO1 / STEP2<br/>EBA Clearing privat]

    subgraph Eurosystem
        EZB
        BuBa[Deutsche Bundesbank]
        BdI[Banca d'Italia]
        BdF[Banque de France]
        SNB_etc[weitere 17 NZBen]
    end

    BuBa -->|SEPA-Clearing| EMZ[EMZ / SEPA-Infrastruktur]
    BuBa -->|beaufsichtigt national| Girocard[Girocard / Inlandssysteme]

    style EZB fill:#003399,color:#fff
    style BuBa fill:#CC0000,color:#fff
```

## Häufige Missverständnisse

**„EZB und ESZB sind dasselbe."**
Das ESZB umfasst alle 27 EU-Zentralbanken. Das Eurosystem ist enger: EZB + 20 Euro-Zentralbanken. Nicht-Euro-Länder (Polen, Schweden) sind zwar im ESZB, aber nicht im Eurosystem und haben keinen vollen Euro-Infrastruktur-Zugang.

**„Die EBA beaufsichtigt Zahlungssysteme."**
Die EBA (EU-Behörde) erstellt Regulierungsstandards — Oversight von Zahlungssystemen liegt bei der EZB und nationalen Zentralbanken. „EBA Clearing" ist eine privatrechtliche Gesellschaft, nicht die EU-Behörde.

## Querverweise

- Vertiefung: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [TIPS](../stufe-3-europa/tips-instant-settlement.md)
- Verwandte Themen: [RTGS-Grundlagen](rtgs-grundlagen.md), [Rolle EZB und EBA](../stufe-3-europa/rolle-ezb-eba.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: TARGET2/T2 Dokumentation](https://www.ecb.europa.eu/paym/target/t2/html/index.en.html) | EZB | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Aufgaben im Zahlungsverkehr](https://www.bundesbank.de/de/aufgaben/zahlungsverkehr) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen ESZB und Eurosystem? Welche Zentralbanken sind Teil des ESZB, aber nicht des Eurosystems?
2. Erklären Sie die Doppelrolle der EZB als Betreiberin und Aufseherin — welches Spannungsfeld ergibt sich?
3. Welche drei Hauptinfrastrukturen betreibt die EZB im Zahlungsverkehr, und was ist die Funktion jeder einzelnen?
