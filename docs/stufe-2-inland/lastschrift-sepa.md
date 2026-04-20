---
title: "SEPA-Lastschrift (SDD Core und SDD B2B)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC SDD Core Rulebook (2024)"
  - "EPC SDD B2B Rulebook (2024)"
  - "PSD2 Art. 76–77 (Erstattungsrecht)"
verwandte_themen:
  - "ueberweisung-dauerauftrag.md"
  - "sepa-xml-formate.md"
  - "../stufe-1-fundamentals/valuta-wertstellung.md"
---

# SEPA-Lastschrift (SDD Core und SDD B2B)

## Lernziel

> - Ablauf einer SEPA-Lastschrift (Core und B2B) mit Timing-Anforderungen beschreiben.
> - Das SEPA-Mandat — Pflichtfelder und Verwaltungspflichten — erläutern.
> - Rückgaberechte (8 Wochen / 13 Monate) und Unterschiede Core vs. B2B kennen.

## Einordnung

Bei der Lastschrift initiiert der **Gläubiger** den Einzug vom Konto des **Schuldners** — das Gegenteil der Überweisung. Voraussetzung ist stets ein gültiges SEPA-Lastschriftmandat. Das Mandatssystem und die strikten Timing-Regeln unterscheiden SDD fundamental von SCT.

## Inhalt

### Das Mandat (Pflichtfelder)

| Feld | Beschreibung |
|---|---|
| Mandat-Referenz | Eindeutig beim Gläubiger, max. 35 Zeichen |
| Creditor Identifier (CI) | DE + 2 Prüfziffern + ZZZ + 11 Stellen |
| IBAN des Schuldners | ISO 13616 |
| Art des Mandats | Einmalig (one-off) oder Wiederkehrend (recurrent) |
| Unterschrift / Datum | Handschriftlich oder elektronisch |

**Pre-Notification SDD Core:** Gläubiger informiert Schuldner min. **14 Tage** vor Einzug (z. B. auf Rechnung).

### SDD Core vs. SDD B2B im Vergleich

| Merkmal | SDD Core | SDD B2B |
|---|---|---|
| Zielgruppe | Alle (inkl. Privatkunden) | Nur Unternehmen |
| Einreichefrist first/one-off | **D−5** Bankarbeitstage | **D−1** Bankarbeitstag |
| Einreichefrist recurrent | **D−2** Bankarbeitstage | **D−1** Bankarbeitstag |
| Rückgaberecht autorisiert | **8 Wochen** | Keins |
| Rückgaberecht nicht-autorisiert | **13 Monate** | Keins |
| Mandate-Check Schuldner-Bank | Optional | **Pflicht** |

### R-Transaktionen

| R-Code | Ausgelöst von | Zeitpunkt |
|---|---|---|
| Return | Schuldner-Bank | Nach Settlement |
| Refund | Gläubiger-Bank (auf Kundenwunsch) | Innerhalb 8 Wochen / 13 Monate |
| Reject | Schuldner-Bank | Vor Settlement |
| Recall | Gläubiger | Vor oder nach Settlement |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant G as Gläubiger
    participant GB as Gläubiger-Bank
    participant CH as Clearinghaus (STEP2)
    participant SB as Schuldner-Bank
    participant S as Schuldner

    Note over G,S: Mandat unterzeichnet
    G->>G: Pre-Notification (mind. 14 Tage vorher)
    G->>GB: pain.008 (D-5 vor Fälligkeit)
    GB->>CH: SDD-Einreichung
    CH->>SB: Weiterleitung (D-2)
    Note over SB: Deckungsprüfung
    SB->>S: Kontobelastung (Fälligkeitstag D)
    CH-->>GB: Settlement via TARGET2
    opt Rückgabe (8 Wochen)
        S->>SB: Rückgabeanforderung
        SB->>CH: pacs.004 Return
        CH->>GB: Return → Gläubiger belastet
    end
```

## Häufige Missverständnisse

**„SEPA-Lastschriften können jederzeit zurückgebucht werden."** Das 8-Wochen-Recht gilt nur für autorisierte Lastschriften (Mandat vorhanden). Bei fehlendem Mandat gilt die 13-Monats-Frist; danach ist keine Rückgabe mehr möglich.

**„SDD B2B für alle Unternehmenskunden."** Die Schuldner-Bank muss SDD B2B aktiv anbieten und das Unternehmen das B2B-Mandat dort registriert haben — nicht alle Banken und Unternehmen haben dies konfiguriert.

## Querverweise

- Voraussetzung: [SEPA-Überweisung](ueberweisung-dauerauftrag.md), [BIC und IBAN](../stufe-1-fundamentals/bic-iban-aufbau.md)
- Vertiefung: [SEPA-XML-Formate](sepa-xml-formate.md), [STEP2 und EURO1](step2-euro1.md)
- Verwandte Themen: [PSD2 und PSD3](../stufe-3-europa/psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SDD Core Rulebook](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-direct-debit-core-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [PSD2 Art. 76–77](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was muss ein gültiges SEPA-Lastschriftmandat mindestens enthalten?
2. Welche Einreichefristen gelten für SDD Core (first) und SDD B2B (recurrent), und warum unterscheiden sie sich?
3. Warum gibt es bei SDD B2B kein Verbraucher-Rückgaberecht, und was muss die Schuldner-Bank stattdessen tun?
