---
title: "ISO 20022 Grundprinzipien"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "ISO 20022 Organization: Introduction to ISO 20022"
  - "SWIFT: ISO 20022 for Dummies (special edition)"
  - "BIS CPMI: Correspondent banking and ISO 20022 migration (2022)"
verwandte_themen:
  - "sepa-xml-formate.md"
  - "../stufe-4-international/mx-nachrichten-iso20022.md"
  - "../stufe-6-modern/iso20022-vollmigration.md"
---

# ISO 20022 Grundprinzipien

## Lernziel

> - Drei-Schichten-Architektur von ISO 20022 (Business → UML → XML) erklären.
> - Nachrichtenkategorien pain, pacs, camt kennen und einordnen.
> - Vorteile gegenüber SWIFT MT benennen und CBPR+-Migrationsstatus einordnen.

## Einordnung

ISO 20022 vereinheitlicht die fragmentierte Welt nationaler Zahlungsformate (DTAUS, CFONB, MT) durch ein gemeinsames Business-Datenmodell. Es ist heute der globale Standard für Zahlungsverkehrs-IT — von SEPA bis SWIFT CBPR+.

## Inhalt

### Drei-Schichten-Architektur

| Schicht | Inhalt | Beispiel |
|---|---|---|
| **Business Layer** | Geschäftsprozesse in natürlicher Sprache | „Zahlung hat Auftraggeber, Empfänger, Betrag" |
| **Logical Layer** | UML-Klassendiagramme, technology-neutral | `CreditTransfer` mit Attributen Amount, Creditor |
| **Physical Layer** | Konkrete Repräsentation (heute XML) | pacs.008.001.09 (XSD-Schema) |

Vorteil: Wechsel des Physical Layers (XML → JSON) ändert das Datenmodell nicht.

### Nachrichtenklassen

| Klasse | Beschreibung | Beispiele |
|---|---|---|
| **pain** | Payments Initiation (Kunde → Bank) | pain.001 (SCT), pain.008 (SDD) |
| **pacs** | Clearing & Settlement (Bank → Bank) | pacs.008 (FI-to-FI CT), pacs.004 (Return) |
| **camt** | Cash Management (Kontoberichte) | camt.052, camt.053, camt.054, camt.056 |

**Namenskonvention:** `pacs.008.001.09` = Klasse pacs, Typ 008, historisch 001, Version 9.

### ISO 20022 vs. SWIFT MT

| Aspekt | SWIFT MT | ISO 20022 |
|---|---|---|
| Datenstruktur | Freitext-Felder | Strukturiert, typisiert |
| Zeichensatz | SWIFT-eingeschränkt | UTF-8 (voller Unicode) |
| Verwendungszweck | max. 140 Zeichen | bis 9.000 Zeichen |
| Maschinenlesbarkeit | Parsing erforderlich | Nativ maschinenlesbar |
| Compliance-Daten | Eingeschränkt | Vollständige Counterpart-Daten |

### CBPR+-Migration (SWIFT)

| Meilenstein | Datum |
|---|---|
| Coexistenzphase Start (MT + MX parallel) | November 2022 |
| Ende Coexistenzphase (nur noch MX) | November 2025 |
| Status | Abgeschlossen |

**Truncation-Problem:** Bei MT-zu-MX-Konvertierung gehen strukturierte ISO-20022-Daten verloren — ein Kernproblem der Übergangsphase.

## Ablauf / Prozess

```mermaid
graph TD
    A[Business Process<br/>Geschäftsprozess in natürl. Sprache] --> B[UML-Datenmodell<br/>Klassen + Attribute]
    B --> C[XSD-Schema<br/>XML Schema Definition]
    C --> D1[pain.001<br/>Kunde → Bank]
    C --> D2[pacs.008<br/>Bank → Bank via STEP2]
    C --> D3[camt.053<br/>Bank → Kunde Kontoauszug]

    style A fill:#E8F4FD
    style C fill:#90EE90
```

## Häufige Missverständnisse

**„ISO 20022 ist nur ein XML-Format."** ISO 20022 ist ein Standards-Framework mit Business-Datenmodell. XML ist die aktuelle physische Repräsentation — JSON wäre ein alternativer Physical Layer bei unverändertem Datenmodell.

**„Mit CBPR+-Migration ist alles global abgeschlossen."** Die Phase endete November 2025, aber z. B. US Fedwire ist noch in der Übergangsphase. Vollständige globale Implementierung ist ein fortlaufender Prozess.

## Querverweise

- Voraussetzung: [SEPA-XML-Formate](sepa-xml-formate.md)
- Vertiefung: [MX-Nachrichten ISO 20022](../stufe-4-international/mx-nachrichten-iso20022.md), [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](../stufe-4-international/swift-mt-nachrichten.md), [SWIFT gpi](../stufe-4-international/swift-gpi.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [ISO 20022 Website](https://www.iso20022.org) | Offizielle Standard-Website | ⭐⭐⭐⭐⭐ |
| [SWIFT: CBPR+ Documentation](https://www.swift.com/standards/iso-20022) | SWIFT Dokumentation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie die drei Schichten der ISO 20022-Architektur und warum diese Trennung vorteilhaft ist.
2. Was ist der Unterschied zwischen pain- und pacs-Nachrichten?
3. Was war das Truncation-Problem in der CBPR+-Coexistenzphase, und wie entsteht es?
