---
title: "SWIFT MT-Nachrichten — Praxiswissen"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT: Standards MT — Message Reference Guide"
  - "SWIFT: Category 1 — Customer Payments and Cheques"
  - "SWIFT: Category 2 — Financial Institution Transfers"
  - "Bundesbank: SWIFT-Nachrichtentypen"
verwandte_themen:
  - "swift-netzwerk-governance.md"
  - "mx-nachrichten-iso20022.md"
  - "../stufe-2-inland/sepa-xml-formate.md"
---

# SWIFT MT-Nachrichten — Praxiswissen

## Lernziel

> - Die Struktur von SWIFT MT-Nachrichten (Header, Pflichtfelder, optionale Felder) erklären.
> - MT103, MT202, MT202 COV, MT910, MT940, MT950 als die wichtigsten Nachrichtentypen vollständig beschreiben.
> - Den Unterschied zwischen MT103 (Kundenzahlung) und MT202 (Bankzahlung) verstehen.
> - Die Bedeutung des MT202 COV im AML-Kontext einordnen.
> - Den CBPR+-Migrationskontext (MT→MX) einordnen.

## Einordnung

MT-Nachrichten (Message Type) sind das historische Rückgrat des internationalen Zahlungsverkehrs. Obwohl die Migration auf ISO 20022 MX-Nachrichten seit November 2022 läuft und die Coexistenz-Phase im November 2025 endete, sind MT-Nachrichten weiterhin relevant: Für das Verständnis der ISO 20022 Migration, für Legacy-Systeme und für das Verständnis von Zahlungsverkehrshistorie.

## Inhalt

### MT-Nachrichtenstruktur

**SWIFT MT-Nachrichten** sind strukturierte Textnachrichten mit festem Format. Sie bestehen aus:

#### Basic Header Block (Block 1)
Identifiziert den Absender:
```
{1:F01DEUTDEBBAXXX0000000000}
```
- `F`: Finanzanwendung
- `01`: Nachrichten-Typ
- `DEUTDEBBAXXX`: BIC des Absenders
- `0000000000`: Sitzungs-/Sequenznummer

#### Application Header Block (Block 2)
Gibt Nachrichtentyp und Empfänger an:
```
{2:I103CHASUSU1XXXN}
```
- `I`: Input (ausgehend)
- `103`: MT-Typ
- `CHASUSU1XXX`: BIC des Empfängers

#### User Header Block (Block 3, optional)
Enthält optionale Steuerinformationen, z.B.:
- `{111:}` Priority / Delivery Monitoring
- `{121:}` UETR (Unique End-to-End Transaction Reference) — seit SWIFT gpi Pflicht

#### Text Block (Block 4)
Der eigentliche Nachrichteninhalt mit Feldern:
```
{4:
:20:REFERENZ1234567
:23B:CRED
:32A:260320EUR10000,00
...
-}
```

#### Trailer Block (Block 5)
Technische Abschlussfelder, z.B. Message Authentication Code (MAC).

### MT103 — Single Customer Credit Transfer

**Verwendung:** Kundenzahlung — wenn eine Bank eine Zahlung im Auftrag ihres Kunden an einen anderen Bankkunden sendet.

**Wichtigste Pflichtfelder:**

| Feld | Tag | Inhalt | Beispiel |
|---|---|---|---|
| Sender's Reference | :20: | Eindeutige Referenz des Senders | RECHNUNG2026-001 |
| Bank Operation Code | :23B: | Transaktionsart | CRED (Credit) |
| Value Date/Currency/Amount | :32A: | Wertstellungsdatum + Währung + Betrag | 260320EUR10000,00 |
| Ordering Customer | :50A: oder :50K: | Auftraggeber (BIC oder Name/Adresse) | /DE89370400440532013000\nMuster GmbH Frankfurt |
| Beneficiary Customer | :59: oder :59A: | Begünstigter | /US64SVBKUS6S3300958771\nACME Corp New York |
| Details of Charges | :71A: | Kostenverteilung | SHA (Shared), OUR, BEN |

**Wichtige optionale Felder:**

| Feld | Tag | Zweck |
|---|---|---|
| Ordering Institution | :52A: | Zwischengeschaltete sendende Bank |
| Intermediary | :56A: | Intermediär-Bank |
| Account with Institution | :57A: | Bank des Begünstigten |
| Remittance Information | :70: | Verwendungszweck (max. 4x35 Zeichen) |
| Regulatory Reporting | :77B: | Meldepflichten (z.B. AWV) |
| Sender to Receiver Information | :72: | Bank-zu-Bank-Informationen (nicht für Kunden) |

**MT103 STP (Straight Through Processing):**
Ein MT103 STP ist ein MT103, der ohne manuelle Eingriffe vollautomatisch verarbeitet werden kann. Anforderung: Alle Pflichtfelder korrekt befüllt, keine unbekannten BICs, keine Screening-Treffer.

**Kostenkodierungen (Feld :71A:):**
- **SHA (Shared):** Auftraggeber trägt Kosten seiner Bank; Empfänger trägt Kosten seiner Bank
- **OUR:** Auftraggeber trägt alle Kosten (Empfänger erhält vollen Betrag)
- **BEN:** Empfänger trägt alle Kosten (selten, da Auftraggeber oft nicht weiß, wie viel abgezogen wird)

### MT202 — General Financial Institution Transfer

**Verwendung:** Bank-zu-Bank-Zahlungen ohne Kundenbezug — Interbankzahlungen, Nostro-Kontoauffüllungen, Liquiditätstransfers, Cover-Zahlungen für MT103.

**Kritischer Unterschied zum MT103:**
Im MT202 gibt es **keine Felder für Auftraggeber und Begünstigten** (keine :50:- und :59:-Felder). Das bedeutet: Aus einem MT202 alleine ist nicht erkennbar, ob die Zahlung zugunsten eines Kunden erfolgt oder ob es eine reine Interbankzahlung ist.

**Wichtigste Felder MT202:**

| Feld | Tag | Inhalt |
|---|---|---|
| Sender's Reference | :20: | Referenz |
| Related Reference | :21: | Verweis auf zugehörige MT103 (bei Cover-Zahlung) |
| Value Date/Currency/Amount | :32A: | Betrag |
| Ordering Institution | :52A: | Auftraggeber-Bank |
| Beneficiary Institution | :58A: | Begünstigten-Bank |

### MT202 COV — Cover Payment

**Problem mit MT202 vor SWIFT Standards Release 2009:**
Bei sogenannten "Cover Payments" wurde eine Kundenzahlung als zweistufige Transaktion abgewickelt:
1. MT103 direkt an die Empfänger-Bank (Kundenpayment-Informationen)
2. MT202 für die eigentliche Geldübertragung zwischen Korrespondenzbanken

Das Problem: Der MT202 enthielt keine Kundendaten — die Korrespondenzbanken in der Kette sahen keine Auftraggeber/Empfänger-Informationen und konnten kein Screening durchführen.

**Lösung: MT202 COV**
Seit November 2009 müssen Cover Payments als MT202 COV (COV = Cover) übermittelt werden:

**Zusatzfelder im MT202 COV:**
- Feld :50A/K: Ordering Customer (Auftraggeber)
- Feld :59: Beneficiary Customer (Begünstigter)

Diese Felder sind identisch mit dem zugehörigen MT103 und ermöglichen allen Banken in der Kette ein vollständiges Sanctions Screening.

**Bedeutung für Compliance:**
MT202 COV ist ein direktes Ergebnis regulatorischer Anforderungen nach der SWIFT-FATF-Abstimmung. Banken, die MT202 (statt MT202 COV) für Cover Payments verwenden, verletzen SWIFT-Standards und riskieren regulatorische Konsequenzen.

### MT910 — Confirmation of Credit

**Verwendung:** Bestätigung einer Gutschrift (Bank informiert Korrespondenten, dass Betrag auf Vostro-Konto gut geschrieben wurde)

**Wichtigste Felder:**
- :20: Reference
- :21: Related Reference (Bezug auf ursprüngliche Transaktion)
- :25: Account Identification (Vostro-Kontonummer)
- :32A: Value Date/Currency/Amount

### MT940 — Customer Statement Message

**Verwendung:** Elektronischer Kontoauszug — Bank sendet Kontoauszug an Korrespondenten (typisch: täglicher Kontoauszug des Nostro-Kontos)

**Aufbau:**
- :20: Transaction Reference Number
- :25: Account Identification (Nostro-Kontonummer)
- :28C: Statement Number/Sequence Number
- :60F: Opening Balance
- :61: Statement Line (eine Zeile pro Buchung)
- :62F: Closing Balance
- :64: Available Balance (optional)

**MT940 in der Praxis:** Basis für die Nostro-Kontoabstimmung (Reconciliation). Die Bank vergleicht täglich eingehende MT940-Nachrichten mit ihren internen Buchungen.

### MT950 — Statement Message

**Ähnlich MT940**, aber für Statement-Nachrichten zwischen Banken (nicht zwingend Nostro-Kontext). In der Praxis weniger verbreitet als MT940.

### CBPR+ und MT-Nachrichten: Aktueller Stand

**CBPR+ Timeline:**
- November 2022: Start der Coexistenz-Phase (MT und MX parallel möglich)
- November 2025: Ende der Coexistenz-Phase
- Stand März 2026: MT-Nachrichten sind formal nicht mehr Pflichtstandard für CBPR+-Korrespondenzbanken; MX ist Standard

**MT-to-MX Mapping:**
| MT-Nachricht | Entsprechende MX-Nachricht (ISO 20022) |
|---|---|
| MT103 | pacs.008 (FI to FI Customer Credit Transfer) |
| MT202 | pacs.009 (Financial Institution Credit Transfer) |
| MT202 COV | pacs.009 COV |
| MT910 | camt.054 (Bank to Customer Debit Credit Notification) |
| MT940 | camt.053 (Bank to Customer Statement) |
| MT950 | camt.053 |

**Praktische Realität:**
Auch nach November 2025 werden MT-Nachrichten noch in vielen Legacy-Systemen verwendet. Die Migration ist keine binäre Umschaltung, sondern ein jahrelanger Prozess. Viele Banken nutzen Gateways/Translator, die intern MX verarbeiten, aber MT für ältere Korrespondenten generieren.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant A as Auftraggeber-Bank
    participant KorrA as Korrespondent A<br/>(New York)
    participant KorrB as Korrespondent B<br/>(London)
    participant B as Empfänger-Bank

    Note over A,B: Cover Payment Struktur (MT103 + MT202 COV)

    A->>B: MT103 (Kundenzahlung)<br/>:50K: Auftraggeber Mueller GmbH<br/>:59: Beneficiary ACME Ltd<br/>:32A: 260320USD50000

    A->>KorrA: MT202 COV (Cover Payment)<br/>:20: REF12345<br/>:50K: Mueller GmbH [gleich wie MT103]<br/>:59: ACME Ltd [gleich wie MT103]<br/>:58A: KorrB BIC

    KorrA->>KorrB: MT202 COV<br/>(Weiterleitung mit Kundendaten)

    Note over KorrA,KorrB: Sanctions Screening möglich<br/>wegen COV-Felder

    KorrB->>B: MT202 COV oder Direktgutschrift
    B->>B: Matching MT103 mit Cover<br/>Kundengutschrift
```

## Häufige Missverständnisse

**1. "MT202 und MT202 COV sind dasselbe"**
Nein. MT202 ist für reine Interbankzahlungen ohne Kundenbezug. MT202 COV ist für Cover Payments und enthält Pflichtfelder für Auftraggeber und Begünstigten (identisch mit dem dazugehörigen MT103). Die Unterscheidung ist compliance-kritisch.

**2. "MT103-Felder sind alle Pflichtfelder"**
Nur einige Felder sind Pflicht (Mandatory). Viele Felder sind optional (Sequence B, C). Ein MT103 kann legal mit nur wenigen Feldern valide sein, ist aber oft unvollständig für STP-Verarbeitung.

**3. "Mit Ende CBPR+ Coexistenz Phase sind MT-Nachrichten tot"**
MT-Nachrichten existieren weiterhin in Legacy-Systemen, bilateral vereinbarten Verbindungen und nicht-CBPR+-Bereichen. Die Migration ist evolutionär, nicht revolutionär.

## Querverweise

- Voraussetzung: [SWIFT Netzwerk und Governance](swift-netzwerk-governance.md)
- Vertiefung: [MX-Nachrichten ISO 20022](mx-nachrichten-iso20022.md), [SWIFT gpi](swift-gpi.md)
- Verwandte Themen: [SEPA XML-Formate](../stufe-2-inland/sepa-xml-formate.md), [ISO 20022 Grundprinzipien](../stufe-2-inland/iso20022-grundprinzipien.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT Standards MT Reference Guide](https://www.swift.com/standards/mt) | Offizielle SWIFT-Dokumentation | ⭐⭐⭐⭐⭐ |
| [SWIFT: CBPR+ Migration](https://www.swift.com/standards/cross-border-payments-and-reporting-plus) | SWIFT-Programm | ⭐⭐⭐⭐⭐ |
| [Bundesbank: SWIFT-Nachrichten im Zahlungsverkehr](https://www.bundesbank.de) | Bundesbank-Dokumentation | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen einem MT103 und einem MT202, und wann wird welcher verwendet?
2. Warum wurde der MT202 COV eingeführt, und welches Compliance-Problem löst er?
3. Erklären Sie die drei Kostenkodierungen SHA, OUR und BEN im MT103 Feld :71A:.
4. Was enthält ein MT940, und wofür wird er in der Bankpraxis verwendet?
5. Welcher MX-Nachrichtentyp (ISO 20022) entspricht dem MT103, und seit wann ist MX für CBPR+ verpflichtend?
