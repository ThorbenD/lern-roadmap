---
title: "EMZ der Deutschen Bundesbank"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Deutsche Bundesbank: Unbarer Zahlungsverkehr (2024)"
  - "Bundesbank: Hintergrundinformationen zum SEPA-Clearing"
  - "EBA Clearing: STEP2 Documentation"
verwandte_themen:
  - "../stufe-1-fundamentals/rtgs-grundlagen.md"
  - "step2-euro1.md"
  - "../stufe-3-europa/target2-vertieft.md"
---

# EMZ der Deutschen Bundesbank

## Lernziel

> - Die historische und aktuelle Funktion des EMZ (Elektronischer Massenzahlungsverkehr) der Bundesbank erläutern können.
> - Den Unterschied zwischen EMZ (Massenzahlungen) und RTGSplus/TARGET2 (Großbeträge) verstehen.
> - Die aktuellen Verarbeitungszyklen und Teilnehmermodelle kennen.
> - Die Verbindung zwischen nationalem SEPA-Clearing und STEP2 (pan-europäisch) einordnen.

## Einordnung

Der EMZ der Deutschen Bundesbank war jahrzehntelang die zentrale Clearinginfrastruktur für den deutschen Massenzahlungsverkehr. Mit der SEPA-Migration und der Öffnung für pan-europäisches Clearing hat sich seine Rolle verändert. Das Verständnis des EMZ ist wichtig für den historischen Kontext und die aktuelle Struktur des deutschen Zahlungsverkehrs.

## Inhalt

### Was ist der EMZ?

**EMZ = Elektronischer Massenzahlungsverkehr** der Deutschen Bundesbank.

Der EMZ war das nationale Clearing-System der Bundesbank für Massenzahlungen (Überweisungen, Lastschriften, Scheckinkasso). Er verarbeitete täglich Millionen von Transaktionen für alle deutschen Kreditinstitute.

**Historische Bedeutung:**
- Bis 2016: Eigenständiges nationales Clearinghaus der Bundesbank
- Seit SEPA-Migration: Die Bundesbank nutzt STEP2 von EBA Clearing für das SEPA-Clearing
- Der Begriff "EMZ" wird heute informell für die SEPA-Clearing-Dienste der Bundesbank verwendet

### Historische Entwicklung

**Vor SEPA (bis 2014):**
- EMZ verarbeitete nationale Überweisungen (Überweisungsträger), Lastschriften und Schecks
- Separate nationale Formate (DTAUS für Überweisungen und Lastschriften)
- Verarbeitungszyklen: meist ein Zyklus täglich
- Settlement via RTGSplus (Bundesbank's RTGS-System, heute: Teil von T2)

**SEPA-Migration (2014):**
- Alle nationalen Formate wurden durch SEPA-Formate (ISO 20022) abgelöst
- Bundesbank migrierte ihren EMZ-Dienst auf SEPA-konforme Verarbeitung
- Verbindung zu STEP2 (EBA Clearing) für europaweites Clearing

**2016: Einstellung des klassischen nationalen EMZ:**
- Die Bundesbank hat 2016 ihren eigenständigen nationalen Clearing-Dienst (die klassische EMZ-Plattform) eingestellt
- Verbleibende Funktion: Die Bundesbank betreibt eine SEPA-Clearing-Infrastruktur, die auf STEP2 aufsetzt oder direkt bietet

### Aktuelle Funktion des SEPA-Clearings der Bundesbank

Die Bundesbank bietet deutschen Banken heute SEPA-Clearing-Dienste als **nationaler Zugangspunkt zu STEP2** an:

**Direkte Teilnahme:**
Größere Banken können direkten Zugang zu STEP2 (EBA Clearing) haben oder über die Bundesbank als Intermediär abrechnen.

**Indirekte Teilnahme:**
Kleinere Banken, die keinen direkten STEP2-Zugang haben, nutzen die Bundesbank als "Clearing House" — sie liefern ihre SEPA-Zahlungen an die Bundesbank, die diese bündelt und an STEP2 weiterleitet.

**Verarbeitungszyklen (STEP2 hat mehrere Zyklen täglich):**
STEP2 bietet seit der Einführung von Intraday-Clearing mehrere Verarbeitungszyklen:
- Früh-Zyklus (z.B. 6:00 Uhr): Überweisungen aus der Nacht
- Mittag-Zyklus (z.B. 12:00 Uhr): Tagsüber eingegangene Aufträge
- Abend-Zyklus: Abendliches Processing

Die genauen Zeiten variieren und werden von EBA Clearing festgelegt.

### Teilnehmermodelle

**Direkte Teilnehmer:**
Banken mit direktem Anschluss an das Clearinghaus (STEP2 oder Bundesbank-Gateway):
- Größere Geschäftsbanken (Deutsche Bank, Commerzbank etc.)
- Landesbanken (für Sparkassen-Verbund)
- DZ BANK (für Genossenschafts-Verbund)

**Indirekte Teilnehmer:**
Banken ohne eigene Direktverbindung:
- Kleinere Sparkassen und Volksbanken
- Reichen Zahlungen über ihr Verbundinstitut (Landesbank/DZ BANK) oder über die Bundesbank ein

**Addressable BIC:**
Banken, die im Rahmen einer Korrespondenzbeziehung über einen direkten Teilnehmer erreichbar sind, ohne selbst am Clearinghaus teilzunehmen.

### Abgrenzung EMZ vs. TARGET2/T2

| Merkmal | EMZ / SEPA-Clearing | TARGET2 / T2 (RTGSplus) |
|---|---|---|
| Zahlungstyp | Massenzahlungen (SCT, SDD) | Großbetragszahlungen |
| Betragsgröße | Typisch < 100.000 EUR | Millionen bis Milliarden EUR |
| Settlement-Typ | Deferred Net Settlement (DNS) | Real-Time Gross Settlement (RTGS) |
| Finalität | End-of-Zyklus | Sofort |
| Volumen | Millionen Transaktionen/Tag | Hunderttausende Transaktionen/Tag |
| Infrastruktur | STEP2 (EBA Clearing) + Bundesbank-Gateway | T2 (EZB) |

### Verbindung EMZ ↔ STEP2 ↔ TARGET2

Das Zusammenspiel:
1. Kundenzahlungen gehen bei den Banken ein
2. Banken leiten diese als SCT/SDD-Nachrichten an ihr Clearinghaus (STEP2 via Bundesbank-Gateway oder direkt)
3. STEP2 clearet (verarbeitet, routet, berechnet Nettopositionen)
4. Am Ende jedes Zyklus werden Nettopositionen via TARGET2/T2 in Zentralbankgeld setteld

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Kundenzahlungen
        VB[Volksbank Muster]
        SP[Sparkasse Nord]
        DB[Deutsche Bank]
    end

    subgraph Zugangswege
        DZBANK_GW[DZ BANK Gateway<br/>indirekte Teilnahme]
        LB_GW[Landesbank Gateway<br/>indirekte Teilnahme]
        DB_DIR[Direktteilnahme]
    end

    subgraph Clearing
        STEP2[STEP2<br/>EBA Clearing<br/>pan-europäisches ACH]
        BuBa_GW[Bundesbank Gateway<br/>SEPA-Clearing-Dienst]
    end

    subgraph Settlement
        T2[TARGET2 / T2<br/>RTGS der EZB<br/>Zentralbankgeld]
    end

    VB --> DZBANK_GW
    SP --> LB_GW
    DB --> DB_DIR

    DZBANK_GW --> STEP2
    LB_GW --> BuBa_GW
    BuBa_GW --> STEP2
    DB_DIR --> STEP2

    STEP2 -->|Nettopositionen| T2
    T2 -->|Settlement final| STEP2
```

## Häufige Missverständnisse

**1. "EMZ und TARGET2 sind beide RTGS-Systeme"**
Nein. TARGET2 ist ein RTGS-System. Der EMZ (heute STEP2-basiertes Clearing) ist ein ACH (DNS-System), das Zahlungen sammelt und in Zyklen mit Nettopositionen in TARGET2 setteld.

**2. "Der EMZ existiert noch als eigenständiges nationales System"**
Der klassische EMZ wurde 2016 eingestellt. Was heute existiert, ist ein Bundesbank-Gateway-Dienst zu STEP2 — kein eigenständiges nationales Clearinghaus mehr.

**3. "Alle deutschen Banken sind direkte STEP2-Teilnehmer"**
Die meisten kleineren Sparkassen und Volksbanken sind indirekte Teilnehmer über ihre Verbundinstitute (Landesbanken, DZ BANK). Direkte STEP2-Teilnahme erfordert erhebliche technische Investitionen.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [STEP2 und EURO1](step2-euro1.md), [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md)
- Verwandte Themen: [Deutsches Bankensystem](../stufe-1-fundamentals/deutsches-bankensystem.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank: Unbarer Zahlungsverkehr](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr) | Offizielle Bundesbank-Seite | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: STEP2](https://www.ebaclearing.eu/services/step2/) | Branchendokument | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Zahlungsverkehrsstatistik](https://www.bundesbank.de/de/statistiken/banken-und-andere-finanzielle-institute/zahlungsverkehr) | Statistik | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was war die historische Funktion des EMZ, und warum wurde die klassische Plattform 2016 eingestellt?
2. Wie partizipieren kleine Sparkassen heute am SEPA-Clearing, wenn sie keinen direkten STEP2-Zugang haben?
3. Was ist der Unterschied zwischen dem Clearing-System (STEP2/EMZ) und dem Settlement-System (TARGET2/T2)?
4. Erklären Sie den Datenfluss von einer Kundenüberweisung bis zum Settlement in Zentralbankgeld.
5. Warum hat die Bundesbank heute keine vollständig eigenständige nationale Clearing-Plattform mehr?
