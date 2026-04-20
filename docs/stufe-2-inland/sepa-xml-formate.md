---
title: "SEPA-XML-Formate"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC Implementation Guidelines for SCT (pain.001)"
  - "ISO 20022 Message Catalogue"
  - "EPC SEPA Data Requirements"
verwandte_themen:
  - "iso20022-grundprinzipien.md"
  - "ueberweisung-dauerauftrag.md"
  - "../stufe-4-international/mx-nachrichten-iso20022.md"
---

# SEPA-XML-Formate

## Lernziel

> - pain.001, pain.008, pacs.008 und camt-Nachrichten benennen und Verwendungszweck erläutern.
> - Aufbau einer pain.001 mit Pflicht-Elementen erklären.
> - Unterschiede zwischen camt.052, camt.053 und camt.054 kennen.

## Einordnung

Alle SEPA-Zahlungen basieren auf **ISO 20022 XML**. pain-Nachrichten gehen vom Kunden zur Bank; pacs-Nachrichten laufen zwischen Banken über das Clearinghaus; camt-Nachrichten sind Kontoberichte.

## Inhalt

### Nachrichtenfluss

```mermaid
graph TD
    K[Kunde / ERP] -->|pain.001| AB[Auftraggeber-Bank]
    AB -->|pacs.008| CH[Clearinghaus STEP2]
    CH -->|pacs.008| EB[Empfänger-Bank]
    EB -->|camt.054| E[Empfänger — Buchungsbenachrichtigung]
    AB -->|camt.053| K2[Auftraggeber — Kontoauszug]
```

### pain.001 — Struktur und Pflicht-Elemente

```xml
<Document>
  <CstmrCdtTrfInitn>
    <GrpHdr>
      <MsgId/>         <!-- eindeutige Nachrichten-ID (Pflicht) -->
      <NbOfTxs/>       <!-- Anzahl Transaktionen (Pflicht) -->
      <CtrlSum/>       <!-- Gesamtbetrag Prüfsumme (Pflicht) -->
    </GrpHdr>
    <PmtInf>
      <DbtrAcct><IBAN/></DbtrAcct>    <!-- Auftraggeber-IBAN -->
      <CdtTrfTxInf>
        <EndToEndId/>                 <!-- End-to-End-Referenz (Pflicht) -->
        <InstdAmt Ccy="EUR"/>         <!-- Betrag + Währung -->
        <CdtrAcct><IBAN/></CdtrAcct>  <!-- Empfänger-IBAN -->
        <RmtInf><Ustrd/></RmtInf>     <!-- Verwendungszweck, max. 140 Zeichen -->
      </CdtTrfTxInf>
    </PmtInf>
  </CstmrCdtTrfInitn>
</Document>
```

**pain.008** ist das Pendant für Lastschriften — enthält zusätzlich Mandat-Referenz, CI und Fälligkeitsdatum.

### camt-Nachrichten — Vergleich

| Nachricht | Typ | Häufigkeit | Verwendung |
|---|---|---|---|
| **camt.052** | Intraday-Bericht | Mehrmals täglich | Cash Management, Liquiditätsplanung |
| **camt.053** | Kontoauszug | Täglich (End-of-Day) | Buchführung, GDPdU-konform |
| **camt.054** | Buchungsbenachrichtigung | Sofort nach Buchung | Echtzeit-Treasury-Alerts |

camt.053 ersetzt das frühere SWIFT MT940 im SEPA-Kontext und enthält Opening/Closing Balance.

### Validierungsebenen

1. **XML-Wohlgeformtheit** (Syntax korrekt)
2. **Schema-Validierung** (XSD: Pflichtfelder, Datentypen)
3. **Business-Validierung** (EPC-Regeln: Betragslimits, SWIFT-Zeichensatz)
4. **IBAN-Validierung** (Modulo-97-Prüfziffer korrekt)

## Häufige Missverständnisse

**„pain.001 geht direkt ans Clearinghaus."** pain.001 ist eine Kundennachricht an die eigene Bank. Die Bank konvertiert intern zu pacs.008 für den Interbank-Austausch über das Clearinghaus.

**„camt.052 und camt.053 enthalten dieselben Informationen."** camt.052 ist vorläufig (Intraday, mit vorgemerkten Buchungen); camt.053 ist final (End-of-Day) und GDPdU-relevant für steuerliche Zwecke.

## Querverweise

- Voraussetzung: [ISO 20022 Grundprinzipien](iso20022-grundprinzipien.md), [SEPA-Überweisung](ueberweisung-dauerauftrag.md)
- Vertiefung: [MX-Nachrichten ISO 20022](../stufe-4-international/mx-nachrichten-iso20022.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](../stufe-4-international/swift-mt-nachrichten.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC: SEPA Implementation Guidelines](https://www.europeanpaymentscouncil.eu/document-library/implementation-guidelines) | EPC-Standard | ⭐⭐⭐⭐⭐ |
| [ISO 20022 Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Standard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen pain-Nachrichten und pacs-Nachrichten im ISO-20022-Kontext?
2. Welche drei Hauptelemente enthält eine pain.001 (GrpHdr, PmtInf, CdtTrfTxInf), und was steht jeweils darin?
3. Was enthält ein camt.053, und warum ist er für steuerliche Zwecke (GDPdU) relevant?
