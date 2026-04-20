---
title: "SWIFT gpi — Global Payments Innovation"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT: gpi Overview and Statistics"
  - "SWIFT: gpi Rulebook"
  - "BIS CPMI: Enhancing Cross-Border Payments (2020)"
verwandte_themen:
  - "swift-netzwerk-governance.md"
  - "swift-mt-nachrichten.md"
  - "mx-nachrichten-iso20022.md"
---

# SWIFT gpi — Global Payments Innovation

## Lernziel

> - Drei Grundprobleme des klassischen SWIFT-Zahlungsverkehrs und wie gpi sie adressiert.
> - UETR als Herzstück des gpi-Trackings und gpi-Servicelevel (gCCT, gCOV, gSRP) erklären.
> - SWIFT Go als Remittance-Variante einordnen.

## Einordnung

SWIFT gpi (seit 2017) ist die wichtigste Innovation im internationalen Zahlungsverkehr der letzten Dekade: ca. 50% aller gpi-Zahlungen werden innerhalb von 30 Minuten gutgeschrieben (vor gpi: <50% unter einem Arbeitstag).

## Inhalt

### Drei Grundprobleme → drei gpi-Prinzipien

| Problem (vor gpi) | gpi-Prinzip | Umsetzung |
|---|---|---|
| Keine Transparenz über Verbleib | **Nachverfolgbarkeit** | UETR + gpi Tracker |
| Unbekannte Gebühren | **Transparenz** | Fees confirmed vorab |
| Keine Garantie für Ausführungszeit | **Schnelligkeit** | Same-day SLA |

### UETR und gpi Tracker

- **UETR:** UUID v4 (`550e8400-e29b-41d4-a716-446655440000`), generiert von Auftraggeber-Bank, unveränderlich durch die gesamte Kette
- **gpi Tracker:** Zentraler SWIFT-Service — jede gpi-Bank aktualisiert Status für ihren Teil
- **Status-Codes:** ACTC → ACSP → ACCC (Abschluss) / RJCT (Abgelehnt)
- **g4C (gpi for Corporates):** Direkter Tracker-Zugang für Unternehmenskunden

### gpi-Servicelevel

| Service | Entspricht | Funktion |
|---|---|---|
| **gCCT** | MT103 / pacs.008 | Kern-Kundenzahlung mit UETR-Tracking |
| **gCOV** | MT202 COV / pacs.009 COV | Cover Payment mit gpi-Tracking |
| **gSRP** | — | Stop and Recall: standardisierter Rückruf (SLA 24h) |
| **gFIT** | MT202 | Reine Interbankzahlungen mit Tracking |

### SWIFT Go

Vereinfachte gpi-Variante für kleinere Beträge (typisch <10.000 USD):
- Fixe, vorab kommunizierte Gebühren
- Garantierte Ausführungszeit (viele Korridore same day)
- Konkurriert direkt mit Wise, Remitly, Western Union

### G20-Roadmap (BIS 2020)

Bis 2027: Max. 1% Kosten, 75% der Zahlungen ≤ 1 Stunde, 100% Kostentransparenz. gpi adressiert Geschwindigkeit und Transparenz; SWIFT Go adressiert Remittance-Kosten.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Auftraggeber as Auftraggeber
    participant DB as Deutsche Bank Frankfurt
    participant gpiTracker as SWIFT gpi Tracker
    participant JPMorgan as JPMorgan Chase New York
    participant Empfaenger as Empfänger

    Auftraggeber->>DB: USD 50.000 nach New York
    DB->>DB: UETR generieren: 550e8400-...
    DB->>gpiTracker: Status ACTC + Timestamp
    DB->>JPMorgan: pacs.008 mit UETR
    JPMorgan->>gpiTracker: Status ACSP (Processing)
    JPMorgan->>Empfaenger: USD 50.000 gutschreiben
    JPMorgan->>gpiTracker: Status ACCC + Timestamp
    Note over Auftraggeber,gpiTracker: Auftraggeber kann per<br/>Bank-Portal/App Status verfolgen
```

## Häufige Missverständnisse

**„SWIFT gpi ist ein separates Zahlungssystem."** gpi ist eine Schicht von SLAs, Tracking und Standards auf der bestehenden SWIFT-Infrastruktur. Zahlungen laufen weiterhin über Korrespondenzbanken und RTGS.

**„gpi garantiert Ausführung in Minuten."** gpi verbessert Ausführungszeiten erheblich, garantiert aber keine Minutenschnelle — abhängig von RTGS-Öffnungszeiten, Zeitzonen und Compliance-Checks.

## Querverweise

- Voraussetzung: [SWIFT Netzwerk](swift-netzwerk-governance.md), [SWIFT MT-Nachrichten](swift-mt-nachrichten.md)
- Vertiefung: [MX-Nachrichten ISO 20022](mx-nachrichten-iso20022.md), [Korrespondenzbanken vertieft](korrespondenzbanken-vertieft.md)
- Verwandte Themen: [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT gpi Overview](https://www.swift.com/our-solutions/swift-gpi) | SWIFT-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Enhancing Cross-Border Payments (2020)](https://www.bis.org/cpmi/publ/d193.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei Grundprobleme des klassischen SWIFT-Zahlungsverkehrs adressiert gpi?
2. Was ist ein UETR, und wie wird er in der gpi-Transaktionskette verwendet?
3. Was ist SWIFT Go, und welche Zielgruppe adressiert es im Vergleich zu gCCT?
