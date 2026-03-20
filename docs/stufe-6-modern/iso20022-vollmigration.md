---
title: "ISO 20022 Vollmigration & Datenreichtum"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT – CBPR+ ISO 20022 Migration Guide (2022–2025)"
  - "Deutsche Bundesbank – T2-Konsolidierung und ISO 20022 Migration (2023)"
  - "ISO 20022 Registration Authority – Message Catalogue"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./ai-fraud-detection.md"
  - "./blockchain-settlement.md"
---

# ISO 20022 Vollmigration & Datenreichtum

## Lernziel

> - Den strukturellen Unterschied zwischen ISO-20022-Nachrichten und Legacy-Formaten (SWIFT MT, DTA)
>   anhand konkreter Feldbeispiele erläutern.
> - Den SWIFT-CBPR+-Migrationsplan und die T2/T2S-Konsolidierung zeitlich einordnen und deren
>   Auswirkungen auf Marktteilnehmer beschreiben.
> - Die neuen Datenfelder in ISO 20022 (LEI, strukturierte Adressen, extended Remittance Information)
>   und deren Mehrwert für AML, Fraud Detection und Reconciliation darlegen.
> - Die wichtigsten Pain Points der Migration (Truncation, Mapping-Lücken, Legacy-Systeme) benennen
>   und typische Lösungsansätze beschreiben.

## Einordnung

ISO 20022 ist ein internationaler Standard für den elektronischen Datenaustausch im Finanzwesen –
entwickelt von der ISO Technical Committee 68. Der Standard definiert eine einheitliche Modellierungs-
methodik (UML-basiert) und XML-/JSON-Nachrichtenformate mit wesentlich mehr strukturierten Daten
als die bisherigen SWIFT-MT-Nachrichten oder nationalen Formate wie DTA. Die globale Migration zu
ISO 20022 ist das größte Infrastrukturprojekt im Zahlungsverkehr seit Jahrzehnten: SWIFT hat die
CBPR+-Koexistenzphase für grenzüberschreitende Zahlungen abgeschlossen (November 2025), und TARGET2
wurde im März 2023 auf ISO 20022 migriert. Der eigentliche Mehrwert liegt nicht im Format selbst,
sondern in den reichhaltigen, strukturierten Daten, die neue Anwendungsfälle in Compliance und
Effizienz ermöglichen.

## Inhalt

### ISO 20022 vs. Legacy-Formate

**SWIFT MT (Message Type):**
Textbasiertes Format aus den 1970er Jahren. Felder sind nummernbasiert (z. B. :50K: für Auftraggeber),
Inhalte sind häufig unstrukturierter Freitext. Zeichenbeschränkungen (SWIFT Charset: nur A-Z, 0-9,
Sonderzeichen begrenzt). Maximale Feldlängen sind restriktiv – Adressen oft abgekürzt oder abgeschnitten.

Beispiel MT103-Feld :70: (Verwendungszweck): Freitext, max. 4×35 Zeichen = 140 Zeichen.

**ISO 20022 pacs.008 (FI Credit Transfer):**
XML-basiert mit striktem Schema. Felder sind semantisch benannt (`CdtTrfTxInf/RmtInf/Strd/CdtrRefInf`).
Strukturierte Verwendungszweck-Referenz (IBAN, Referenznummer), LEI-Felder, vollständige Adressen.
Maximale Remittance Information: 140 × 5 Zeilen = 700 Zeichen, strukturiert.

**DTA (Datenträgeraustausch, Deutschland):**
Legacy-Format für Massenzahlungsverkehr (Lohnzahlungen, Lastschriften). Festes Satzformat, keine
XML-Basis. Vollständig durch SEPA-Formate (pain.001, pain.008) abgelöst.

### SWIFT CBPR+ Migration: Zeitplan

**Cross-Border Payments and Reporting Plus (CBPR+):**
Das SWIFT-Programm für die ISO-20022-Migration im grenzüberschreitenden Interbankverkehr.

| Phase | Zeitraum | Inhalt |
|---|---|---|
| Vorbereitung | 2018–2021 | Standardentwicklung, Pilotteilnehmer |
| Koexistenz-Start | März 2022 | Parallelnutzung MT und ISO 20022 möglich |
| Koexistenz-Phase | März 2022 – Nov. 2025 | MT und MX (ISO 20022) parallel live |
| MT-Abschaltung | November 2025 | MT-Nachrichten für Zahlungen nicht mehr unterstützt |
| Vollständige Migration | Ab 2026 | Nur noch ISO 20022 im SWIFT-Netzwerk für Zahlungen |

In der Koexistenzphase können MT-Sender und MX-Empfänger koexistieren – SWIFT übersetzt (Translation).
Problem: Bei der Übersetzung von MT zu MX gehen strukturierte Daten verloren (Truncation-Problem).

### TARGET2 / T2 Konsolidierung (März 2023)

Die Bundesbank und EZB konsolidierten im März 2023 TARGET2 (RTGS), TARGET2-Securities (T2S) und
TIPS (Instant Payments) zur neuen **T2-Plattform** – vollständig auf ISO-20022-Basis (CLM, RTGS-Komponente).

**Wichtige Änderungen:**
- Alle Interbankzahlungen in Euro über T2 nutzen ISO-20022-Nachrichten (pacs.009, pacs.008)
- Neue Liquidity-Management-Funktionen (Central Liquidity Management, CLM)
- BIC11-Struktur statt BIC8 (vollständiger Identifikator)
- Strukturierte Adressen verpflichtend für neue Nachrichten

### Neue Datenfelder und deren Mehrwert

**Legal Entity Identifier (LEI):**
20-stelliger ISO-17442-Identifier für juristische Personen. In ISO-20022-Nachrichten (pacs.008:
`InitgPty/Id/OrgId/LEIOrBICOrBEI`) eingebettet. Ermöglicht automatisierte Sanktionslistenprüfung
und Unternehmensidentifikation ohne manuelle Namensabgleiche.

**Strukturierte Adressen:**
Statt Freitext-Adressblöcken: separierte Felder für Straße, Hausnummer, PLZ, Stadt, Land (ISO 3166).
Ermöglicht automatisiertes AML-Screening ohne manuelle Adressinterpretation.

**Extended Remittance Information (ERI):**
Strukturierte Verwendungszweckinformationen: Rechnungsnummer, Bestellnummer, Vertragsreferenz –
direkt maschinenlesbar. Automatische Abstimmung im ERP-System des Empfängers wird möglich.

**Datenreichtum-Anwendungsfälle:**

| Anwendungsfall | MT (Alt) | ISO 20022 (Neu) |
|---|---|---|
| AML-Screening | Freitext-Namenssuche, fehleranfällig | LEI-basierter Abgleich, strukturiert |
| Fraud Detection | Begrenzte Daten, viel Falschalarm | Reichhaltige Features für ML-Modelle |
| Reconciliation | Manuelle Zuordnung, Freitextsuche | Automatisch via strukturierter Referenz |
| Sanktionsprüfung | Name + unvollständige Adresse | LEI + vollständige strukturierte Adresse |

### Pain Points der Migration

**Truncation-Problem:**
Bei Übersetzung MX→MT in der Koexistenzphase werden Daten abgeschnitten. Ein ISO-20022-Adressfeld
mit 100 Zeichen wird auf 35 Zeichen des MT-Feldes gekürzt. Downstream-Banken, die noch MT nutzen,
erhalten unvollständige Daten – Compliance-Risiko.

**Mapping-Lücken:**
Nicht alle MT-Felder haben ein direktes ISO-20022-Äquivalent und umgekehrt. Das SWIFT-Mapping-
Dokument ("Mapping of ISO 20022 to MT") definiert Best-Effort-Übersetzungen, aber semantische
Verluste sind unvermeidbar.

**Legacy-System-Integration:**
Viele Banken und Unternehmen betreiben ERP-Systeme, die nur MT oder proprietäre Formate verarbeiten.
Integration bedeutet: Middleware-Layer, Formatkonvertierung, Datenmapping – erhebliche Investitionen.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant OrderingBank as Auftraggeber-Bank (DE)
    participant SWIFT as SWIFT / T2
    participant CorrespondentBank as Korrespondenzbank (US)
    participant BeneficiaryBank as Empfänger-Bank (US)

    Note over OrderingBank: pacs.008 ISO 20022 (XML)
    OrderingBank->>SWIFT: pacs.008 – FI Credit Transfer
    Note right of SWIFT: Felder: LEI, strukturierte Adresse,<br/>RemittanceInfo, LEI Auftraggeber
    SWIFT->>CorrespondentBank: pacs.008 weitergeleitet (ISO 20022)
    CorrespondentBank->>CorrespondentBank: AML-Check mit LEI + strukturierten Daten
    CorrespondentBank->>BeneficiaryBank: pacs.008 – Final Leg
    BeneficiaryBank->>BeneficiaryBank: Gutschrift + automatische Reconciliation
    BeneficiaryBank-->>CorrespondentBank: pacs.002 – Payment Status Report
    CorrespondentBank-->>SWIFT: pacs.002 Statusrückmeldung
    SWIFT-->>OrderingBank: pacs.002 – Confirmed
```

## Häufige Missverständnisse

**Missverständnis 1: „ISO 20022 ist nur ein neues Dateiformat – der Inhalt bleibt gleich."**
Richtigstellung: ISO 20022 ist nicht nur ein Formatwechsel, sondern ein semantischer Paradigmen-
wechsel. Der Standard verpflichtet Sender, Daten strukturiert und vollständig mitzugeben
(LEI, strukturierte Adressen, Remittance-Referenzen). Der Mehrwert entsteht erst, wenn alle
Beteiligten diese Felder befüllen und auswerten – nicht allein durch die Formatumstellung.

**Missverständnis 2: „Nach der SWIFT CBPR+-Migration im November 2025 ist die ISO-20022-Migration
abgeschlossen."**
Richtigstellung: November 2025 ist das Ende der Koexistenzphase für SWIFT-MT-Zahlungsnachrichten
(Category 1 = Customer Transfers, Category 2 = Bank Transfers). Andere MT-Nachrichtenkategorien
(z. B. Securities, MT7xx für Dokumentargeschäfte) folgen einem separaten Zeitplan. Nationale
Clearing-Systeme, ERP-Integrationen und interne Bankverarbeitungssysteme müssen separat migriert
werden – ein Prozess, der bis 2030 andauern kann.

**Missverständnis 3: „Die Übersetzung zwischen MT und ISO 20022 in der Koexistenzphase ist verlustfrei."**
Richtigstellung: SWIFT's Translation Service übersetzt Best-Effort, aber Datenverlust ist systemisch.
Insbesondere Adressen, Verwendungszwecke und strukturierte Referenzen werden abgeschnitten oder
vereinfacht. Das Truncation-Problem schafft Compliance-Risiken, da AML-Systeme auf abgeschnittenen
Daten keine vollständige Prüfung durchführen können.

## Querverweise

- Voraussetzung: [SWIFT Grundlagen und MT-Nachrichten](../stufe-3-international/swift-mt-nachrichten.md)
- Vertiefung: [KI in Fraud Detection](./ai-fraud-detection.md)
- Verwandte Themen: [Open Banking APIs](./open-banking-apis.md), [Request to Pay](./request-to-pay.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT CBPR+ Migration Programme](https://www.swift.com/standards/iso-20022/iso-20022-programme) | SWIFT-Programmdokumentation | ⭐⭐⭐⭐⭐ |
| [Deutsche Bundesbank – T2 Konsolidierung](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/target2/t2-konsolidierung) | Bundesbank-Dokumentation | ⭐⭐⭐⭐⭐ |
| [ISO 20022 Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Standardregistry | ⭐⭐⭐⭐⭐ |
| [EPC – SEPA Instant Credit Transfer pacs.008](https://www.europeanpaymentscouncil.eu/what-we-do/other-schemes/sepa-instant-credit-transfer) | EPC-Dokumentation | ⭐⭐⭐⭐ |
| [GLEIF – Legal Entity Identifier](https://www.gleif.org/de/about-lei/introducing-the-legal-entity-identifier-lei) | GLEIF-Ressource | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das "Truncation-Problem" in der ISO-20022-CBPR+-Koexistenzphase: Warum entsteht es, und
   welche konkreten Compliance-Risiken folgen daraus?
2. Welche neuen Datenfelder bringt ISO 20022 gegenüber SWIFT MT103, und wie verbessern sie AML-
   Screening und Reconciliation in der Praxis?
3. Was ist der Legal Entity Identifier (LEI), und warum ist er im Kontext der ISO-20022-Migration
   für Sanktionsprüfungen wertvoller als ein Firmenname?
4. Erkläre den Unterschied zwischen der T2-Konsolidierung (März 2023) und der SWIFT CBPR+-Migration
   (November 2025): Was wurde wann migriert und von welchen Akteuren?
5. Warum ist der eigentliche Mehrwert von ISO 20022 nicht das XML-Format selbst, und welche
   Voraussetzungen müssen erfüllt sein, damit der Datenreichtum tatsächlich genutzt werden kann?
