---
title: "BIS CPMI Red Book: Zahlungsverkehrsstatistiken und PFMI-Rahmenwerk"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPMI — Statistics on Payment, Clearing and Settlement Systems (Red Book, 2023)"
  - "CPMI-IOSCO — Principles for Financial Market Infrastructures (PFMI, April 2012)"
  - "BIS Annual Economic Report 2023"
verwandte_themen:
  - "./target2-salden-politisch.md"
  - "./payment-strategie-banken.md"
  - "../stufe-5-compliance/regulierung-ueberblick.md"
---

# BIS CPMI Red Book: Zahlungsverkehrsstatistiken und PFMI-Rahmenwerk

## Lernziel

> - CPMI-Mandat, Mitgliederstruktur und Red-Book-Aufbau erklären; Turnover Ratio korrekt berechnen.
> - Die 24 PFMI-Prinzipien (2012) strukturell überblicken und kritische Prinzipien für RTGS vs. CCP benennen.
> - Oversight (Zentralbank) von Regulation (Gesetzgeber/Aufsichtsbehörde) konzeptionell abgrenzen.

## Einordnung

Das **CPMI** (Committee on Payments and Market Infrastructures, BIS Basel) ist der einflussreichste Standard-Setting-Body im globalen Zahlungsverkehr. Das **Red Book** ist die wichtigste internationale Statistikquelle. Die **PFMI** (2012) sind de-facto-Weltstandard für Finanzmarktinfrastrukturen — ohne Gesetzeskraft, aber mit globaler Adoption.

## Inhalt

### CPMI und Red Book

- **Gegründet:** 1990 als CPSS (Committee on Payment and Settlement Systems), 2014 in CPMI umbenannt
- **Mitglieder:** 28 Zentralbanken (Fed, EZB, Bundesbank, BoE, BoJ, PBOC u.a.)
- **Red Book:** Jährlich, Vorjahresdaten — Cashless Payments, RTGS-Volumen, Settlement-Incidents, Retail-Payments

**Red Book korrekt lesen:**
- **Payment System Turnover Ratio** = RTGS-Wertvolumen / BIP (TARGET2: ~60–80× p.a. = BIP fließt alle 4–5 Tage durch)
- **Per-Capita-Vergleiche** für Retail-Zahlungen (Anzahl pro Einwohner/Jahr)
- Direktvergleich ohne BIP-Normierung ist methodisch falsch — Methodological Notes beachten

### PFMI-Prinzipien (CPMI-IOSCO, April 2012)

24 Prinzipien für SIPS, CSDs, CCPs und Trade Repositories:

| Kategorie | Kernprinzipien |
|---|---|
| Rechtliche Grundlage & Governance | P1 Rechtliche Basis, P2 Governance |
| Credit/Liquiditätsrisiko | P4 Credit Risk, P5 Collateral, P7 Liquiditätsrisiko |
| Settlement | P8 Settlement-Finalität, P9 Geldabwicklung |
| Operational Risk | P17 Op. Risiko (RTO 2h, RPO 0) |
| Transparenz | P23 Offenlegung, P24 Marktdaten |

**Besonders kritisch für RTGS:**
- **P7 (Liquiditätsrisiko):** Qualifizierte Liquiditätspuffer, tägliche Stresstests
- **P8 (Settlement-Finalität):** Unbedingte Finalität ab definiertem Zeitpunkt
- **P17 (Op. Risiko):** Recovery-Time-Objective 2 Stunden, RPO 0

### Oversight vs. Regulation

| Merkmal | Oversight (Zentralbank) | Regulation (Gesetzgeber/BaFin) |
|---|---|---|
| Rechtsgrundlage | Informales Mandat | Verbindliche Rechtsnormen |
| Instrumente | Monitoring, moral suasion | Lizenzierung, Sanktionen |
| Bindungswirkung | Empfehlungen | Rechtsakt |
| Beispiel | Bundesbank → TARGET2 | BaFin → ZAG-Zulassung |

In der EU überschneiden sich EZB-Oversight (TARGET2) und EBA/BaFin-Regulation (PSD2, ZAG) — PFMI werden in EMIR (CCPs) und nationalen Gesetzen verankert.

## Ablauf / Prozess

```mermaid
graph TB
    BIS[BIS Basel] --> CPMI[CPMI — 28 Zentralbanken]
    BIS --> Hub[BIS Innovation Hub]
    CPMI --> PFMI[PFMI-Prinzipien 2012\nCPMI-IOSCO]
    CPMI --> RedBook[Red Book — Jährliche Statistik]
    PFMI -->|Standard-Adoption| BB[Bundesbank Oversight TARGET2]
    PFMI -->|Standard-Adoption| ECB[EZB Oversight EURO1]
    PFMI -->|EMIR-Umsetzung| EBA[EBA/BaFin Regulation]
    BB -->|Oversight| TARGET2[TARGET2 RTGS]
    EBA -->|Regulation| TARGET2

    style PFMI fill:#FFD700
    style BIS fill:#4169E1,color:#fff
```

## Häufige Missverständnisse

**„PFMI-Empfehlungen sind verbindliches Recht."** CPMI-Dokumente sind technische Standards ohne Rechtswirkung — Bindungswirkung entsteht erst durch nationale Umsetzung (EMIR, ZAG, nationale Gesetze).

**„Red-Book-Daten sind direkt international vergleichbar."** Unterschiedliche Länderdefinitionen und Meldesysteme limitieren Direktvergleiche. Immer BIP-Normierung (Turnover Ratio) und Methodological Notes beachten.

## Querverweise

- Voraussetzung: [TARGET2-Salden](./target2-salden-politisch.md)
- Verwandte Themen: [Payment-Strategie von Banken](./payment-strategie-banken.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI Red Book 2023](https://www.bis.org/cpmi/publ/d247.htm) | Statistik / Offiziell | ⭐⭐⭐⭐⭐ |
| [CPMI-IOSCO PFMI (April 2012)](https://www.bis.org/cpmi/publ/d101a.pdf) | Standard-Dokument | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Wie berechnet man die Payment System Turnover Ratio aus dem Red Book, und welchen typischen Wert zeigt TARGET2? Welche methodischen Einschränkungen bestehen?
2. Erkläre den Unterschied zwischen Oversight (Bundesbank) und Regulation (BaFin) in Bezug auf TARGET2 — welche konkreten Instrumente hat jede Institution?
3. Welche PFMI-Prinzipien sind für ein RTGS besonders kritisch, und warum sind CCP-spezifische Prinzipien (Margin, Default-Management) für RTGS kaum relevant?
