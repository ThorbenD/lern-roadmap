---
title: "SEPA-XML-Formate"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Die wichtigsten ISO 20022 SEPA-Nachrichtenformate (pain, camt) benennen und ihren Verwendungszweck erläutern.
> - Den Aufbau einer pain.001-Nachricht mit den wichtigsten XML-Elementen erklären können.
> - Die Unterschiede zwischen camt.052, camt.053 und camt.054 kennen.
> - Die Validierungsregeln und Schema-Versionen einordnen können.

## Einordnung

Alle SEPA-Zahlungen basieren auf ISO 20022 XML-Nachrichten. Das Verständnis dieser Formate ist für alle, die in der Zahlungsverkehrs-IT, im Cash Management oder in der Compliance arbeiten, unerlässlich. SEPA-XML ist heute der Standard für die Kundenschnittstelle (pain) und den Kontoauszug (camt).

## Inhalt

### ISO 20022 als Basis

Alle SEPA-Zahlungsnachrichten basieren auf dem **ISO 20022-Standard**. Die Nachrichten sind in **XML** kodiert und folgen definierten **XSD-Schemas** (XML Schema Definitions).

**ISO 20022 Nachrichtenklassen für Zahlungsverkehr:**
- **pain:** Payments Initiation (Kundennachrichten an Bank)
- **pacs:** Payments Clearing and Settlement (Interbank-Nachrichten)
- **camt:** Cash Management (Kontoauszüge, Berichte)
- **acmt:** Account Management

### pain-Nachrichten — Zahlungsinitiierung

**pain.001 — CustomerCreditTransferInitiation:**

Die pain.001 ist die wichtigste SEPA-Nachricht aus Kundensicht: Sie übermittelt Überweisungsaufträge vom Kunden an seine Bank (oder aus einem ERP-System).

**Grundstruktur einer pain.001:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.09">
  <CstmrCdtTrfInitn>
    <GrpHdr>                    <!-- Group Header: Metadaten zur Datei -->
      <MsgId>MSG20240115001</MsgId>
      <CreDtTm>2024-01-15T09:00:00</CreDtTm>
      <NbOfTxs>3</NbOfTxs>      <!-- Anzahl Transaktionen -->
      <CtrlSum>2500.00</CtrlSum> <!-- Gesamtbetrag Prüfsumme -->
      <InitgPty>
        <Nm>Max Mustermann GmbH</Nm>
      </InitgPty>
    </GrpHdr>
    <PmtInf>                    <!-- Payment Information: Gemeinsame Parameter -->
      <PmtInfId>PMTINF001</PmtInfId>
      <PmtMtd>TRF</PmtMtd>      <!-- Transfer Method -->
      <ReqdExctnDt>             <!-- Gewünschtes Ausführungsdatum -->
        <Dt>2024-01-16</Dt>
      </ReqdExctnDt>
      <Dbtr>                    <!-- Auftraggeber -->
        <Nm>Max Mustermann GmbH</Nm>
      </Dbtr>
      <DbtrAcct>                <!-- Auftraggeber-Konto -->
        <Id><IBAN>DE89370400440532013000</IBAN></Id>
      </DbtrAcct>
      <DbtrAgt>                 <!-- Auftraggeber-Bank -->
        <FinInstnId><BICFI>COBADEFFXXX</BICFI></FinInstnId>
      </DbtrAgt>
      <CdtTrfTxInf>             <!-- Credit Transfer Transaction Info: Einzeltransaktion -->
        <PmtId>
          <EndToEndId>E2E-REF-20240115-001</EndToEndId>
        </PmtId>
        <Amt>
          <InstdAmt Ccy="EUR">1000.00</InstdAmt>
        </Amt>
        <CdtrAgt>               <!-- Empfänger-Bank -->
          <FinInstnId><BICFI>DEUTDEDBXXX</BICFI></FinInstnId>
        </CdtrAgt>
        <Cdtr>                  <!-- Empfänger -->
          <Nm>Lieferant AG</Nm>
        </Cdtr>
        <CdtrAcct>              <!-- Empfänger-Konto -->
          <Id><IBAN>DE21700519950000071689</IBAN></Id>
        </CdtrAcct>
        <RmtInf>                <!-- Verwendungszweck -->
          <Ustrd>Rechnung 2024-100</Ustrd>
        </RmtInf>
      </CdtTrfTxInf>
    </PmtInf>
  </CstmrCdtTrfInitn>
</Document>
```

**Wichtige XML-Elemente:**
| Element | Beschreibung | Pflicht |
|---|---|---|
| `GrpHdr/MsgId` | Eindeutige Nachrichten-ID | Ja |
| `GrpHdr/NbOfTxs` | Anzahl aller Transaktionen | Ja |
| `GrpHdr/CtrlSum` | Gesamtbetrag (Prüfsumme) | Ja |
| `PmtInf/PmtMtd` | TRF (Transfer) oder DD (Direct Debit) | Ja |
| `PmtInf/Dbtr/Nm` | Name des Auftraggebers | Ja |
| `DbtrAcct/IBAN` | IBAN des Auftraggebers | Ja |
| `CdtTrfTxInf/EndToEndId` | End-to-End-Referenz (bleibt durch gesamte Kette) | Ja |
| `Amt/InstdAmt@Ccy` | Betrag mit Währung | Ja |
| `Cdtr/Nm` | Name des Empfängers | Ja |
| `CdtrAcct/IBAN` | IBAN des Empfängers | Ja |
| `RmtInf/Ustrd` | Verwendungszweck (unstrukturiert, max. 140 Zeichen) | Nein |

**pain.008 — CustomerDirectDebitInitiation:**
Pendant zu pain.001, aber für Lastschriften. Enthält zusätzlich Mandat-Daten (Mandat-Referenz, CI, Datum).

### camt-Nachrichten — Kontoauszüge und Berichte

**camt.052 — BankToCustomerAccountReport (Intraday-Auszug):**
- Intraday-Kontobericht, mehrmals täglich abrufbar
- Enthält vorgemerkte Buchungen und bereits gebuchte Transaktionen
- Kein offizieller Kontoauszug; für Cash-Management-Zwecke (Liquiditätsplanung)
- Ergänzt camt.053 um Echtzeit-Information

**camt.053 — BankToCustomerStatement (End-of-Day-Kontoauszug):**
- Offizieller Kontoauszug, täglich nach Buchungsschluss
- Enthält alle abgeschlossenen Buchungen des Tages
- Enthält Opening/Closing Balance
- GDPdU-konform für steuerliche Zwecke
- Ersetzt das frühere SWIFT MT940 im SEPA-Bereich

**camt.054 — BankToCustomerDebitCreditNotification:**
- Benachrichtigung über eine einzelne Soll- oder Habenposition
- Wird sofort nach der Buchung versandt
- Nützlich für Echtzeit-Alerts im Treasury

**Vergleich camt-Nachrichten:**
| Nachricht | Typ | Häufigkeit | Verwendung |
|---|---|---|---|
| camt.052 | Intraday-Bericht | Mehrmals täglich | Cash Management |
| camt.053 | Kontoauszug | Täglich (End-of-Day) | Buchführung, GDPdU |
| camt.054 | Buchungsbenachrichtigung | Sofort nach Buchung | Echtzeit-Alerts |

### Schema-Versionen und Validierung

**Schema-Versionen:**
ISO 20022 Nachrichten haben Versionsnummern im Namespace-URI:
- `pain.001.001.09` = pain.001, Version 9
- `camt.053.001.08` = camt.053, Version 8

Die EPC schreibt in ihren Implementation Guidelines vor, welche Schemaversionen für SEPA-Zahlungen zu verwenden sind. Veraltete Versionen werden nach Migrationsfristen nicht mehr akzeptiert.

**Validierungsebenen:**
1. **XML-Wohlgeformtheit:** Syntaktisch korrektes XML
2. **Schema-Validierung:** Pflichtfelder vorhanden, Datentypen korrekt (XSD-Validierung)
3. **Business-Validierung:** EPC-spezifische Regeln (z.B. Betragslimits, Zeichensatz-Regeln)
4. **IBAN-Validierung:** Modulo-97-Prüfziffer korrekt

**Zeichensatz:**
ISO 20022 unterstützt UTF-8 und Latin-Zeichen. Für SEPA-Massenzahlungen: SWIFT Character Set (begrenzte Zeichen: A-Z, a-z, 0-9, Leerzeichen, Sonderzeichen). Nicht alle Unicode-Zeichen sind für alle SEPA-Kontexte zulässig.

## Häufige Missverständnisse

**1. "Eine pain.001 wird direkt an das Clearinghaus gesendet"**
Die pain.001 ist eine Kundennachricht an die eigene Bank. Die Bank konvertiert die Informationen intern in eine pacs.008-Interbank-Nachricht, die dann ans Clearinghaus geht.

**2. "camt.053 und camt.052 enthalten die gleichen Informationen"**
camt.052 ist ein Intraday-Bericht mit vorläufigen und gebuchten Positionen. camt.053 ist der offizielle End-of-Day-Kontoauszug mit finalen Buchungen und ist der GDPdU-relevante Nachweis.

**3. "Das Versionsnummer-Schema zeigt Generationen: v9 ist besser als v1"**
Versionsnummern in ISO 20022 zeigen Revisionen des Schemas. Höhere Versionen haben mehr Felder oder kleinere Korrekturen. Kompatibilität ist begrenzt.

## Querverweise

- Voraussetzung: [ISO 20022 Grundprinzipien](iso20022-grundprinzipien.md), [SEPA-Überweisung](ueberweisung-dauerauftrag.md)
- Vertiefung: [MX-Nachrichten ISO 20022](../stufe-4-international/mx-nachrichten-iso20022.md), [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](../stufe-4-international/swift-mt-nachrichten.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC: SEPA Credit Transfer Implementation Guidelines](https://www.europeanpaymentscouncil.eu/document-library/implementation-guidelines) | EPC-Standard | ⭐⭐⭐⭐⭐ |
| [ISO 20022 Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Standard | ⭐⭐⭐⭐⭐ |
| [Bundesbank: XML-Formate für den Zahlungsverkehr](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/iso20022) | Offizielle Info | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen pain-Nachrichten und pacs-Nachrichten im ISO-20022-Kontext?
2. Beschreiben Sie die drei Hauptelemente einer pain.001-Nachricht (GrpHdr, PmtInf, CdtTrfTxInf).
3. Was enthält ein camt.053, und warum ist er für steuerliche Zwecke (GDPdU) relevant?
4. Warum ist die End-to-End-Referenz (EndToEndId) ein Pflichtfeld, und welchen Zweck hat sie?
5. Welche vier Validierungsebenen gibt es bei der Verarbeitung einer pain.001-Nachricht?
