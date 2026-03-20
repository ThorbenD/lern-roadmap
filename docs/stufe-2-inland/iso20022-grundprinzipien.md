---
title: "ISO 20022 Grundprinzipien"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Die Entstehung und Architektur des ISO 20022-Standards (UML → Datenmodell → XML) erklären können.
> - Die wichtigsten ISO 20022 Nachrichtenkategorien (pacs, pain, camt, acmt) und ihre Verwendung kennen.
> - Die Vorteile von ISO 20022 gegenüber SWIFT MT-Formaten benennen.
> - Das CBPR+-Programm und den Status der globalen ISO 20022-Migration einordnen.

## Einordnung

ISO 20022 ist der Standard, der den globalen Zahlungsverkehr revolutioniert. Nach Jahrzehnten fragmentierter nationaler Formate und dem veralteten SWIFT MT-Standard ermöglicht ISO 20022 strukturierte, reichhaltige Daten, die maschinell verarbeitet, geclearet und für Compliance-Zwecke genutzt werden können. Das Verständnis der Architektur ist Grundlage für alle modernen Zahlungsverkehrs-IT-Projekte.

## Inhalt

### Entstehung von ISO 20022

ISO 20022 wurde entwickelt, um die fragmentierte Landschaft von Zahlungsverkehrsstandards zu vereinheitlichen:

**Vor ISO 20022:**
- Deutschland: DTAUS (Datenträger-Austauschverfahren) für Massenzahlungen
- Frankreich: CFONB-Format
- SWIFT: MT-Nachrichten (proprietäres Format, seit den 1970er Jahren)
- UK: BACS-eigene Formate
- Resultat: Keine durchgängige automatische Verarbeitung ohne Konvertierung

**ISO 20022 als Lösung:**
- Entwickelt von ISO TC68 (Financial Services)
- Erste Version: 2004
- Grundidee: Ein gemeinsames Business-Datenmodell → verschiedene physische Repräsentationen

### Drei-Schichten-Architektur

ISO 20022 hat eine klare Schichten-Architektur:

**Layer 1 — Business Layer (Geschäftslogik-Schicht):**
- Beschreibt Geschäftsprozesse und -konzepte in natürlicher Sprache
- Unabhängig von technischer Implementierung
- Beispiel: "Eine Zahlung hat einen Auftraggeber, einen Empfänger, einen Betrag und einen Verwendungszweck"

**Layer 2 — Logical Layer (Logisches Datenmodell):**
- UML-Klassendiagramme beschreiben die Datenstruktur formell
- Definiert Klassen, Attribute, Beziehungen
- Technology-neutral
- Beispiel: `CreditTransfer` hat Attribute `Amount`, `Creditor`, `Debtor`

**Layer 3 — Physical Layer (Physische Repräsentation):**
- Konkrete technische Implementierung des Datenmodells
- Aktuell: **XML** (Hauptformat)
- Weitere mögliche Formate: JSON (in Entwicklung), FIX
- XSD-Schema definiert die exakte XML-Struktur

**Vorteil dieser Architektur:**
Wenn das physische Format wechselt (z.B. von XML zu JSON), bleibt das Datenmodell unverändert. Systeme, die das Datenmodell verstehen, können mit unterschiedlichen physischen Formaten umgehen.

### Nachrichtenklassen und Taxonomie

ISO 20022 organisiert Nachrichten in Klassen ("Business Domains"):

**Für Zahlungsverkehr relevante Klassen:**

| Klasse | Beschreibung | Beispiele |
|---|---|---|
| **pain** | Payments Initiation | pain.001 (SCT), pain.008 (SDD) |
| **pacs** | Payments Clearing and Settlement | pacs.008 (FI-to-FI CT), pacs.009 (Bank-to-Bank) |
| **camt** | Cash Management | camt.052, camt.053, camt.054, camt.056 |
| **acmt** | Account Management | acmt.009 (Kontoeröffnung) |
| **auth** | Authorities (Regulierungsmeldungen) | auth.001 (Zahlungsstatistik) |
| **reda** | Reference Data | reda.001 (Partei-Registrierung) |
| **colr** | Collateral | colr.001 (Sicherheiten) |

**Namenskonvention:**
`[Klasse].[Dreistellige-Nummer].[Versionsnummer]`

Beispiel: `pacs.008.001.09`
- pacs = Klasse (Payments Clearing and Settlement)
- 008 = Nachrichtentyp (FI-to-FI Customer Credit Transfer)
- 001 = immer 001 (historische Konvention)
- 09 = Version 9

### Vorteile gegenüber SWIFT MT-Format

| Aspekt | SWIFT MT (alt) | ISO 20022 (neu) |
|---|---|---|
| Datenstruktur | Freitext-Felder | Strukturierte, typisierte Felder |
| Zeichensatz | SWIFT Character Set (eingeschränkt) | UTF-8 (voller Unicode) |
| Datenmenge | Begrenzt (max. 140 Zeichen Verwendungszweck) | Erweitert (bis zu 9.000 Zeichen Remittance) |
| Adressformat | Freitext | Strukturiert (Straße, Stadt, Land, PLZ) |
| Maschinenlesbarkeit | Eingeschränkt (Parsing erforderlich) | Nativ maschinenlesbar |
| ML/AI-Fähigkeit | Schwierig | Optimal für Machine Learning |
| LEI-Unterstützung | Kein nativer Support | Dediziertes Feld für Legal Entity Identifier |
| Compliance-Daten | Eingeschränkt | Vollständige strukturierte Counterpart-Daten |

### CBPR+ — Cross-Border Payments and Reporting Plus

**CBPR+** ist das SWIFT-Programm zur Migration des grenzüberschreitenden Zahlungsverkehrs von MT-Nachrichten auf ISO 20022 MX-Nachrichten.

**Zeitplan:**
- **November 2022:** Beginn der Coexistenzphase (MT und MX parallel)
- **November 2025:** Ende der Coexistenzphase → nur noch MX
- **Stand 2026:** Migration abgeschlossen

**Was bedeutete die Coexistenzphase?**
In der Coexistenzphase mussten Banken beide Formate unterstützen (senden und empfangen). Nachrichten von MX-Banken mussten bei MT-Banken konvertiert werden und umgekehrt. Dies führte zum "Truncation-Problem" (strukturierte Daten gehen bei MT-Konvertierung verloren).

**CBPR+ Mindestdatenfelder:**
CBPR+ definiert Mindestdatenfelder, die bei der Migration von MT auf MX zu befüllen sind — um Daten nicht zu verlieren und Interoperabilität sicherzustellen.

### ISO 20022 in verschiedenen Systemen

| System | Umstellung auf ISO 20022 | Status |
|---|---|---|
| SEPA (EPC) | Von Anfang an | Aktiv seit 2008 |
| TARGET2/T2 | März 2023 | Abgeschlossen |
| CHAPS (UK) | November 2023 | Abgeschlossen |
| Fedwire (USA) | In Planung | In Vorbereitung |
| CBPR+ (SWIFT) | November 2022–2025 | Abgeschlossen |
| CHIPS (USA) | Teilweise | In Bearbeitung |

## Ablauf / Prozess

```mermaid
graph TD
    A[Business Process<br/>Geschäftsprozess auf Englisch] --> B[UML-Datenmodell<br/>Klassen, Attribute, Beziehungen]
    B --> C[XSD-Schema<br/>XML Schema Definition]
    C --> D[XML-Nachricht<br/>pain.001, pacs.008 etc.]

    subgraph Verwendung der Nachrichten
        D --> E[pain.001<br/>Kunde → Bank]
        D --> F[pacs.008<br/>Bank → Bank via STEP2]
        D --> G[camt.053<br/>Bank → Kunde Kontoauszug]
    end

    style A fill:#E8F4FD
    style D fill:#90EE90
```

## Häufige Missverständnisse

**1. "ISO 20022 ist nur ein XML-Format"**
ISO 20022 ist ein Standards-Framework mit einem business-level Datenmodell. XML ist die aktuelle physische Repräsentation. Das Datenmodell könnte auch in JSON oder anderen Formaten repräsentiert werden.

**2. "Alle Banken sind seit 2025 vollständig auf ISO 20022 migriert"**
Die CBPR+ Coexistenzphase endete November 2025, aber vollständige Implementierung ist ein fortlaufender Prozess. Einige Systeme (z.B. US Fedwire) sind noch in der Übergangsphase.

**3. "ISO 20022 und SWIFT MX sind identisch"**
ISO 20022 ist der globale Standard. SWIFT MX ist die Anwendung von ISO 20022 im SWIFT-Netzwerk (mit SWIFT-spezifischen Ergänzungen wie UETR). Es gibt auch nicht-SWIFT ISO 20022 Implementierungen (z.B. SEPA).

**4. "Mit ISO 20022 sind alle Compliance-Probleme gelöst"**
ISO 20022 verbessert die Datenqualität erheblich. Aber Compliance bleibt ein Prozess — bessere Daten verbessern Screening und AML-Analysen, ersetzen sie aber nicht.

## Querverweise

- Voraussetzung: [SEPA-XML-Formate](sepa-xml-formate.md)
- Vertiefung: [MX-Nachrichten ISO 20022](../stufe-4-international/mx-nachrichten-iso20022.md), [ISO 20022 Vollmigration](../stufe-6-modern/iso20022-vollmigration.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](../stufe-4-international/swift-mt-nachrichten.md), [SWIFT gpi](../stufe-4-international/swift-gpi.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [ISO 20022 Website](https://www.iso20022.org) | Offizielle Standard-Website | ⭐⭐⭐⭐⭐ |
| [SWIFT: CBPR+ Documentation](https://www.swift.com/standards/iso-20022) | SWIFT Migrations-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Nexus: Enabling instant cross-border payments (2021)](https://www.bis.org/cpmi/publ/d193.htm) | BIS Forschungspapier | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie die drei Schichten der ISO 20022-Architektur (Business, Logical, Physical Layer).
2. Was ist der Unterschied zwischen pain-Nachrichten und pacs-Nachrichten, und wann wird jeweils welche verwendet?
3. Nennen Sie drei konkrete Vorteile von ISO 20022 gegenüber dem SWIFT MT-Format.
4. Was war die CBPR+ Coexistenzphase und warum war sie notwendig?
5. Warum entsteht ein "Truncation-Problem", wenn MX-Daten in MT-Nachrichten konvertiert werden müssen?
