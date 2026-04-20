---
title: "SEPA Rulebooks"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC: SCT Rulebook (2024)"
  - "EPC: SDD Core Rulebook (2024)"
  - "EPC: SCT Inst. Rulebook (2024)"
verwandte_themen:
  - "sepa-geschichte-ziele.md"
  - "../stufe-2-inland/ueberweisung-dauerauftrag.md"
  - "../stufe-2-inland/lastschrift-sepa.md"
---

# SEPA Rulebooks

## Lernziel

> - Rolle des EPC als privatrechtlichen Regelsetzer für SEPA erklären.
> - Alle fünf aktuellen EPC-Rulebooks benennen und ihren Inhalt beschreiben.
> - Versionierungszyklus und Adherence-Verfahren kennen.

## Einordnung

Die SEPA-Rulebooks des EPC bilden das vertragliche Fundament für alle SEPA-Zahlungen. Der EPC ist eine privatrechtliche Organisation — seine Rulebooks sind vertragliche Vereinbarungen, keine Gesetze. Die rechtliche Pflicht zur SEPA-Teilnahme kommt aus EU-Recht (EU 260/2012, PSD2).

## Inhalt

### Die fünf EPC-Rulebooks

| Rulebook | Instrument | Seit | Kernregeln |
|---|---|---|---|
| **SCT** | SEPA-Überweisung | 2008 | Pflichtfelder, D+1, R-Transaktionen |
| **SDD Core** | Lastschrift (alle Kunden) | 2009 | Mandat, D−5/D−2, 8-Wochen-Rückgabe |
| **SDD B2B** | Lastschrift (nur Unternehmen) | 2009 | D−1, Mandate-Check Pflicht, kein Rückgaberecht |
| **SCT Inst.** | Instant-Überweisung | 2017 | 10 Sek., 24/7, 100.000 EUR, TIPS/RT1 |
| **SRTP** | Request-to-Pay | 2021 | Kein eigenes Zahlungsinstrument — löst SCT/SCT Inst. aus |

### Versionierungszyklus (Jahresrhythmus)

1. April/Mai: Einreichung von Änderungsvorschlägen
2. Sommer: Konsultationsphase
3. September/Oktober: Veröffentlichung neuer Version
4. **November (2. Montag):** Gültigkeitsbeginn

Banken haben typisch **12 Monate** Vorlaufzeit für die Implementierung.

### Adherence Agreement

Das Adherence Agreement ist der Vertrag, durch den sich eine Bank zur Einhaltung eines Rulebooks verpflichtet. Ohne Adherence Agreement kann eine Bank nicht am jeweiligen SEPA-Instrument teilnehmen. Nach Beitritt wird die Bank im **EPC-Teilnehmerverzeichnis** (öffentlich, tägliche Aktualisierung, BIC-basiert) gelistet.

Das Verzeichnis zeigt an, an welchen Schemes eine Bank teilnimmt — Grundlage für das Routing in STEP2 und für Erreichbarkeits-Checks.

## Ablauf / Prozess

```mermaid
graph TD
    EPC[EPC — European Payments Council] --> SCT[SCT Rulebook<br/>Überweisung seit 2008]
    EPC --> SDD_CORE[SDD Core Rulebook<br/>Lastschrift seit 2009]
    EPC --> SDD_B2B[SDD B2B Rulebook<br/>B2B Lastschrift seit 2009]
    EPC --> SCT_INST[SCT Inst. Rulebook<br/>Instant seit 2017]
    EPC --> SRTP[SRTP Rulebook<br/>Request-to-Pay seit 2021]

    EPC --> ADHER[Adherence Agreement<br/>Vertraglicher Beitritt]
    ADHER --> VERZ[EPC Teilnehmerverzeichnis<br/>öffentlich, BIC-basiert]
```

## Häufige Missverständnisse

**„Der EPC ist eine EU-Behörde."** Der EPC ist ein privatrechtliches Unternehmen (belgisches Recht). Die Verbindlichkeit der Rulebooks ergibt sich aus dem Adherence Agreement (Vertrag), nicht aus staatlichem Recht.

**„SRTP ist ein eigenständiges Zahlungsinstrument."** SRTP definiert nur eine Zahlungsanforderung — die eigentliche Zahlung wird durch SCT, SCT Inst. o.ä. ausgelöst. SRTP ist nur die Anforderungsseite.

## Querverweise

- Voraussetzung: [SEPA Geschichte und Ziele](sepa-geschichte-ziele.md)
- Vertiefung: [SEPA-Verordnung](sepa-verordnung.md), [SEPA-XML-Formate](../stufe-2-inland/sepa-xml-formate.md)
- Verwandte Themen: [Request-to-Pay](../stufe-6-modern/request-to-pay.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC Rulebook-Dokumentenbibliothek](https://www.europeanpaymentscouncil.eu/document-library/rulebooks) | EPC-Regelwerke | ⭐⭐⭐⭐⭐ |
| [EPC Teilnehmerverzeichnis](https://www.europeanpaymentscouncil.eu/document-library/registers/register-participants) | EPC-Datenbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist der EPC und welche rechtliche Natur haben seine Rulebooks?
2. Nennen Sie alle fünf EPC-Rulebooks und beschreiben Sie kurz den Zweck jedes einzelnen.
3. Was ist das Adherence Agreement, und für welchen Zweck wird das EPC-Teilnehmerverzeichnis genutzt?
