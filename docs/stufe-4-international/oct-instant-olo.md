---
title: "OCT Inst / One Leg Out (OLO) — Grenzüberschreitende Instant Payments"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "EPC — OCT Inst Scheme Rulebook v1.0 (EPC065-22)"
  - "European Payments Council — One-Leg-Out Instant Credit Transfer FAQ"
  - "European Commission — Instant Payments Regulation (EU 2024/886)"
verwandte_themen:
  - "../stufe-2-inland/sepa-instant-credit-transfer.md"
  - "./swift-gpi.md"
  - "./korrespondenzbanken-vertieft.md"
---

# OCT Inst / One Leg Out (OLO) — Grenzüberschreitende Instant Payments

## Lernziel

> - Das OCT-Inst-Konzept (One Leg Out) vom rein innereuropäischen SCT Inst. abgrenzen.
> - Den Transaktionsablauf und die Rolle des „Connector PSP" erklären.
> - Regulatorischen Kontext der IP-Verordnung 2024 einordnen.

## Einordnung

**One Leg Out (OLO)** beschreibt Zahlungen, bei denen **nur ein Zahlungsdienstleister dem SEPA-Raum angehört** — der andere sitzt in einem Drittland. Das EPC-Rulebook „OCT Inst" (One-Leg-Out Instant Credit Transfer, ab 2023) definiert den Standard für solche hybriden Instant-Zahlungen.

Der Begriff „One Leg" bezieht sich auf die Tatsache, dass nur eine Seite des Zahlungswegs über das SEPA-Sofortzahlungsnetz (RT1 oder TIPS) verläuft; die andere Seite nutzt das lokale Netz oder ein bilaterales Abkommen.

## Inhalt

### Abgrenzung: SCT Inst. vs. OCT Inst.

| Merkmal | SCT Inst. (SEPA) | OCT Inst. (OLO) |
|---|---|---|
| Beide PSPs | SEPA-Raum | Einer SEPA, einer außerhalb |
| Infrastruktur | RT1 / TIPS | SEPA-Ende + bilateraler Konnex |
| Währung | EUR | EUR möglich, auch Fremdwährung je Vereinbarung |
| Maximalbetrag | 100 000 EUR | Je Rulebook |
| Settlement | TIPS-Zentralbankgeld | Abh. vom Connector-Modell |

### Connector PSP

Ein **Connector PSP** ist ein Zahlungsdienstleister, der in beiden Netzwerken aktiv ist (z. B. in SEPA und im US-ACH-Netz). Er fungiert als Brücke:

1. Empfängt die SEPA-Sofortzahlung auf TIPS-Seite
2. Konvertiert Betrag/Währung falls nötig
3. Leitet in das Zielnetz weiter

### Regulatorischer Kontext: IP-Verordnung 2024

Die EU-Verordnung **EU 2024/886** (Instant Payments Regulation) verpflichtet alle PSPs im Euroraum ab 2025, Sofortzahlungen anzubieten — und setzt damit den Boden für eine breite OCT-Inst-Nutzung.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Sender as Auftraggeber (EU)
    participant PSPA as PSP A (SEPA)
    participant TIPS as TIPS / RT1
    participant Connector as Connector PSP
    participant PSPB as PSP B (Drittland)
    participant Recv as Empfänger (Drittland)

    Sender->>PSPA: Überweisungsauftrag (OCT Inst.)
    PSPA->>TIPS: pacs.008 → Settlement < 10 s
    TIPS->>Connector: Gutschrift
    Connector->>PSPB: Lokale Weiterleitung
    PSPB->>Recv: Gutschrift (lokale Laufzeit)
```

## Häufige Missverständnisse

**„OCT Inst. ist überall in Echtzeit."** Nur die SEPA-Seite ist garantiert unter 10 Sekunden — die Drittlandsseite hängt vom dortigen System ab (z. B. FedNow in USA: ebenfalls schnell, aber kein SLA wie TIPS).

**„OCT Inst. ersetzt SWIFT für grenzüberschreitende Zahlungen."** OCT Inst. ist für Consumer- und SME-Zahlungen gedacht. Großbetragszahlungen laufen weiterhin über SWIFT-gpi / CBPR+.

## Querverweise

- Voraussetzung: [SCT Inst.](../stufe-2-inland/sepa-instant-credit-transfer.md)
- Vertiefung: [SWIFT gpi](./swift-gpi.md)
- Regulierung: [SEPA-Verordnung](../stufe-3-europa/sepa-verordnung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC OCT Inst Rulebook](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/one-leg-out-instant-credit-transfer-oct-inst-scheme-rulebook) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [IP-Verordnung EU 2024/886](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R0886) | EU-Recht | ⭐⭐⭐⭐⭐ |
| [EPC FAQ OCT Inst.](https://www.europeanpaymentscouncil.eu/what-we-do/sepa-payment-schemes/one-leg-out-instant-credit-transfer-oct-inst-scheme) | FAQ | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was bedeutet „One Leg Out" konkret — welche Seite ist innerhalb, welche außerhalb von SEPA?
2. Welche Rolle übernimmt der Connector PSP, und welche Risiken trägt er?
3. Warum ist die Gesamtdauer einer OCT-Inst.-Zahlung schwer vorherzusagen, obwohl der SEPA-Leg < 10 s dauert?
