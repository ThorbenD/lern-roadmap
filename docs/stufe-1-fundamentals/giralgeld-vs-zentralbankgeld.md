---
title: "Giralgeld vs. Zentralbankgeld"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "Deutsche Bundesbank: Geld und Geldpolitik (2019)"
  - "Bank of England: Money creation in the modern economy (2014)"
  - "EZB: What is central bank money? (2023)"
verwandte_themen:
  - "geldschoepfung.md"
  - "clearing-vs-settlement.md"
  - "rtgs-grundlagen.md"
---

# Giralgeld vs. Zentralbankgeld

## Lernziel

> - Giralgeld (Buchgeld) und Zentralbankgeld (M0) präzise unterscheiden.
> - Erklären, warum TARGET2/T2 ausschließlich in Zentralbankgeld settelt.
> - Settlement-Finalität und ihre Abhängigkeit von der Geldart einordnen.

## Einordnung

Zwei grundlegend verschiedene Geldformen prägen das Finanzsystem: Giralgeld als Privatschuldposition und Zentralbankgeld als sicherste Reserveform. Dieser Unterschied ist die Basis für alle Zahlungsverkehrsthemen.

## Inhalt

| Merkmal | Giralgeld | Zentralbankgeld |
|---|---|---|
| Emittent | Geschäftsbank | Zentralbank |
| Rechtsnatur | Privatrechtliche Forderung | ZB-Verbindlichkeit |
| Gegenparteirisiko | Ja (Bankausfall möglich) | Nein (ZB kann nicht insolvent werden) |
| Einlagensicherung | Bis 100.000 EUR | Nicht anwendbar |
| Beispiele | Girokonto-Guthaben | Banknoten, Reservekonten bei ZB |

**Warum TARGET2/T2 ausschließlich in Zentralbankgeld settelt:**

- **Settlement-Finalität:** Buchung in ZBG ist unwiderruflich — kein Rückbuchungsrisiko
- **Kein systemisches Risiko:** Ausfall einer Bank gefährdet nicht das Settlement anderer
- **Neutralität:** ZBG gehört der ZB, nicht einer Geschäftsbank — gleicher Zugang für alle
- **Regulierung:** EU-Finalitätsrichtlinie (98/26/EG) und BIS-PFMIs verlangen Settlement-Finalität, die ZBG voraussetzt

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant FA as Firma A
    participant DB as Deutsche Bank
    participant BuBa as Bundesbank (TARGET2/T2)
    participant CB as Commerzbank
    participant FB as Firma B

    FA->>DB: Überweisungsauftrag 500.000 EUR
    Note over DB: Giralgeld-Ebene:<br/>Belastung Konto Firma A

    DB->>BuBa: Zahlungsauftrag in TARGET2/T2
    Note over BuBa: Zentralbankgeld-Ebene:<br/>Belastung DB-Konto
    BuBa->>CB: Gutschrift auf CB-Konto
    Note over BuBa: Settlement FINAL & UNWIDERRUFLICH

    CB->>FB: Gutschrift auf Konto Firma B
    Note over CB: Giralgeld-Ebene:<br/>Gutschrift Konto Firma B
```

## Häufige Missverständnisse

**„Giralgeld und Zentralbankgeld sind dasselbe in verschiedener Form."**
Falsch. Giralgeld ist eine Privatschuldposition mit Gegenparteirisiko. Zentralbankgeld ist ZB-Verbindlichkeit ohne Ausfallrisiko — dieser Unterschied erklärt, warum Großbetragszahlungen nur in ZBG als final gelten.

**„Eine Überweisung ist nach der Bankbuchung abgeschlossen."**
Settlement-Finalität entsteht erst mit der ZBG-Buchung in TARGET2/T2, nicht mit der Giralgeld-Buchung beim Kunden.

## Querverweise

- Vertiefung: [Geldschöpfung](geldschoepfung.md), [RTGS-Grundlagen](rtgs-grundlagen.md)
- Verwandte Themen: [Clearing vs. Settlement](clearing-vs-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [McLeay/Radia/Thomas: Money creation in the modern economy (2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy) | Bank of England | ⭐⭐⭐⭐⭐ |
| [EZB: What is central bank money?](https://www.ecb.europa.eu/explainers/tell-me/html/what-is-central-bank-money.de.html) | EZB | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum ist Giralgeld kein gesetzliches Zahlungsmittel — und was folgt daraus für das Gegenparteirisiko?
2. Erklären Sie, warum TARGET2/T2 ausschließlich in Zentralbankgeld settelt (vier Gründe).
3. Was versteht man unter „Settlement-Finalität" und warum ist sie im Zahlungsverkehr entscheidend?
