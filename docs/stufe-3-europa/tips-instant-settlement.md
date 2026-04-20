---
title: "TIPS — TARGET Instant Payment Settlement"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB: TIPS User Detailed Functional Specifications"
  - "EZB: TIPS Annual Report"
  - "EU 2024/886 — Instant Payments Regulation"
verwandte_themen:
  - "target2-vertieft.md"
  - "../stufe-2-inland/sepa-instant-credit-transfer.md"
  - "../stufe-2-inland/step2-euro1.md"
---

# TIPS — TARGET Instant Payment Settlement

## Lernziel

> - TIPS als EZB-betriebene Instant-Settlement-Infrastruktur in Zentralbankgeld erläutern.
> - Das Konzept der Dedicated Cash Accounts (DCA) erklären.
> - Teilnehmertypen (Participant, Reachable Party) und Interoperabilität mit RT1 kennen.

## Einordnung

TIPS ist die Antwort des Eurosystems auf den Bedarf nach sofortigem Settlement von Instant Payments in Zentralbankgeld. Seit November 2018 in Betrieb, bildet TIPS zusammen mit RT1 (EBA Clearing) die duale Infrastruktur für SCT Inst. in Europa.

## Inhalt

### Kernmerkmale TIPS

| Merkmal | Wert |
|---|---|
| Betreiber | EZB/Eurosystem |
| Start | November 2018 |
| Settlement | Sofort in **Zentralbankgeld** (DCA) |
| Verfügbarkeit | **24/7/365** |
| Einbindung | Teil T2-Ökosystems seit März 2023 |
| Gebühr | 0,0002 EUR/Transaktion (Stand 2024) |

### Dedicated Cash Account (DCA)

Das DCA ist ein separates Konto bei TIPS, **getrennt** vom normalen PM-Account in T2:
- Enthält reserviertes Zentralbankgeld ausschließlich für Instant Payments
- Getrennt, weil TIPS 24/7 funktionieren muss, während T2-PM um 19:00 Uhr schließt
- Banken transferieren vorab ausreichend Liquidität aufs DCA (auch während PM-Öffnungszeiten)

### Teilnehmertypen

| Typ | DCA | Kann initiieren | Typisch |
|---|---|---|---|
| **Participant** | Eigenes DCA | Ja | Großbanken |
| **Reachable Party** | Kein eigenes DCA | Nein (über Sponsor) | Sparkassen, Volksbanken |

**Mandatory Reachability (EZB-Beschluss 2021):** Alle SCT Inst.-fähigen Banken müssen via TIPS **oder** RT1 erreichbar sein — bilaterale Einzelvereinbarungen reichen nicht.

### TIPS vs. RT1

| Aspekt | TIPS (EZB) | RT1 (EBA Clearing) |
|---|---|---|
| Betreiber | EZB (öffentlich) | EBA Clearing (privat) |
| Settlement | Sofort in **Zentralbankgeld** | Privates Buch → periodisches Netto |
| Finalitätsgarantie | Rechtlich (Zentralbankgeld) | Vertraglich |
| Interoperabilität | Mit RT1 verbunden | Mit TIPS verbunden |

Seit 2021 sind TIPS und RT1 **vollständig interoperabel** — jede TIPS-Bank kann Zahlungen an RT1-Banken senden und umgekehrt.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant AB as Auftraggeber-Bank (TIPS-Participant)
    participant TIPS as TIPS (EZB)
    participant EB as Empfänger-Bank (Reachable Party)
    participant E as Empfänger

    AB->>TIPS: pacs.008 + UETR (T=2s)
    Note over TIPS: DCA-Deckungsprüfung AB
    TIPS->>TIPS: DCA AB −100€, DCA Sponsor EB +100€
    Note over TIPS: FINAL in Zentralbankgeld!
    TIPS->>EB: Benachrichtigung (T=7s)
    EB->>E: Gutschrift Kundenkonto
    EB-->>AB: Positive Confirmation (T=9s)
```

## Häufige Missverständnisse

**„Jede Bank braucht ein eigenes DCA bei TIPS."** Nur Participants (Direktteilnehmer) brauchen ein eigenes DCA. Reachable Parties werden über einen Sponsor erreichbar.

**„RT1 und TIPS konkurrieren — nur eine überlebt."** EZB und EBA Clearing halten beide Systeme mit voller Interoperabilität. Die Wahl liegt bei den Banken.

## Querverweise

- Voraussetzung: [TARGET2 vertieft](target2-vertieft.md), [SEPA Instant Credit Transfer](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md), [EU-Sofortzahlungsverordnung](sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: TIPS Dokumentation](https://www.ecb.europa.eu/paym/target/tips/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: RT1](https://www.ebaclearing.eu/services/rt1/) | EBA-Service-Seite | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist ein Dedicated Cash Account (DCA) in TIPS, und warum ist es vom PM-Account getrennt?
2. Was ist der Unterschied zwischen einem TIPS-Participant und einer Reachable Party?
3. Vergleichen Sie TIPS und RT1 hinsichtlich Betreiber, Settlement-Finalität und Interoperabilität.
