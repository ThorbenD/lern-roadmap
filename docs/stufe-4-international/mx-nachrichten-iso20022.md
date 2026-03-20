---
title: "MX-Nachrichten und ISO 20022 im internationalen Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT: CBPR+ Usage Guidelines"
  - "ISO 20022: Message Definition Reports — pacs, camt"
  - "EZB: ISO 20022 Migration T2"
  - "Bundesbank: ISO 20022 im Zahlungsverkehr"
verwandte_themen:
  - "swift-mt-nachrichten.md"
  - "../stufe-2-inland/iso20022-grundprinzipien.md"
  - "../stufe-6-modern/iso20022-vollmigration.md"
---

# MX-Nachrichten und ISO 20022 im internationalen Zahlungsverkehr

## Lernziel

> - Die wichtigsten MX-Nachrichtentypen (pacs.008, pacs.009, camt.054, camt.053) für den internationalen Zahlungsverkehr vollständig beschreiben.
> - Den CBPR+ (Cross-Border Payments and Reporting Plus) Kontext und die MX-Nutzung post-Coexistenz-Phase (Stand 2026) einordnen.
> - Den Mehrwert von ISO 20022 gegenüber MT-Nachrichten (Structured Data, Rich Data) erklären.
> - Die UETR-Nutzung in MX-Nachrichten für SWIFT gpi verstehen.

## Einordnung

Seit November 2025 ist die CBPR+ Coexistenz-Phase beendet: ISO 20022 MX-Nachrichten sind der Standard für grenzüberschreitende SWIFT-Zahlungen. Das Verständnis der MX-Nachrichtenstruktur ist für jeden, der im internationalen Zahlungsverkehr arbeitet, unverzichtbar.

## Inhalt

### Von MT zu MX: Der strukturelle Unterschied

**MT-Nachrichten (Legacy):**
- Textbasiert mit fester Feldstruktur
- Feldbegrenzer `:` und `;`
- Maximale Zeichenlängen fest definiert
- Geringe strukturierte Datentiefe (z.B. Verwendungszweck als Freitext)
- Keine native XML-Struktur

**MX-Nachrichten (ISO 20022):**
- XML-basiert mit validiertem Schema (XSD)
- Hierarchische Datenstruktur
- Erheblich mehr Datenpunkte und strukturierte Informationen
- Remittance Information strukturiert (z.B. Rechnungsnummer, Auftragsnummer)
- LEI-Felder, LEI-Validierung möglich
- UETR (Unique End-to-End Transaction Reference) nativ integriert

**Datenmenge-Vergleich:**
Ein MT103 enthält typisch 500–1.500 Zeichen. Ein pacs.008 enthält typisch 2.000–8.000 Zeichen — mit deutlich mehr strukturierten Informationen für STP, Compliance und Reconciliation.

### pacs.008 — FI to FI Customer Credit Transfer

**Vollständiger Name:** Payment Activation — Customer Credit Transfer Initiation (für grenzüberschreitende Verwendung im CBPR+-Kontext)

**Verwendung:** Entspricht dem MT103 — Kundenzahlung im Interbank-Kontext

**Wichtigste Datenelemente:**

```xml
<Document>
  <FIToFICstmrCdtTrf>
    <GrpHdr>
      <MsgId>CBPRPLUS-MSG-001</MsgId>
      <CreDtTm>2026-03-20T09:00:00</CreDtTm>
      <NbOfTxs>1</NbOfTxs>
      <SttlmInf>
        <SttlmMtd>CLRG</SttlmMtd>
      </SttlmInf>
    </GrpHdr>
    <CdtTrfTxInf>
      <PmtId>
        <InstrId>INSTR-001</InstrId>
        <EndToEndId>E2E-MUSTER-001</EndToEndId>
        <UETR>550e8400-e29b-41d4-a716-446655440000</UETR>
      </PmtId>
      <IntrBkSttlmAmt Ccy="USD">10000.00</IntrBkSttlmAmt>
      <IntrBkSttlmDt>2026-03-20</IntrBkSttlmDt>
      <ChrgBr>SHAR</ChrgBr>
      <Dbtr>
        <Nm>Muster GmbH</Nm>
        <PstlAdr>
          <Ctry>DE</Ctry>
          <AdrLine>Musterstraße 1, 60325 Frankfurt</AdrLine>
        </PstlAdr>
      </Dbtr>
      <DbtrAcct>
        <Id><IBAN>DE89370400440532013000</IBAN></Id>
      </DbtrAcct>
      <DbtrAgt>
        <FinInstnId><BICFI>DEUTDEBBXXX</BICFI></FinInstnId>
      </DbtrAgt>
      <CdtrAgt>
        <FinInstnId><BICFI>CHASUSU1XXX</BICFI></FinInstnId>
      </CdtrAgt>
      <Cdtr>
        <Nm>ACME Corp</Nm>
      </Cdtr>
      <CdtrAcct>
        <Id><Othr><Id>123456789</Id></Othr></Id>
      </CdtrAcct>
      <RmtInf>
        <Strd>
          <RfrdDocInf>
            <Tp><CdOrPrtry><Cd>CINV</Cd></CdOrPrtry></Tp>
            <Nb>INV-2026-001</Nb>
            <RltdDt>2026-03-15</RltdDt>
          </RfrdDocInf>
        </Strd>
      </RmtInf>
    </CdtTrfTxInf>
  </FIToFICstmrCdtTrf>
</Document>
```

**Schlüsselfelder im pacs.008:**
- **UETR:** UUID-Format Unique End-to-End Transaction Reference — Basis für gpi-Tracking
- **IntrBkSttlmAmt:** Interbank Settlement Amount (der tatsächlich überwiesene Betrag)
- **ChrgBr:** Charge Bearer (SHAR=SHA, DEBT=OUR, CRED=BEN)
- **RmtInf/Strd:** Strukturierter Verwendungszweck (Rechnungsnummer etc.)

### pacs.009 — Financial Institution Credit Transfer

**Verwendung:** Entspricht dem MT202/MT202 COV — Interbank-Zahlungen ohne direkte Kundenbeteiligung

**Varianten:**
- **pacs.009 Core:** Standard-Interbanktransfer (wie MT202)
- **pacs.009 COV:** Cover Payment (wie MT202 COV) — enthält zusätzlich die Kundendaten aus dem zugehörigen pacs.008

**Schlüsselunterschied pacs.008 vs. pacs.009:**
- pacs.008 enthält Debtor (Auftraggeber-Kunde) und Creditor (Begünstigter-Kunde)
- pacs.009 enthält Instructing Agent und Instructed Agent (Banken), optional Kundendaten bei COV

### camt.054 — Bank to Customer Debit Credit Notification

**Verwendung:** Entspricht MT910 (Gutschriftsmeldung) und MT900 (Belastungsanzeige)

**Verwendungsszenarien:**
- Korrespondentbank informiert Respondentbank über Gutschrift/Belastung auf Nostro/Vostro-Konto
- Bank informiert Kunden über Kontobuchung (auch SEPA-Kontext: Sammelgutschrift nach Batch)

**Aufbau camt.054:**
```xml
<BkToCstmrDbtCdtNtfctn>
  <GrpHdr>
    <MsgId>NTFCTN-001</MsgId>
    <CreDtTm>2026-03-20T15:30:00</CreDtTm>
  </GrpHdr>
  <Ntfctn>
    <Id>ACCT-NTFCTN-001</Id>
    <Acct>
      <Id><IBAN>DE89370400440532013000</IBAN></Id>
    </Acct>
    <Ntry>
      <Amt Ccy="USD">10000.00</Amt>
      <CdtDbtInd>CRDT</CdtDbtInd>
      <Sts><Cd>BOOK</Cd></Sts>
      <BookgDt><Dt>2026-03-20</Dt></BookgDt>
      <ValDt><Dt>2026-03-20</Dt></ValDt>
      <NtryDtls>
        <TxDtls>
          <Refs>
            <UETR>550e8400-e29b-41d4-a716-446655440000</UETR>
          </Refs>
        </TxDtls>
      </NtryDtls>
    </Ntry>
  </Ntfctn>
</BkToCstmrDbtCdtNtfctn>
```

### camt.053 — Bank to Customer Statement

**Verwendung:** Entspricht MT940 — elektronischer Kontoauszug

**Inhalt:**
- Opening Balance (Eröffnungssaldo)
- Alle Buchungen des Auszugszeitraums
- Closing Balance (Schlusssaldo)
- Available Balance (optional)

**Vorteil gegenüber MT940:**
- Strukturierte Buchungsdetails (statt Freitext)
- UETR-Referenzen ermöglichen Abgleich mit gpi-Tracking
- Mehrere Konten in einer Nachricht
- Maschinenlesbare Kategorisierungscodes (z.B. Domain, Family, Subfamily nach ISO 20022 External Code Sets)

### camt.052 — Bank to Customer Account Report

**Verwendung:** Intraday-Kontoreport — ähnlich MT942, aber für den laufenden Tag (kein Tagesabschluss)

**Verwendungsfall:** Echtzeit-Überwachung von Nostro-Konten; Treasury nutzt camt.052-Nachrichten für Intraday-Liquiditätssteuerung.

### UETR — Unique End-to-End Transaction Reference

**UETR** ist ein 36-stelliger UUID-v4-Identifier, der jeder SWIFT-Zahlung eindeutig zugewiesen wird und während der gesamten Verarbeitungskette unverändert bleibt.

**Format:** `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx` (UUID v4)
**Beispiel:** `550e8400-e29b-41d4-a716-446655440000`

**UETR-Verwendung:**
- Grundlage für SWIFT gpi Tracker — jede SWIFT gpi-Bank kann den Status der Transaktion am UETR abfragen
- In pacs.008, pacs.009 im Feld `<UETR>` integriert
- In camt.053/054 als Referenz in Buchungsdetails

**UETR-Nutzung im MT103:**
In MT-Nachrichten wird der UETR im User Header Block 3 übertragen:
`{3:{121:550e8400-e29b-41d4-a716-446655440000}}`

### CBPR+ Usage Guidelines

SWIFT hat für den grenzüberschreitenden Zahlungsverkehr (CBPR+) spezifische Usage Guidelines entwickelt, die über den ISO 20022 Standard hinausgehen:

**CBPR+ Pflichtfelder (über ISO 20022 Minimum hinaus):**
- LEI des Schuldners/Gläubigers (wenn vorhanden und über Schwellenwert)
- Strukturierter Adressblock (kein Freitext-Adressfeld)
- UETR (in allen Transaktionsnachrichten)
- Agent-BICs müssen vollständig (BIC11 oder BIC8) angegeben werden

**Truncation-Problem:**
Da MX-Nachrichten mehr Daten enthalten als MT-Nachrichten, können bei der Translation (MX→MT für Legacy-Systeme) Daten verloren gehen (Truncation). CBPR+ sieht Regeln vor, welche Daten prioritär zu erhalten sind.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant DB as Deutsche Bank<br/>Frankfurt (Debtor Agent)
    participant SWIFT as SWIFT FIN/SWIFTNet
    participant Chase as JPMorgan Chase<br/>New York (Creditor Agent)
    participant gpi as SWIFT gpi Tracker

    DB->>SWIFT: pacs.008 senden<br/>UETR: 550e8400-...<br/>Debtor: Muster GmbH<br/>Creditor: ACME Corp<br/>Amount: USD 10.000

    DB->>gpi: gpi Status-Update:<br/>UETR confirmed, Timestamp

    SWIFT->>Chase: pacs.008 weiterleiten

    Chase->>gpi: gpi Status-Update:<br/>Credited to ACME Corp<br/>Timestamp + Wechselkurs

    Chase->>DB: camt.054 (Gutschriftsanzeige)<br/>UETR: 550e8400-...<br/>Betrag: USD 10.000 CRDT

    Note over DB,Chase: Auftraggeber-Bank kann über<br/>SWIFT gpi Tracker Status abfragen<br/>via UETR
```

## Häufige Missverständnisse

**1. "MX-Nachrichten sind einfach nur XML-MT-Nachrichten"**
MX-Nachrichten sind ein grundlegend neues Datenmodell mit viel mehr Struktur und Feldern. Eine direkte 1:1-Übersetzung ist nicht immer möglich (→ Truncation-Problem). MX ermöglicht strukturierten Verwendungszweck, LEI-Integration und erheblich mehr Compliance-Datentiefe.

**2. "pacs.008 und pain.001 sind dasselbe"**
pain.001 ist eine Kundennachricht (Kunde an seine Bank). pacs.008 ist eine Interbanknachricht (Bank zu Bank im CBPR+-Kontext). Beide beschreiben einen Customer Credit Transfer, aber auf verschiedenen Ebenen.

**3. "Nach CBPR+ Ende sind MT-Nachrichten vollständig abgeschafft"**
CBPR+ Ende (November 2025) bedeutet, dass für grenzüberschreitende SWIFT-Zahlungen zwischen CBPR+-Teilnehmern MX Pflichtstandard ist. Legacy-Systeme, bilaterale Verbindungen außerhalb CBPR+ und nicht-CBPR+-Nachrichten nutzen weiterhin MT.

## Querverweise

- Voraussetzung: [SWIFT MT-Nachrichten](swift-mt-nachrichten.md), [ISO 20022 Grundprinzipien](../stufe-2-inland/iso20022-grundprinzipien.md)
- Vertiefung: [SWIFT gpi](swift-gpi.md), [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)
- Verwandte Themen: [SEPA XML-Formate](../stufe-2-inland/sepa-xml-formate.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT CBPR+ Usage Guidelines](https://www.swift.com/standards/cross-border-payments-and-reporting-plus) | SWIFT-Standard | ⭐⭐⭐⭐⭐ |
| [ISO 20022: Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Standard | ⭐⭐⭐⭐⭐ |
| [EZB: ISO 20022 T2 Migration](https://www.ecb.europa.eu/paym/target/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der strukturelle Hauptunterschied zwischen MT-Nachrichten und MX-Nachrichten (pacs.008)?
2. Was ist ein UETR, welches Format hat er, und wozu wird er verwendet?
3. Erklären Sie den Unterschied zwischen pacs.008 und pacs.009 COV.
4. Was ist das Truncation-Problem bei der MT-zu-MX-Translation?
5. Was enthält eine camt.053-Nachricht, und welchem MT-Typ entspricht sie?
