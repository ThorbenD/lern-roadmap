---
title: "TARGET2-Securities (T2S)"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB: T2S User Detailed Functional Specifications"
  - "EZB: T2S Annual Statistics"
  - "BIS CPMI: Securities settlement systems worldwide"
verwandte_themen:
  - "target2-vertieft.md"
  - "../stufe-1-fundamentals/clearing-vs-settlement.md"
  - "../stufe-7-experten/intraday-liquiditaet.md"
---

# TARGET2-Securities (T2S)

## Lernziel

> - T2S als europäische Wertpapierabwicklungsplattform erklären.
> - Das DvP-Prinzip (Delivery versus Payment) und seine Risikoelimination verstehen.
> - Verbindung T2S (Wertpapierseite) und T2/TARGET2 (Geldseite) beschreiben.

## Einordnung

T2S zentralisiert die Wertpapierabwicklung auf einer gemeinsamen europäischen Plattform. Durch simultanes DvP-Settlement werden Principal Risk eliminiert und grenzüberschreitende Wertpapiergeschäfte vereinfacht.

## Inhalt

### Kernmerkmale T2S

| Merkmal | Wert |
|---|---|
| Betreiber | EZB/Eurosystem |
| Start | 2015 (vollständig 2017) |
| Prinzip | **DvP** — simultane Lieferung + Zahlung |
| Teilnehmer | CSDs (nicht Privatanleger direkt) |
| Währungen | EUR, DKK, HUF, RON |

### Das DvP-Prinzip

**Problem ohne DvP:** Käufer zahlt, Verkäufer liefert Wertpapiere — zeitversetzt → Principal Risk (voller Betrag in Gefahr).

**DvP-Lösung:** Beide Seiten simultan und bedingt:
- Wenn Wertpapier geliefert wird, wird Geld automatisch transferiert
- Kein einseitiges Settlement möglich → kein Principal Risk

T2S nutzt DvP Modell 1: Gross-DvP in Echtzeit (Wertpapiere und Geld einzeln, sofort).

### Wichtige T2S-CSDs (Auswahl)

| CSD | Land |
|---|---|
| Clearstream Banking AG (CBF) | Deutschland |
| Euroclear France (ESES) | Frankreich |
| Monte Titoli | Italien |
| IBERCLEAR | Spanien |
| SIX SIS | Schweiz (Nicht-EU) |
| VP Securities | Dänemark (DKK) |

Nicht in T2S: Euroclear UK (Crest, post-Brexit).

### Geldseite: DCA in T2S

Ähnlich wie DCA in TIPS: Spezialkonto für die Geldseite von Wertpapiergeschäften, verknüpft mit dem PM-Account in T2. Trennung gewährleistet, dass Wertpapier-Geldpositionen nicht mit Zahlungsverkehrs-Liquidität vermischt werden.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Käufer as Käufer-Depotbank
    participant T2S as T2S Plattform
    participant Verkäufer as Verkäufer-Depotbank

    Käufer->>T2S: Settlement-Instruktion:<br/>Geld liefern + Wertpapiere empfangen
    Verkäufer->>T2S: Settlement-Instruktion:<br/>Geld empfangen + Wertpapiere liefern

    Note over T2S: DvP-Matching:<br/>Beide Instruktionen übereinstimmend?

    T2S->>T2S: Simultanes Settlement:<br/>DCA Käufer −1 Mio EUR<br/>DCA Verkäufer +1 Mio EUR<br/>Depot Käufer +1000 Anleihen<br/>Depot Verkäufer −1000 Anleihen

    Note over T2S: FINAL und SIMULTAN — kein Principal Risk!
    T2S->>Käufer: Bestätigung
    T2S->>Verkäufer: Bestätigung
```

## Häufige Missverständnisse

**„T2S ist für Privatanleger zugänglich."** T2S ist Großhandels-Infrastruktur für CSDs und deren Mitglieder (Banken, Broker). Privatanleger sehen T2S nicht direkt.

**„Alle europäischen CSDs sind in T2S."** UK (Crest) ist nach Brexit nicht dabei. Nicht alle non-EU-CSDs haben sich angeschlossen.

## Querverweise

- Voraussetzung: [TARGET2 vertieft](target2-vertieft.md), [Clearing vs. Settlement](../stufe-1-fundamentals/clearing-vs-settlement.md)
- Vertiefung: [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [TIPS und Instant Settlement](tips-instant-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB: T2S Dokumentation](https://www.ecb.europa.eu/paym/target/t2s/html/index.en.html) | EZB-Dokumentation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Delivery vs. Payment (1992)](https://www.bis.org/cpmi/publ/d06.htm) | BIS-Grundlagenpapier | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist das DvP-Prinzip und welches Risiko eliminiert es?
2. Warum sind DCAs in T2S notwendig, und wie unterscheiden sie sich von PM-Accounts in T2?
3. Wer sind die Direktteilnehmer von T2S, und warum sind Privatanleger nicht direkt beteiligt?
