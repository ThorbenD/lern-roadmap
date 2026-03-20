---
title: "Clearing vs. Settlement"
stufe: 1
kategorie: "Grundlagen Zahlungsinfrastruktur"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Die Begriffe Clearing und Settlement präzise definieren und voneinander abgrenzen können.
> - Das Konzept der Settlement-Finalität und seine rechtliche Grundlage (EU-Finalitätsrichtlinie) erklären können.
> - Pre-Settlement-Risiko und Settlement-Risiko (Principal Risk) unterscheiden und einordnen.
> - Den zeitlichen Ablauf vom Clearing über Nettopositionen bis zum Settlement in Zentralbankgeld nachvollziehen können.

## Einordnung

Clearing und Settlement sind zwei der grundlegendsten Konzepte im Zahlungsverkehr — und gleichzeitig die am häufigsten verwechselten. Das präzise Verständnis beider Begriffe ist Voraussetzung für alle weiterführenden Themen, von RTGS-Systemen bis zum Risikomanagement.

## Inhalt

### Clearing — Definition und Prozess

**Clearing** umfasst alle Prozesse **vor** dem finalen Settlement. Das Clearing ist der Prozess der:
1. **Weiterleitung und Austausch** von Zahlungsaufträgen zwischen Finanzinstituten
2. **Validierung** der Zahlungsnachrichten (Vollständigkeit, Format, Sicherheit)
3. **Abgleich** von Soll- und Haben-Positionen
4. **Berechnung von Nettopositionen** (bei Netting-Systemen)
5. **Vorbereitung** des Settlements

**Clearing-Infrastrukturen:**
- STEP2 (EBA Clearing): SEPA-Massenzahlungen
- EURO1 (EBA Clearing): Euro-Großbetragszahlungen mit Netting
- EMZ (Deutsche Bundesbank): nationales SEPA-Clearing
- Visa/Mastercard Interchange Network: Kartenclearing

**Wer betreibt Clearing?**
Clearing House (Clearinghaus): zentrales Institut, das den Nachrichtenaustausch und die Nettopositions-Berechnung übernimmt. Kann privat (EBA Clearing) oder öffentlich (Bundesbank) sein.

**Zeitpunkt:** Clearing findet laufend statt — während der Verarbeitungszyklen eines Clearinghauses oder in Echtzeit bei RTGS-Systemen.

### Settlement — Definition und Prozess

**Settlement** ist die **endgültige, unwiderrufliche Übertragung von Werten** (in der Regel Zentralbankgeld) zur Erfüllung einer Zahlungsverpflichtung.

**Schlüsseleigenschaften des Settlements:**
1. **Finalität:** Nach dem Settlement kann die Zahlung nicht mehr rückgängig gemacht werden (unter normalen Umständen).
2. **Zentralbankgeld:** Großbetragsysystems setteln in Zentralbankgeld (höchste Sicherheitsstufe).
3. **Unwiderruflichkeit:** Auch bei Insolvenz des Zahlenden bleibt das Settlement aufrecht (geschützt durch Finalitätsrichtlinie).

**Settlement-Systeme:**
- TARGET2/T2: RTGS für Euro-Großbeträge
- Fedwire: RTGS für USD
- CHAPS: RTGS für GBP

**Zeitpunkt:** Settlement erfolgt entweder sofort (RTGS) oder zu bestimmten Settlementzeitpunkten (DNS-Systeme, z.B. EURO1 am Ende des Tages).

### Die Zeitlücke zwischen Clearing und Settlement als Risikoquelle

In Deferred Net Settlement (DNS)-Systemen besteht eine zeitliche Lücke zwischen:
- **Clearing-Zeitpunkt:** Austausch der Nachrichten, Berechnung der Nettopositionen
- **Settlement-Zeitpunkt:** Tatsächliche Buchung in Zentralbankgeld

In dieser Lücke entstehen Risiken:

**Pre-Settlement-Risiko (Replacement Cost Risk):**
Das Risiko, dass ein Gegenpart **vor** dem Settlement ausfällt, nachdem ein Vertrag abgeschlossen wurde. Die ausfalende Partei muss durch eine neue Transaktion zum dann geltenden Marktpreis ersetzt werden. Kosten = Differenz zwischen ursprünglichem und neuem Kurs/Preis.

*Beispiel:* Bank A hat im Interbankenmarkt einen Devisenvertrag mit Bank B abgeschlossen. Bank B fällt aus, bevor die Zahlung erfolgt. Bank A muss den Vertrag teurer neu abschließen → Replacement Cost Risk.

**Settlement-Risiko (Principal Risk):**
Das schwerwiegendere Risiko: Eine Seite hat die Zahlung bereits geleistet, die andere Seite fällt aber aus, bevor sie ihre Seite erfüllt. Der **volle Transaktionsbetrag** (Principal) ist in Gefahr.

*Beispiel Herstatt (1974):* Deutsche Mark-Seite der FX-Transaktion wurde abgewickelt. Herstatt-Bank wurde dann geschlossen, bevor die USD-Seite gezahlt wurde. US-Counterparties verloren den vollen USD-Betrag.

### Settlement-Finalität und rechtliche Grundlage

**Settlement-Finalität** ist der Zeitpunkt, ab dem eine Zahlung rechtlich unwiderruflich ist — auch im Fall einer Insolvenz des Zahlenden.

**EU-Finalitätsrichtlinie (98/26/EG):**
Diese Richtlinie schützt Settlement-Finalität in Zahlungs- und Wertpapierabwicklungssystemen gegen das allgemeine Insolvenzrecht:

- **Artikel 3:** Zahlungsaufträge, die in ein designiertes System eingebracht wurden, sind wirksam und für Dritte verbindlich, auch wenn gegen den Einbringer Insolvenzverfahren eingeleitet werden.
- **Artikel 5:** Zahlungsaufträge sind endgültig unwiderruflich, sobald sie in das System eingebracht wurden (spätestens mit Beginn des Tages des Insolvenzverfahrens).
- **Designiertes System:** Systeme wie TARGET2 müssen als "designated system" anerkannt sein und dies melden.

**Bedeutung:** Ohne Finalitätsschutz könnte ein Insolvenzverwalter eines Bankrotteurs alle am Tag der Insolvenz eingehenden Zahlungen zurückfordern — was zu Kettenausfällen im gesamten System führen könnte.

### Clearing vs. Settlement — Zusammenfassung

| Aspekt | Clearing | Settlement |
|---|---|---|
| Zeitpunkt | Laufend/Zyklisch | Diskret/Endgültig |
| Inhalt | Nachrichtenaustausch, Netting | Übertragung von Zentralbankgeld |
| Reversibilität | Grundsätzlich reversibel vor Settlement | Irreversibel (Finalität) |
| Infrastruktur | STEP2, EURO1, EMZ | TARGET2/T2, Fedwire |
| Risiko | Pre-Settlement-Risiko | Principal Risk |
| Rechtsbasis | Vertraglich | Finalitätsrichtlinie |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BA as Bank A
    participant CL as Clearinghaus (STEP2/EURO1)
    participant TARGET as TARGET2/T2 (Settlement)
    participant BB as Bank B

    Note over BA,BB: Phase 1: CLEARING

    BA->>CL: Zahlungsauftrag Nr. 1: +100 EUR an B
    BB->>CL: Zahlungsauftrag Nr. 2: +80 EUR an A
    BB->>CL: Zahlungsauftrag Nr. 3: +40 EUR an A

    Note over CL: Netting:<br/>A → B: 100 EUR<br/>B → A: 120 EUR<br/>Nettobetrag: B zahlt A 20 EUR

    CL->>TARGET: Settlement-Instruktion:<br/>A erhält netto 20 EUR

    Note over BA,BB: Phase 2: SETTLEMENT IN ZENTRALBANKGELD

    TARGET->>BA: Gutschrift 20 EUR (ZBG)
    TARGET->>BB: Belastung 20 EUR (ZBG)

    Note over TARGET: Settlement FINAL und UNWIDERRUFLICH<br/>Geschützt durch EU-Finalitätsrichtlinie
```

## Häufige Missverständnisse

**1. "Clearing und Settlement sind dasselbe"**
Sie sind fundamental verschieden. Clearing ist die Informationsverarbeitung und Vorbereitung; Settlement ist der finale Transfer in Zentralbankgeld. SWIFT-Nachrichten gehören zum Clearing; die Buchung in TARGET2 ist das Settlement.

**2. "SWIFT macht das Settlement"**
SWIFT ist ein Nachrichtenübermittlungssystem — es ist Teil des Clearing-Prozesses. Das eigentliche Settlement erfolgt über Zentralbankkonten (TARGET2, Fedwire etc.) oder Nostro-Konten.

**3. "Eine Zahlung ist endgültig, sobald der Empfänger eine Bestätigung erhält"**
Rechtlich ist eine Zahlung erst dann endgültig abgewickelt, wenn das Settlement in Zentralbankgeld erfolgt ist und die Finalitätsrichtlinie greift. Bestätigungen können vor dem eigentlichen Settlement versandt werden.

**4. "Das Settlement-Risiko ist bei modernen Zahlungssystemen kein Thema mehr"**
Im Euro-Bereich ist das Risiko durch RTGS und Finalitätsrichtlinie stark reduziert. Im FX-Bereich (Herstatt-Risiko) besteht es aber weiterhin für Nicht-CLS-Währungen. Auch bei DNS-Systemen wie EURO1 besteht intraday Pre-Settlement-Risiko.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Gross vs. Net Settlement](gross-vs-net-settlement.md), [RTGS-Grundlagen](rtgs-grundlagen.md)
- Verwandte Themen: [STEP2 und EURO1](../stufe-2-inland/step2-euro1.md), [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EU-Finalitätsrichtlinie 98/26/EG](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:31998L0026) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Glossary of terms](https://www.bis.org/cpmi/publ/d00b.htm) | Offizielles Glossar | ⭐⭐⭐⭐⭐ |
| [BIS PFMIs — Principle 8: Settlement Finality](https://www.bis.org/cpmi/publ/d101a.htm) | Regulierungsstandard | ⭐⭐⭐⭐⭐ |
| [EZB: TARGET2 Leitlinie EZB/2012/27](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012O0027) | EZB-Regulierung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Definieren Sie Clearing und Settlement und nennen Sie je zwei Beispiele für Clearing-Infrastruktur und Settlement-Infrastruktur.
2. Was versteht man unter dem "Principal Risk" (Settlement-Risiko) und wie unterscheidet es sich vom Pre-Settlement-Risiko?
3. Erklären Sie die Bedeutung der EU-Finalitätsrichtlinie 98/26/EG für die Stabilität von Zahlungssystemen.
4. Warum ist die Zeitlücke zwischen Clearing und Settlement bei DNS-Systemen eine Risikoquelle?
5. Wann ist eine Zahlung in TARGET2 endgültig und rechtlich unwiderruflich?
