---
title: "Buy Now Pay Later (BNPL)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EBA Report on Buy Now Pay Later (EBA/REP/2022/01)"
  - "EU Consumer Credit Directive 2 (CCD2, EU 2023/2225)"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./wallet-systeme.md"
  - "./ai-fraud-detection.md"
---

# Buy Now Pay Later (BNPL)

## Lernziel

> - Das BNPL-Dreiparteimodell und die Händlergebühr als Kernerlösmodell beschreiben.
> - Die regulatorische Lücke vor CCD2 und die fünf Kernpflichten der CCD2 erläutern.
> - BNPL-Varianten (Pay in 4, Rechnungskauf, Ratenkauf) abgrenzen.

## Einordnung

BNPL = Zahlung jetzt, Raten später. **Dreiparteien:** Händler erhält sofortige Zahlung abzüglich Händlergebühr (2–8 %); Konsument zahlt in Raten; BNPL-Anbieter trägt Kreditrisiko. CCD1-Ausnahmen (< 200 EUR, < 3 Monate) ermöglichten Regulierungsarbitrage — CCD2 (2023) schließt diese.

## Inhalt

### BNPL-Varianten

| Variante | Zinsen | Laufzeit | Hauptmarkt |
|---|---|---|---|
| Pay in 4 (Afterpay-Modell) | Nein (Strafgebühren bei Verzug) | 6–8 Wochen | USA, AU, UK |
| Rechnungskauf (Klarna "Pay in 30") | Nein | 14–30 Tage | DE, AT, NL |
| Ratenkauf | Teilweise | 3–36 Monate | Global |

### Marktführer

| Anbieter | Heimatmarkt | Besonderheit |
|---|---|---|
| Klarna | Schweden | Größter BNPL Europas, eigene Banklizenz |
| Afterpay / Block | Australien/USA | Pay-in-4-Pionier |
| Affirm | USA | Börsennotiert, variable Zinsen |
| Ratepay | Deutschland | B2B-Fokus, Teil von Mastercard |

### CCD2 (EU 2023/2225) — Kernpflichten

- BNPL (auch zinsfrei, auch kurz) fällt unter Kreditrecht
- **Kreditwürdigkeitsprüfung** (Affordability Assessment) verpflichtend
- Standardisiertes **SECCI**-Informationsblatt
- **Widerrufsrecht** 14 Tage
- Meldung an **Kreditbüros** (endet SCHUFA-Unsichtbarkeit)

Umsetzungsfrist für Mitgliedstaaten: **November 2025**.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Consumer as Konsument
    participant Merchant as Online-Händler
    participant BNPL as BNPL-Anbieter
    participant Bureau as Kreditbüro

    Consumer->>Merchant: Checkout
    Merchant->>BNPL: Zahlungsanfrage
    BNPL->>Bureau: Soft-Credit-Check
    Bureau-->>BNPL: Scoring
    BNPL-->>Merchant: Genehmigung + Zahlungsgarantie
    BNPL-->>Consumer: Ratenplan anzeigen
    Consumer->>BNPL: Akzeptanz
    BNPL->>Merchant: Auszahlung (Kaufpreis − Händlergebühr)
    Consumer->>BNPL: Ratenzahlungen
```

## Häufige Missverständnisse

**„BNPL ist für den Konsumenten immer kostenlos."** Zinsfrei ≠ kostenlos: Mahngebühren bei Verzug; Händler überwälzen Händlergebühr indirekt auf alle Käufer.

**„CCD2 verbietet BNPL."** CCD2 unterwirft BNPL denselben Verbraucherschutzanforderungen wie klassische Konsumentenkredite — verbietet es aber nicht.

## Querverweise

- Vertiefung: [KI in Fraud Detection](./ai-fraud-detection.md)
- Verwandte Themen: [Wallet-Systeme](./wallet-systeme.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Report on BNPL (2022)](https://www.eba.europa.eu/eba-report-buy-now-pay-later) | EBA-Bericht | ⭐⭐⭐⭐⭐ |
| [CCD2 – EU 2023/2225](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023L2225) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das BNPL-Dreiparteimodell: Wer sind die Parteien, und warum ist die Händlergebühr das zentrale Erlösmodell?
2. Warum konnte BNPL vor CCD2 in der EU ohne Bonitätsprüfung angeboten werden?
3. Welche fünf Pflichten führt CCD2 für BNPL-Anbieter ein, und ab wann gilt die Umsetzungspflicht?
