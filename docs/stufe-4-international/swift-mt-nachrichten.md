---
title: "SWIFT MT-Nachrichten — Praxiswissen"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT: Standards MT — Message Reference Guide"
  - "SWIFT: Category 1 — Customer Payments and Cheques"
  - "SWIFT: Category 2 — Financial Institution Transfers"
verwandte_themen:
  - "swift-netzwerk-governance.md"
  - "mx-nachrichten-iso20022.md"
  - "../stufe-2-inland/sepa-xml-formate.md"
---

# SWIFT MT-Nachrichten — Praxiswissen

## Lernziel

> - MT103 (Kundenzahlung) und MT202/MT202 COV (Bankzahlung/Cover) unterscheiden.
> - Kostenkodierungen SHA/OUR/BEN und das Compliance-Problem vor MT202 COV erklären.
> - MT-to-MX-Mapping für CBPR+ kennen.

## Einordnung

MT-Nachrichten sind das historische Rückgrat des internationalen Zahlungsverkehrs. Seit November 2025 ist MX Standard für CBPR+ — MT bleibt aber in Legacy-Systemen relevant.

## Inhalt

### MT103 — Kundenzahlung: Pflichtfelder

| Tag | Feld | Beispiel |
|---|---|---|
| `:20:` | Sender's Reference | RECHNUNG2026-001 |
| `:23B:` | Bank Operation Code | CRED |
| `:32A:` | Value Date/Currency/Amount | 260320EUR10000,00 |
| `:50K:` | Ordering Customer | /DE89370400440532013000\nMuster GmbH |
| `:59:` | Beneficiary Customer | /US64...\nACME Corp New York |
| `:71A:` | Details of Charges | SHA / OUR / BEN |

**Kostenkodierungen (:71A:):**
- **SHA:** Auftraggeber trägt Kosten seiner Bank; Empfänger zahlt Kosten seiner Bank
- **OUR:** Auftraggeber trägt alle Kosten — Empfänger erhält vollen Betrag
- **BEN:** Empfänger trägt alle Kosten (selten)

### MT202 vs. MT202 COV

**MT202** (reine Interbankzahlung): Keine Felder für Auftraggeber/Begünstigten — Korrespondenzbanken können kein Sanctions-Screening durchführen.

**MT202 COV** (Cover Payment, seit 2009 Pflicht): Enthält zusätzlich `:50K:` (Auftraggeber) und `:59:` (Begünstigter) — identisch mit dem zugehörigen MT103. Ermöglicht vollständiges Screening in der gesamten Kette.

**Compliance-Kritik:** MT202 statt MT202 COV für Cover Payments = Verstoß gegen SWIFT-Standards.

### MT-to-MX-Mapping (CBPR+)

| MT | MX (ISO 20022) | Funktion |
|---|---|---|
| MT103 | pacs.008 | Kundenzahlung |
| MT202 | pacs.009 | Bankzahlung |
| MT202 COV | pacs.009 COV | Cover Payment |
| MT910 | camt.054 | Gutschriftsanzeige |
| MT940 | camt.053 | Kontoauszug |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant A as Auftraggeber-Bank
    participant KorrA as Korrespondent A<br/>(New York)
    participant KorrB as Korrespondent B<br/>(London)
    participant B as Empfänger-Bank

    Note over A,B: Cover Payment: MT103 + MT202 COV

    A->>B: MT103<br/>:50K: Mueller GmbH<br/>:59: ACME Ltd<br/>:32A: USD 50.000

    A->>KorrA: MT202 COV<br/>:50K: Mueller GmbH [gleich MT103]<br/>:59: ACME Ltd [gleich MT103]

    KorrA->>KorrB: MT202 COV<br/>(Kundendaten weitergegeben)
    Note over KorrA,KorrB: Sanctions Screening möglich<br/>dank COV-Felder

    KorrB->>B: Gutschrift
    B->>B: Matching MT103 mit Cover
```

## Häufige Missverständnisse

**„MT202 und MT202 COV sind dasselbe."** MT202 ist für reine Interbankzahlungen ohne Kundenbezug. MT202 COV enthält Pflichtfelder für Auftraggeber und Begünstigten — compliance-kritischer Unterschied.

**„Mit CBPR+-Ende sind MT-Nachrichten abgeschafft."** MX ist Standard für grenzüberschreitende SWIFT-Zahlungen zwischen CBPR+-Teilnehmern. Legacy-Systeme und bilaterale Verbindungen außerhalb CBPR+ nutzen weiterhin MT.

## Querverweise

- Voraussetzung: [SWIFT Netzwerk und Governance](swift-netzwerk-governance.md)
- Vertiefung: [MX-Nachrichten ISO 20022](mx-nachrichten-iso20022.md), [SWIFT gpi](swift-gpi.md)
- Verwandte Themen: [SEPA XML-Formate](../stufe-2-inland/sepa-xml-formate.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT Standards MT Reference Guide](https://www.swift.com/standards/mt) | Offizielle SWIFT-Dokumentation | ⭐⭐⭐⭐⭐ |
| [SWIFT: CBPR+ Migration](https://www.swift.com/standards/cross-border-payments-and-reporting-plus) | SWIFT-Programm | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der Unterschied zwischen MT103 und MT202, und wann wird welcher verwendet?
2. Warum wurde MT202 COV eingeführt, und welches Compliance-Problem löst er?
3. Welche MX-Nachricht entspricht dem MT103, und welche dem MT940?
