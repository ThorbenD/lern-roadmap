---
title: "SEPA Rulebooks"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Die Rolle des EPC als privatrechtlichen Regelsetzer für SEPA erklären können.
> - Alle fünf aktuellen EPC-Rulebooks benennen und deren Inhalt beschreiben.
> - Den jährlichen Versionierungszyklus und das Adherence-Verfahren kennen.
> - Das EPC-Teilnehmerverzeichnis als Erreichbarkeitsquelle einordnen.

## Einordnung

Die SEPA-Rulebooks des EPC bilden das vertragliche Fundament für alle SEPA-Zahlungen. Sie sind technisch-rechtliche Regelwerke, die jeden Aspekt des SEPA-Prozesses von der Nachrichtenstruktur bis zu Rückgaberechten definieren. Für Bankpraktiker ist das Wissen um diese Rulebooks unerlässlich.

## Inhalt

### European Payments Council (EPC) — Governance

**EPC-Struktur:**
- Privatrechtliche Gesellschaft (belgisches Recht)
- Mitglieder: Banken und Zahlungsinstitute aus dem SEPA-Raum
- Finanzierung: Mitgliedsbeiträge
- Entscheidungsgremien: Plenary, Committees (Payment Schemes, Services)

**Aufgaben des EPC:**
- Entwicklung und Pflege der SEPA-Rulebooks
- Betrieb des Adherence Agreement-Systems
- Führung des Teilnehmerverzeichnisses
- Koordination mit EZB, EU-Kommission, EBA

**EPC vs. EU-Gesetzgeber:**
Der EPC ist eine privatrechtliche Organisation — er kann keine Gesetze machen. Die Rulebooks sind vertragliche Vereinbarungen. Die rechtliche Durchsetzungspflicht (z.B. SEPA-Pflicht für Banken) kommt aus EU-Recht (EU 260/2012, PSD2).

### SEPA Rulebooks im Überblick

**1. SCT Rulebook (SEPA Credit Transfer):**
- Regelt SEPA-Überweisungen
- Seit 2008
- Pflichtfeldliste, Ausführungsfristen (D+1), R-Transaktionen
- **Aktuelle Version:** Jährlich im November neue Version

**2. SDD Core Rulebook (SEPA Direct Debit Core):**
- Regelt SEPA-Lastschriften für Privatkunden und gemischte Gruppen
- Seit 2009
- Mandatsverwaltung, Timing-Regeln (D-5/D-2), 8-Wochen-Rückgaberecht
- Pre-Notification (14 Tage Standard)

**3. SDD B2B Rulebook (SEPA Direct Debit Business to Business):**
- Lastschriften nur zwischen Unternehmen
- Kein Verbraucher-Rückgaberecht
- Mandat-Check durch Schuldner-Bank Pflicht
- D-1 Einreichefrist

**4. SCT Inst. Rulebook (SEPA Instant Credit Transfer):**
- Echtzeit-Überweisungen, 10-Sekunden-Limit, 24/7/365
- Seit November 2017
- 100.000 EUR Betragslimit (EPC-Festlegung)
- Interoperabilitätsanforderungen mit TIPS und RT1

**5. SRTP Rulebook (SEPA Request-to-Pay):**
- Request-to-Pay-Dienst (Zahlungsanforderung)
- Seit November 2021
- Kein eigenes Zahlungsinstrument — löst Zahlung (meist SCT Inst.) aus
- Use Cases: E-Invoicing, Utility-Rechnungen, B2B-Fakturen

### Versionierungszyklus

**Jahresrhythmus:**
Der EPC überarbeitet alle Rulebooks jährlich:
- **Einreichungsfrist für Änderungsvorschläge:** Frühjahr (April/Mai)
- **Konsultationsphase:** Sommer
- **Veröffentlichung der neuen Version:** September/Oktober
- **Gültigkeitsbeginn:** November (zweiter Montag im November)

**Übergangszeitraum:**
Banken haben typischerweise 12 Monate Vorlaufzeit zur Implementierung (Veröffentlichung im November eines Jahres → Pflicht im November des Folgejahres). Manchmal werden zwei Versionen parallel unterstützt.

**Versionskennzeichnung:**
`Version [Nummer] [Gültigkeitsdatum]`, z.B. "Version 1.1 — valid from 24 November 2024"

### Adherence Agreement

**Was ist das Adherence Agreement?**
Das Adherence Agreement ist der Vertrag, durch den sich eine Bank oder ein Zahlungsinstitut verpflichtet, ein SEPA-Rulebook einzuhalten. Ohne Adherence Agreement kann eine Bank nicht am jeweiligen SEPA-Instrument teilnehmen.

**Prozess:**
1. Institution beantragt Beitritt beim EPC
2. Unterzeichnung des Adherence Agreements (rechtsbindend)
3. Institution wird im EPC-Teilnehmerverzeichnis gelistet
4. Institution ist für andere SEPA-Teilnehmer erreichbar

**Wer muss beitreten?**
Banken und Zahlungsinstitute, die SCT, SDD etc. anbieten möchten. Reine Empfänger (Beneficiary Banks bei SCT) müssen ebenfalls teilnehmen, um Zahlungen empfangen zu können.

### EPC-Teilnehmerverzeichnis

Das **EPC List of SEPA Scheme Participants** ist eine öffentlich zugängliche Datenbank aller Institutionen, die an SEPA-Schemes teilnehmen:
- Enthält BIC jedes Teilnehmers
- Gibt an, an welchen Schemes der Teilnehmer beteiligt ist (SCT, SDD Core, SDD B2B, SCT Inst.)
- Wird täglich aktualisiert
- Download als XML oder Excel

**Praktische Bedeutung:**
- Banken prüfen Erreichbarkeit: "Kann ich eine SCT Inst. an IBAN X senden?"
- Clearinghäuser (STEP2) nutzen das Verzeichnis für Routing
- Compliance-Abteilungen prüfen Gegenpartei-Teilnahme

## Ablauf / Prozess

```mermaid
graph TD
    EPC[EPC — European Payments Council] --> SCT[SCT Rulebook<br/>Überweisung seit 2008]
    EPC --> SDD_CORE[SDD Core Rulebook<br/>Lastschrift seit 2009]
    EPC --> SDD_B2B[SDD B2B Rulebook<br/>B2B Lastschrift seit 2009]
    EPC --> SCT_INST[SCT Inst. Rulebook<br/>Instant Payment seit 2017]
    EPC --> SRTP[SRTP Rulebook<br/>Request-to-Pay seit 2021]

    EPC --> ADHER[Adherence Agreement<br/>Vertraglicher Beitritt]
    ADHER --> VERZ[EPC Teilnehmerverzeichnis<br/>öffentlich abrufbar]

    SCT --> BANK[Bank unterzeichnet<br/>Adherence Agreement]
    BANK --> VERZ
```

## Häufige Missverständnisse

**1. "Das EPC ist eine EU-Behörde"**
Der EPC ist ein privatrechtliches Unternehmen der Banken. Er hat keine hoheitliche Funktion. Die Verbindlichkeit der Rulebooks ergibt sich aus dem Adherence Agreement (Vertrag), nicht aus staatlichem Recht.

**2. "Alle europäischen Banken sind automatisch SEPA-Teilnehmer"**
Banken müssen dem Adherence Agreement beitreten, um SEPA-fähig zu sein. Für SCT und SDD ist die Teilnahme praktisch obligatorisch (da PSD2/ZAG es vorschreibt), aber formell ein Vertrag.

**3. "Das SRTP-Rulebook definiert ein eigenständiges Zahlungsinstrument"**
SRTP definiert einen "Request-to-Pay-Dienst" — keine eigenständige Zahlung. Die eigentliche Zahlung wird durch SCT, SCT Inst. oder ein anderes Instrument ausgelöst. SRTP ist nur die Anforderungsseite.

**4. "Eine neue Rulebook-Version erfordert sofortige Implementierung"**
Neue Versionen werden mit ausreichend Vorlaufzeit veröffentlicht (typisch 12 Monate). Während der Übergangsphase werden beide Versionen akzeptiert.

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
2. Nennen Sie alle fünf aktuellen EPC SEPA-Rulebooks und beschreiben Sie kurz den Zweck jedes einzelnen.
3. Was ist das Adherence Agreement, und warum ist es für die SEPA-Teilnahme erforderlich?
4. Wie funktioniert der Versionierungszyklus der EPC-Rulebooks?
5. Für welchen Zweck wird das EPC-Teilnehmerverzeichnis in der Praxis verwendet?
