---
title: "Intraday-Liquiditätsmanagement"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BCBS — Monitoring tools for intraday liquidity management (April 2013)"
  - "EZB TARGET2 User Guide (2023)"
  - "Federal Reserve — Policy on Payment System Risk (Daylight Overdraft)"
verwandte_themen:
  - "./gridlock-resolution.md"
  - "./herstatt-risiko.md"
  - "../stufe-3-europa/target2.md"
---

# Intraday-Liquiditätsmanagement

## Lernziel

> - Intraday-Liquidität von Übernacht-Liquidität abgrenzen und die drei Queuing-Strategien (FIFO, Bilateral, Multilateral Offsetting) vergleichen.
> - Daylight Overdraft bei EZB (zinsfrei/besichert) und Fed (50 bps unbesichert) gegenüberstellen.
> - Die 8 BCBS-Monitoring-Indikatoren (2013) benennen und deren Zielsetzung erklären.

## Einordnung

Intraday-Liquidität = Zentralbankgeld, das Banken **innerhalb eines Geschäftstages** für Settlement benötigen. Anders als Übernacht-Liquidität (gesteuert über LCR/NSFR) ist sie hochfrequent und nicht fungibel mit HQLA — operativer Engpass kann systemweisen Stress auslösen.

## Inhalt

### Intraday vs. Übernacht-Liquidität

| Dimension | Intraday | Übernacht |
|---|---|---|
| Zeithorizont | Minuten bis Stunden | 30 Tage (LCR) / 1 Jahr (NSFR) |
| Puffermechanismus | Daylight Overdraft | HQLA |
| Kosten EZB/TARGET2 | 0% (besichert, Collateral nötig) | EZB-Einlagensatz |
| Kosten Fed (Fedwire) | 50 bps p.a. (unbesichert, Net Debit Cap) | Fed Funds Rate |
| Rückgabe | Tagesende zwingend | Keine tägl. Pflicht |

### Queuing-Strategien in TARGET2

- **FIFO:** Eingangsreihenfolge — einfach, aber blockiert Queue bei Liquiditätsengpass
- **Bilateral Offsetting:** Gegenseitige Zahlungen zweier Banken gegeneinander netten (nur Differenzbetrag)
- **Multilateral Offsetting:** Zyklen über N Banken simultan auflösen — maximale Einsparung (30–50% laut EZB-Studien), aber **NP-vollständig** (heuristische Algorithmen)

### BCBS Monitoring-Indikatoren (April 2013)

| # | Indikator |
|---|---|
| 1 | Täglicher Spitzen-Intraday-Liquiditätsbedarf |
| 2 | Verfügbare Intraday-Liquidität |
| 3 | Zahlungsvolumen gesamt |
| 4 | Zeitkritische Zahlungen (CLS, Clearing-Deadlines) |
| 5 | Einhaltung von Zahlungsdeadlines |
| 6 | Kreditlinien an Kunden (intraday credit lines extended) |
| 7 | Zeitliche Verteilung der Zahlungen über den Tag |
| 8 | Intraday-Throughput-Ratio (Anteil vor 12:00 Uhr) |

LCR und NSFR erfassen Intraday-Spitzen strukturell nicht — diese 8 Indikatoren schließen die Lücke.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BankA as Bank A (Zahler)
    participant T2 as TARGET2 / Bundesbank
    participant BankB as Bank B (Empfänger)

    Note over T2: 07:00 — TARGET2 öffnet
    BankA->>T2: Zahlung 500 Mio. EUR einreihen
    T2->>T2: Deckungscheck Reservekonto
    T2->>BankA: Daylight Overdraft (besichert, zinsfrei)
    T2->>BankB: Reservekonto +500 Mio. EUR
    Note over T2: BCBS Ind. 7/8: Timing + Throughput gemessen
    Note over T2: 18:00 Schnitt — 18:45 Schließung
```

## Häufige Missverständnisse

**„Hohe LCR bedeutet keine Intraday-Liquiditätsprobleme."** LCR misst Tagesdurchschnitt über 30 Tage. Eine Bank mit LCR 150% kann um 11:45 Uhr keinen RTGS-Saldo haben, wenn alle HQLA als Wertpapiere gehalten werden und Collateral-Mobilisierung Zeit braucht.

**„EZB-Daylight-Overdraft kostet nichts, also kein Problem."** Zinsfrei ja — aber **Collateral erforderlich**. Knappheit entsteht, wenn Banken Collateral für LCR, Repo oder Margining gebunden haben.

## Querverweise

- Verwandte Themen: [Gridlock-Resolution](./gridlock-resolution.md)
- Verwandte Themen: [Herstatt-Risiko & CLS](./herstatt-risiko.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BCBS — Monitoring tools for intraday liquidity (2013)](https://www.bis.org/publ/bcbs248.pdf) | BIS-Standard | ⭐⭐⭐⭐⭐ |
| [EZB — TARGET2 User Guide](https://www.ecb.europa.eu/paym/target/target2/html/index.en.html) | EZB | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen besichertem Daylight Overdraft (EZB) und unbesichertem Daylight Overdraft (Fed) — welche Kosten und Collateral-Anforderungen entstehen?
2. Erkläre FIFO vs. Bilateral vs. Multilateral Offsetting: Warum ist Multilateral Offsetting NP-vollständig, und wie wird es dennoch praktisch umgesetzt?
3. Welche 3 der 8 BCBS-Indikatoren gelten als besonders relevant für Throughput-Überwachung, und welche Aufsichtsreaktion lösen auffällige Werte aus?
