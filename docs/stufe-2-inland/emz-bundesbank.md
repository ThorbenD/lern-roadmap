---
title: "EMZ der Deutschen Bundesbank"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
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

> - Historische und aktuelle Funktion des EMZ erläutern.
> - EMZ/SEPA-Clearing (DNS) von TARGET2/T2 (RTGS) abgrenzen.
> - Direkte und indirekte STEP2-Teilnahme erklären.

## Einordnung

Der **EMZ (Elektronischer Massenzahlungsverkehr)** war jahrzehntelang die zentrale Clearinginfrastruktur für den deutschen Massenzahlungsverkehr. 2016 wurde die klassische Plattform eingestellt — heute fungiert die Bundesbank als STEP2-Gateway für deutsche Banken ohne Direktzugang.

## Inhalt

### Historische Entwicklung

- **Vor 2014:** Eigenständiges nationales Clearinghaus, DTAUS-Formate (Datenträger-Austauschverfahren)
- **2014:** SEPA-Migration auf ISO 20022, Verbindung zu STEP2 (EBA Clearing)
- **2016:** Klassischer EMZ eingestellt — Bundesbank wird Gateway-Dienst zu STEP2

### Aktuelle Funktion

Die Bundesbank bietet deutschen Banken heute einen **STEP2-Zugangsdienst**:

- **Direkte Teilnehmer** (Deutsche Bank, Landesbanken, DZ BANK): eigene STEP2-Verbindung
- **Indirekte Teilnehmer** (Sparkassen, Volksbanken): über Verbundinstitut (Landesbank/DZ BANK) oder Bundesbank-Gateway

STEP2 verarbeitet mehrere Intraday-Zyklen (Früh, Mittag, Abend) und setteld Nettopositionen via TARGET2/T2 in Zentralbankgeld.

### EMZ / SEPA-Clearing vs. TARGET2/T2

| Merkmal | SEPA-Clearing (STEP2) | TARGET2 / T2 |
|---|---|---|
| Zahlungstyp | Massenzahlungen (SCT, SDD) | Großbetragszahlungen |
| Settlement-Typ | **DNS** (Deferred Net) | **RTGS** (Echtzeit Brutto) |
| Finalität | End-of-Zyklus | Sofort |
| Volumen | Millionen Transaktionen/Tag | Hunderttausende/Tag |
| Infrastruktur | STEP2 + Bundesbank-Gateway | T2 (EZB) |

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Kundenzahlungen
        VB[Volksbank]
        SP[Sparkasse]
        DB[Deutsche Bank]
    end

    subgraph Zugangswege
        DZBANK_GW[DZ BANK Gateway]
        LB_GW[Landesbank Gateway]
        DB_DIR[Direktteilnahme]
        BuBa_GW[Bundesbank Gateway]
    end

    subgraph Clearing + Settlement
        STEP2[STEP2 — EBA Clearing]
        T2[TARGET2 / T2]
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

**„EMZ und TARGET2 sind beide RTGS-Systeme."** TARGET2 ist RTGS. Der EMZ/STEP2-Dienst ist ein ACH (DNS): sammelt Zahlungen, nettet sie, und setteld die Nettopositionen zyklisch in TARGET2.

**„Der EMZ existiert noch als eigenständiges nationales System."** Der klassische EMZ wurde 2016 eingestellt. Was heute existiert, ist ein Bundesbank-Gateway-Dienst zu STEP2.

## Querverweise

- Voraussetzung: [RTGS-Grundlagen](../stufe-1-fundamentals/rtgs-grundlagen.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [STEP2 und EURO1](step2-euro1.md), [TARGET2 vertieft](../stufe-3-europa/target2-vertieft.md)
- Verwandte Themen: [Deutsches Bankensystem](../stufe-1-fundamentals/deutsches-bankensystem.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank: Unbarer Zahlungsverkehr](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr) | Offizielle Seite | ⭐⭐⭐⭐⭐ |
| [EBA Clearing: STEP2](https://www.ebaclearing.eu/services/step2/) | Branchendokument | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was war die historische Funktion des EMZ, und warum wurde die klassische Plattform 2016 eingestellt?
2. Wie partizipieren kleine Sparkassen heute am SEPA-Clearing, wenn sie keinen direkten STEP2-Zugang haben?
3. Was ist der fundamentale Unterschied zwischen dem SEPA-Clearing (STEP2/DNS) und dem Settlement (TARGET2/RTGS)?
