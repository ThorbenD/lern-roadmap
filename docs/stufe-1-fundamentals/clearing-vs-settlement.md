---
title: "Clearing vs. Settlement"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "EU-Finalitätsrichtlinie 98/26/EG"
  - "BIS CPMI: Glossary of terms used in payments and settlement systems (2003)"
  - "EZB: TARGET2 User Detailed Functional Specifications"
verwandte_themen:
  - "gross-vs-net-settlement.md"
  - "rtgs-grundlagen.md"
  - "giralgeld-vs-zentralbankgeld.md"
---

# Clearing vs. Settlement

## Lernziel

> - Clearing und Settlement präzise definieren und voneinander abgrenzen.
> - Settlement-Finalität und ihre rechtliche Grundlage (EU-Finalitätsrichtlinie) erklären.
> - Pre-Settlement-Risiko und Settlement-Risiko (Principal Risk) unterscheiden.

## Einordnung

Clearing und Settlement sind die am häufigsten verwechselten Konzepte im Zahlungsverkehr. Ihre präzise Unterscheidung ist Voraussetzung für alle Themen von RTGS bis Risikomanagement.

## Inhalt

| Aspekt | **Clearing** | **Settlement** |
|---|---|---|
| Definition | Alle Prozesse **vor** dem finalen Transfer | **Endgültige, unwiderrufliche** Wertübertragung |
| Inhalt | Austausch, Validierung, Netting, Vorbereitung | Buchung in Zentralbankgeld |
| Reversibilität | Grundsätzlich reversibel | Irreversibel (Finalität) |
| Infrastruktur | STEP2, EURO1, EMZ | TARGET2/T2, Fedwire |
| Risiko | Pre-Settlement-Risiko | Principal Risk |

### Risiken in der Zeitlücke (DNS-Systeme)

**Pre-Settlement-Risiko (Replacement Cost Risk):** Gegenpart fällt aus **bevor** gezahlt wird. Kosten = Differenz zum Ersatzkurs.

**Settlement-Risiko (Principal Risk):** Eine Seite hat bereits gezahlt, die andere fällt danach aus → **voller Betrag gefährdet**. Historisches Beispiel: Herstatt-Kollaps 1974.

### Settlement-Finalität und EU-Finalitätsrichtlinie (98/26/EG)

Die Richtlinie schützt Settlement-Finalität gegen Insolvenzrecht:
- **Art. 3:** Zahlungsaufträge in designierten Systemen bleiben wirksam, auch bei Insolvenz des Einbringers
- **Art. 5:** Aufträge sind unwiderruflich, sobald sie ins System eingebracht wurden
- **Ohne diesen Schutz:** Insolvenzverwalter könnten alle Zahlungen des Insolvenztagstages zurückfordern → Kettenausfälle

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Bank A
    participant CL as Clearinghaus (STEP2/EURO1)
    participant TARGET as TARGET2/T2 (Settlement)
    participant BB as Bank B

    Note over BA,BB: Phase 1: CLEARING
    BA->>CL: Zahlung: +100 EUR an B
    BB->>CL: Zahlung: +80 EUR an A
    BB->>CL: Zahlung: +40 EUR an A
    Note over CL: Netting:<br/>B zahlt A netto 20 EUR

    CL->>TARGET: Settlement-Instruktion

    Note over BA,BB: Phase 2: SETTLEMENT IN ZENTRALBANKGELD
    TARGET->>BA: Gutschrift 20 EUR (ZBG)
    TARGET->>BB: Belastung 20 EUR (ZBG)
    Note over TARGET: FINAL und UNWIDERRUFLICH<br/>EU-Finalitätsrichtlinie
```

## Häufige Missverständnisse

**„SWIFT macht das Settlement."**
SWIFT ist ein Nachrichtenübermittlungssystem — Teil des Clearing-Prozesses. Das Settlement erfolgt über Zentralbankkonten (TARGET2/T2, Fedwire).

**„Eine Zahlung ist endgültig, sobald der Empfänger eine Bestätigung erhält."**
Rechtlich final ist eine Zahlung erst nach dem Settlement in Zentralbankgeld unter dem Schutz der Finalitätsrichtlinie.

## Querverweise

- Vertiefung: [Gross vs. Net Settlement](gross-vs-net-settlement.md), [RTGS-Grundlagen](rtgs-grundlagen.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU-Finalitätsrichtlinie 98/26/EG](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:31998L0026) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [BIS PFMIs — Principle 8: Settlement Finality](https://www.bis.org/cpmi/publ/d101a.htm) | Regulierungsstandard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Definieren Sie Clearing und Settlement — nennen Sie je zwei Beispiele für Clearing- und Settlement-Infrastruktur.
2. Was versteht man unter „Principal Risk" und wie unterscheidet es sich vom Pre-Settlement-Risiko?
3. Erklären Sie die Bedeutung der EU-Finalitätsrichtlinie 98/26/EG für die Stabilität von Zahlungssystemen.
