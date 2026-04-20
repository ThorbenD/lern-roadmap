---
title: "STEP2 und EURO1 (EBA Clearing)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EBA Clearing: STEP2 System Documentation"
  - "EBA Clearing: EURO1 Rulebook"
  - "EBA Clearing: RT1 Service Description"
verwandte_themen:
  - "emz-bundesbank.md"
  - "../stufe-1-fundamentals/gross-vs-net-settlement.md"
  - "../stufe-3-europa/target2-vertieft.md"
---

# STEP2 und EURO1 (EBA Clearing)

## Lernziel

> - EBA Clearing (Clearing-Haus) von der EU-Behörde EBA (European Banking Authority) abgrenzen.
> - STEP2, EURO1 und RT1 als drei verschiedene EBA-Clearing-Services unterscheiden.
> - Multilaterales Netting in EURO1 und End-of-Day-Settlement via TARGET2 erklären.

## Einordnung

**EBA Clearing** (privatrechtliches Clearing-Haus, Paris) ≠ **EBA** (EU-Regulierungsbehörde) — die häufigste Verwechslung im Zahlungsverkehr. EBA Clearing ist im Eigentum von ca. 50 europäischen Großbanken und betreibt drei SEPA-Services.

## Inhalt

### Drei Services im Überblick

| Service | Settlement-Typ | Zahlungsart |
|---|---|---|
| **STEP2** | DNS, mehrere Intraday-Zyklen | SEPA-Massenzahlungen (SCT, SDD) |
| **EURO1** | DNS, End-of-Day ~16:00 Uhr | Großbetragszahlungen in EUR |
| **RT1** | Echtzeit | SCT Inst. (Instant Payments) |

Settlement aller drei Dienste erfolgt letztlich via **TARGET2/T2** in Zentralbankgeld.

### STEP2 — SEPA-Massenzahlungen

- Ca. 60–70 direkte Teilnehmer + indirekte Teilnehmer über Sponsoren
- Bundesbank-Gateway für deutsche Banken ohne Direktzugang
- Mehrere Intraday-Zyklen; Nettopositionen setteld via T2 am Ende jedes Zyklus

### EURO1 — Großbetragszahlungen mit Netting

- Ca. 50 große Teilnehmerbanken, bilaterale Kreditlimits
- **Multilaterales Netting:** ~95 % Liquiditätsersparnis (200 Mrd. Brutto → ~10 Mrd. Netto/Tag)
- **End-of-Day-Settlement** ~16:00 Uhr MEZ via TARGET2
- Kein Unwind bei Ausfall — Loss-Sharing-Mechanismus mit EZB-Collateral

### RT1 vs. TIPS

| Aspekt | RT1 (EBA Clearing) | TIPS (EZB) |
|---|---|---|
| Betreiber | Privat | EZB/Eurosystem |
| Settlement | Privates Buch → periodisches Netting | Sofort in **Zentralbankgeld** |
| Finalitätsgarantie | Vertraglich | Rechtlich (ZBG) |
| Interoperabilität | Mit TIPS verbunden | Mit RT1 verbunden |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Bank A
    participant BB as Bank B
    participant BC as Bank C
    participant EURO1 as EURO1 (EBA Clearing)
    participant TARGET2 as TARGET2/T2

    BA->>EURO1: 500 Mio. an B
    BB->>EURO1: 300 Mio. an C
    BC->>EURO1: 400 Mio. an A
    BA->>EURO1: 100 Mio. an C

    Note over EURO1: 16:00 Uhr MEZ — Netting:<br/>A: −200 Mio., B: +200 Mio., C: ±0

    EURO1->>TARGET2: Netto-Settlement-Instruktionen
    TARGET2->>BA: −200 Mio. (FINAL)
    TARGET2->>BB: +200 Mio. (FINAL)
```

## Häufige Missverständnisse

**„EBA Clearing = EU-Regulierungsbehörde EBA."** Vollständig falsch. EBA (European Banking Authority) ist eine EU-Behörde; EBA Clearing ist ein privatrechtliches Bankenkonsortium — gleicher Namensbeginn, völlig verschiedene Institutionen.

**„RT1 settelt sofort in Zentralbankgeld wie TIPS."** RT1 settelt auf privaten Büchern und gleicht Nettopositionen periodisch via TIPS/TARGET2 aus. TIPS settelt jede Transaktion sofort in Zentralbankgeld.

## Querverweise

- Voraussetzung: [EMZ der Bundesbank](emz-bundesbank.md), [Gross vs. Net Settlement](../stufe-1-fundamentals/gross-vs-net-settlement.md)
- Vertiefung: [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md), [TIPS und Instant Settlement](../stufe-3-europa/tips-instant-settlement.md)
- Verwandte Themen: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Clearing: EURO1](https://www.ebaclearing.eu/services/euro1/) | Offizielle Service-Seite | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: RT1](https://www.ebaclearing.eu/services/rt1/) | Offizielle Service-Seite | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen EBA (Regulierungsbehörde) und EBA Clearing?
2. Wie funktioniert das multilaterale Netting in EURO1, und welche Liquiditätsersparnis entsteht?
3. Was ist der Unterschied zwischen RT1 und TIPS hinsichtlich Settlement-Finalität?
