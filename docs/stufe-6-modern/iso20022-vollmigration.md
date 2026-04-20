---
title: "ISO 20022 Vollmigration & Datenreichtum"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT – CBPR+ ISO 20022 Migration Guide (2022–2025)"
  - "Deutsche Bundesbank – T2-Konsolidierung und ISO 20022 Migration (2023)"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./ai-fraud-detection.md"
---

# ISO 20022 Vollmigration & Datenreichtum

## Lernziel

> - Den strukturellen Unterschied zwischen ISO 20022 und SWIFT MT erläutern.
> - Den CBPR+-Migrationsplan und T2-Konsolidierung zeitlich einordnen.
> - Das Truncation-Problem und den Mehrwert neuer Datenfelder (LEI, strukturierte Adressen) beschreiben.

## Einordnung

ISO 20022 ist der internationale Datenaustauschstandard (XML/JSON, UML-basiert) für den Zahlungsverkehr. T2 migrierte März 2023. SWIFT CBPR+ Koexistenzphase endet **November 2025** — danach nur noch MX für Zahlungen.

## Inhalt

### SWIFT CBPR+ Migrationsplan

| Phase | Zeitraum | Inhalt |
|---|---|---|
| Koexistenz-Start | März 2022 | MT und MX parallel live |
| MT-Abschaltung | November 2025 | MT für Zahlungen nicht mehr unterstützt |
| Vollständige Migration | Ab 2026 | Nur noch ISO 20022 |

**Truncation-Problem:** Bei Übersetzung MX→MT in der Koexistenzphase werden Daten abgeschnitten (z.B. 100-Zeichen-Adresse → 35 Zeichen). Compliance-Risiko: AML-Systeme prüfen unvollständige Daten.

### Datenreichtum-Mehrwert

| Anwendungsfall | MT (Alt) | ISO 20022 (Neu) |
|---|---|---|
| AML-Screening | Freitext-Namenssuche | **LEI**-basierter Abgleich |
| Sanktionsprüfung | Name + unvollständige Adresse | LEI + strukturierte Adresse |
| Reconciliation | Manuelle Freitextsuche | Automatisch via strukturierter Referenz |
| Fraud Detection | Begrenzte Features | Reichhaltige ML-Features |

**Neue Felder:** LEI (20-stellig, ISO 17442), strukturierte Adressen (Straße/PLZ/Land getrennt), Extended Remittance Information (Rechungs-/Bestellnummer maschinenlesbar).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant OrderingBank as Auftraggeber-Bank (DE)
    participant SWIFT as SWIFT / T2
    participant CorrespondentBank as Korrespondenzbank (US)
    participant BeneficiaryBank as Empfänger-Bank

    OrderingBank->>SWIFT: pacs.008 (LEI, strukturierte Adresse, RemittanceInfo)
    SWIFT->>CorrespondentBank: pacs.008 weitergeleitet
    CorrespondentBank->>CorrespondentBank: AML-Check mit LEI + strukturierten Daten
    CorrespondentBank->>BeneficiaryBank: pacs.008 Final Leg
    BeneficiaryBank->>BeneficiaryBank: Gutschrift + automatische Reconciliation
    BeneficiaryBank-->>OrderingBank: pacs.002 – Confirmed
```

## Häufige Missverständnisse

**„ISO 20022 ist nur ein neues Dateiformat."** ISO 20022 ist ein semantischer Paradigmenwechsel — der Mehrwert entsteht erst, wenn alle Beteiligten die strukturierten Felder befüllen und auswerten.

**„Nach November 2025 ist die Migration abgeschlossen."** Nur MT-Zahlungskategorien (Cat. 1/2). Securities (MT7xx), nationale ERP-Systeme und interne Bankverarbeitung folgen separaten Zeitplänen — bis 2030.

## Querverweise

- Vertiefung: [KI in Fraud Detection](./ai-fraud-detection.md)
- Verwandte Themen: [Open Banking APIs](./open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT CBPR+ Migration Programme](https://www.swift.com/standards/iso-20022/iso-20022-programme) | SWIFT-Dokumentation | ⭐⭐⭐⭐⭐ |
| [ISO 20022 Message Catalogue](https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive) | ISO-Registry | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das Truncation-Problem in der CBPR+-Koexistenzphase und welche Compliance-Risiken daraus folgen.
2. Welche neuen Felder bringt ISO 20022, und wie verbessern LEI und strukturierte Adressen AML-Screening?
3. Warum ist der eigentliche Mehrwert von ISO 20022 nicht das XML-Format selbst?
