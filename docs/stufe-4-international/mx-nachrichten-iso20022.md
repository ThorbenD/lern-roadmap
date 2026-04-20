---
title: "MX-Nachrichten und ISO 20022 im internationalen Zahlungsverkehr"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT: CBPR+ Usage Guidelines"
  - "ISO 20022: Message Definition Reports — pacs, camt"
  - "EZB: ISO 20022 Migration T2"
verwandte_themen:
  - "swift-mt-nachrichten.md"
  - "../stufe-2-inland/iso20022-grundprinzipien.md"
  - "../stufe-6-modern/iso20022-vollmigration.md"
---

# MX-Nachrichten und ISO 20022 im internationalen Zahlungsverkehr

## Lernziel

> - pacs.008, pacs.009, camt.054, camt.053 im CBPR+-Kontext vollständig beschreiben.
> - UETR (UUID v4) als Basis des gpi-Trackings erklären.
> - Truncation-Problem bei MT→MX-Translation verstehen.

## Einordnung

Seit November 2025 ist die CBPR+-Coexistenz-Phase beendet: MX (ISO 20022) ist Standard für grenzüberschreitende SWIFT-Zahlungen. MX ist kein XML-MT — es ist ein grundlegend neues Datenmodell.

## Inhalt

### MT vs. MX: Struktureller Unterschied

| Merkmal | MT (Legacy) | MX (ISO 20022) |
|---|---|---|
| Format | Textbasiert, Feldbegrenzer `:` | XML mit validiertem XSD-Schema |
| Datentiefe | Freitext, begrenzte Felder | Strukturiert, hierarchisch |
| Umfang | 500–1.500 Zeichen | 2.000–8.000 Zeichen |
| Verwendungszweck | Freitext | Strukturiert (Rechnungsnummer etc.) |
| Compliance | Begrenzte Daten für Screening | LEI-Integration, vollständige Daten |

**Truncation-Problem:** Bei MT→MX-Translation können Daten verloren gehen. CBPR+ regelt, welche Felder prioritär zu erhalten sind.

### pacs.008 — Kundenzahlung (= MT103)

Schlüsselfelder:

```xml
<UETR>550e8400-e29b-41d4-a716-446655440000</UETR>
<IntrBkSttlmAmt Ccy="USD">10000.00</IntrBkSttlmAmt>
<ChrgBr>SHAR</ChrgBr>          <!-- SHA=SHAR, OUR=DEBT, BEN=CRED -->
<Dbtr><Nm>Muster GmbH</Nm></Dbtr>
<DbtrAcct><Id><IBAN>DE89370400440532013000</IBAN></Id></DbtrAcct>
<Cdtr><Nm>ACME Corp</Nm></Cdtr>
<RmtInf><Strd>...Rechnungsnummer INV-2026-001...</Strd></RmtInf>
```

### pacs.009 — Bankzahlung (= MT202 / MT202 COV)

- **pacs.009 Core:** Interbanktransfer ohne Kundenbezug (wie MT202)
- **pacs.009 COV:** Cover Payment — enthält zusätzlich Kundendaten aus dem zugehörigen pacs.008 (wie MT202 COV)

### camt-Nachrichten

| MX | MT | Funktion |
|---|---|---|
| camt.054 | MT910/MT900 | Gutschrift-/Lastschriftanzeige |
| camt.053 | MT940 | Kontoauszug (Tagesabschluss) |
| camt.052 | MT942 | Intraday-Kontoreport |

**Vorteil camt.053 vs. MT940:** Strukturierte Buchungsdetails, UETR-Referenzen, maschinenlesbare Kategorie-Codes.

### UETR — Unique End-to-End Transaction Reference

- **Format:** UUID v4 — `550e8400-e29b-41d4-a716-446655440000` (36 Zeichen)
- **Generierung:** Von der Auftraggeber-Bank, bleibt in der gesamten Kette unveränderlich
- **In MX:** `<UETR>` in pacs.008/pacs.009
- **In MT:** Block 3, Feld `{121:UETR}`
- **Funktion:** Basis für SWIFT gpi Tracker — jede Bank kann den Transaktionsstatus am UETR abfragen

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant DB as Deutsche Bank Frankfurt
    participant SWIFT as SWIFT SWIFTNet
    participant Chase as JPMorgan Chase New York
    participant gpi as SWIFT gpi Tracker

    DB->>SWIFT: pacs.008<br/>UETR: 550e8400-...<br/>Debtor: Muster GmbH / Creditor: ACME Corp
    DB->>gpi: Status ACTC (Accepted)

    SWIFT->>Chase: pacs.008 weitergeleitet
    Chase->>gpi: Status ACCC (Credit Completed)

    Chase->>DB: camt.054<br/>UETR: 550e8400-... / CRDT USD 10.000
    Note over DB,gpi: Auftraggeber kann Status<br/>per UETR im gpi Tracker verfolgen
```

## Häufige Missverständnisse

**„MX-Nachrichten sind einfach XML-MT-Nachrichten."** MX ist ein grundlegend neues Datenmodell — mehr Struktur, mehr Felder, strukturierter Verwendungszweck. 1:1-Übersetzung ist nicht möglich (Truncation-Problem).

**„pain.001 und pacs.008 sind dasselbe."** pain.001 ist eine Kundennachricht (Kunde → Bank). pacs.008 ist eine Interbanknachricht (Bank → Bank im CBPR+-Kontext).

## Querverweise

- Voraussetzung: [SWIFT MT-Nachrichten](swift-mt-nachrichten.md), [ISO 20022 Grundprinzipien](../stufe-2-inland/iso20022-grundprinzipien.md)
- Vertiefung: [SWIFT gpi](swift-gpi.md), [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)
- Verwandte Themen: [SEPA XML-Formate](../stufe-2-inland/sepa-xml-formate.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT CBPR+ Usage Guidelines](https://www.swift.com/standards/cross-border-payments-and-reporting-plus) | SWIFT-Standard | ⭐⭐⭐⭐⭐ |
| [ISO 20022: Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Standard | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der strukturelle Hauptunterschied zwischen MT-Nachrichten und pacs.008?
2. Was ist ein UETR, welches Format hat er, und wozu wird er verwendet?
3. Erklären Sie den Unterschied zwischen pacs.008 und pacs.009 COV.
