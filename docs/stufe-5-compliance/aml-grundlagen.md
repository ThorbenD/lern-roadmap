---
title: "AML-Grundlagen — Anti-Money Laundering"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "FATF: International Standards on Combating Money Laundering (2012, updated 2023)"
  - "EU AML-Richtlinien (AMLD4, AMLD5, AMLD6)"
  - "GwG — Geldwäschegesetz (Deutschland)"
verwandte_themen:
  - "kyc-cdd-edd.md"
  - "verdachtsmeldungen.md"
  - "sanktionslisten-screening.md"
  - "../stufe-4-international/sanktionspruefung-azv.md"
---

# AML-Grundlagen — Anti-Money Laundering

## Lernziel

> - Drei-Phasen-Kreislauf (Placement, Layering, Integration) beschreiben.
> - FATF-Rahmen und EU-AML-Richtlinien einordnen.
> - Risikobasierter Ansatz (RBA) und GwG-Sorgfaltspflichten (CDD/SDD/EDD) kennen.

## Einordnung

GwG setzt EU-Richtlinien um und enthält weitreichende Pflichten für Banken, Zahlungsinstitute und andere Verpflichtete. FATF-Grundlagen sind Voraussetzung für alle nachfolgenden AML-Themen.

## Inhalt

### Drei Phasen der Geldwäsche

| Phase | Ziel | Typische Methoden |
|---|---|---|
| **Placement** | Bargeld einschleusen | Structuring (Smurfing), Bargeldeinzahlungen, Cash-intensive Unternehmen |
| **Layering** | Herkunft verschleiern | Mehrfache Überweisungen durch Offshore-Länder, Scheingeschäfte |
| **Integration** | Sauberes Geld reinvestieren | Immobilienkauf, Unternehmensgründungen, Luxusgüter |

### FATF und EU-Richtlinien

**FATF (1989):** 40 Empfehlungen als internationaler AML/CFT-Standard. Wichtig für Zahlungsverkehr:
- Empfehlung 10: CDD
- Empfehlung 16: Travel Rule (Wire Transfers)
- Empfehlung 20: Suspicious Transaction Reporting

**EU AML-Richtlinien:**

| Richtlinie | Wichtigste Neuerungen |
|---|---|
| AMLD4 (2015) | Beneficial Owner Register, Risk Assessment |
| AMLD5 (2018) | Kryptowährungen, öffentliches BO-Register |
| AMLD6 (2021) | Erweiterung Vortaten, strafrechtliche Harmonisierung |
| **AMLA (2024)** | Neue EU-Aufsichtsbehörde (Sitz Frankfurt), direkte Verordnung (AMLR) |

### Risikobasierter Ansatz — Sorgfaltsstufen

| Stufe | Voraussetzung | Intensität |
|---|---|---|
| **SDD** (§ 14 GwG) | Nachweislich niedriges Risiko | Vereinfacht |
| **CDD** (§ 10 GwG) | Normales Risiko | Standard |
| **EDD** (§ 15 GwG) | Erhöhtes Risiko (PEP, Hochrisikoland) | Verstärkt + Seniormanagement |

**Travel Rule (FATF Emp. 16):** Bei Überweisungen >1.000 EUR müssen Auftraggeber- und Begünstigtendaten die gesamte Zahlungskette begleiten (EU: TFR 2015/847, aktualisiert 2023/1113).

## Ablauf / Prozess

```mermaid
graph TD
    A[Neuer Kunde] --> B[Identifizierung<br/>§ 11 GwG]
    B --> C[Beneficial Owner<br/>§ 13 GwG]
    C --> D[Risikoklassifizierung]

    D --> E{Risikoklasse?}
    E -- Niedrig --> F[SDD: Vereinfachte<br/>Sorgfaltspflichten]
    E -- Normal --> G[CDD: Allgemeine<br/>Sorgfaltspflichten]
    E -- Hoch / PEP --> H[EDD: Verstärkte<br/>Sorgfaltspflichten]

    F --> I[Laufende Transaktions-<br/>überwachung]
    G --> I
    H --> I

    I --> J{Verdächtiger Sachverhalt?}
    J -- Ja --> K[Interne Meldung<br/>an Geldwäschebeauftragten]
    J -- Nein --> L[Weiter überwachen]
    K --> M[Verdachtsmeldung an FIU<br/>über goAML]
```

## Häufige Missverständnisse

**„AML und Sanktionsscreening sind dasselbe."** AML (GwG) bekämpft Geldwäsche → Meldung an FIU. Sanktionsscreening (OFAC, EU-Sanktionen) blockiert Transaktionen mit sanktionierten Parteien → Einfrierung + Meldung an BaFin/OFAC. Getrennte Rechtsgrundlagen, Meldestellen, Konsequenzen.

**„Meldepflicht greift nur bei sicherem Nachweis von Geldwäsche."** § 43 GwG verpflichtet zur Meldung bei Verdacht — nicht bei Nachweis. Im Zweifelsfall ist zu melden.

## Querverweise

- Voraussetzung: [Sanktionsprüfung AZV](../stufe-4-international/sanktionspruefung-azv.md)
- Vertiefung: [KYC/CDD/EDD](kyc-cdd-edd.md), [Verdachtsmeldungen](verdachtsmeldungen.md)
- Verwandte Themen: [ZAG und BaFin-Lizenztypen](zag-bafin-lizenztypen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [FATF: International Standards (2012)](https://www.fatf-gafi.org/en/topics/fatf-recommendations.html) | Internationaler Standard | ⭐⭐⭐⭐⭐ |
| [GwG — Geldwäschegesetz](https://www.gesetze-im-internet.de/gwg_2017/) | Deutsches Recht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Beschreiben Sie die drei Phasen der Geldwäsche mit je einem konkreten Beispiel.
2. Was ist der risikobasierte Ansatz im AML, und wie unterscheiden sich CDD, SDD und EDD?
3. Was regelt die Travel Rule (FATF Empfehlung 16), und ab welchem Betrag gilt sie in der EU?
