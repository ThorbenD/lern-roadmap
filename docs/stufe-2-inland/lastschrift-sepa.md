---
title: "SEPA-Lastschrift (SDD Core und SDD B2B)"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Den Ablauf einer SEPA-Lastschrift (Core und B2B) mit allen Timing-Anforderungen beschreiben können.
> - Das SEPA-Mandat — seine Bestandteile und Verwaltungspflichten — vollständig erläutern.
> - Die Rückgaberechte und Fristen (8 Wochen, 13 Monate) kennen und voneinander abgrenzen.
> - Die wesentlichen Unterschiede zwischen SDD Core und SDD B2B darstellen.

## Einordnung

Die SEPA-Lastschrift ermöglicht Gläubigern, Gelder von Schuldner-Konten einzuziehen — vorausgesetzt, ein gültiges Mandat liegt vor. Sie ist das dominierende Instrument für Abonnements, Versicherungsprämien und Utility-Rechnungen in Deutschland. Das Mandatssystem und die strikten Timing-Regeln unterscheiden SDD fundamental von der Überweisung.

## Inhalt

### Grundprinzip der Lastschrift

Bei der Lastschrift initiiert der **Gläubiger (Creditor)** den Einzug vom Konto des **Schuldners (Debtor)**. Dies ist das Gegenteil der Überweisung, bei der der Zahler die Initiative ergreift.

**Voraussetzung:** Ein gültiges **SEPA-Lastschriftmandat** muss vorliegen — eine schriftliche Ermächtigung des Schuldners.

**Zwei Varianten:**
- **SDD Core (SEPA Direct Debit Core):** Für Privatkunden und Kleinunternehmen; breites Rückgaberecht.
- **SDD B2B (SEPA Direct Debit Business-to-Business):** Nur für Unternehmen; kein Verbraucher-Rückgaberecht.

### Das SEPA-Mandat

Das Mandat ist das Herzstück jeder Lastschrift. Es muss folgende Pflichtinformationen enthalten:

**Pflichtfelder des Mandats:**
| Feld | Beschreibung |
|---|---|
| Mandat-Referenz | Eindeutige Referenz des Gläubigers, max. 35 Zeichen |
| Creditor Identifier (CI) | Eindeutige Kennung des Gläubigers (DE + Prüfziffer + ZZZ + 11 Stellen) |
| Name des Gläubigers | Max. 70 Zeichen |
| IBAN des Schuldners | ISO 13616 |
| BIC des Schuldners | ISO 9362 (optional seit 2016) |
| Name des Schuldners | Max. 70 Zeichen |
| Unterschrift/Datum | Handschriftlich oder elektronisch |
| Art des Mandats | Einmalig (one-off) oder Wiederkehrend (recurrent) |

**Creditor Identifier (CI):**
Der CI ist eine eindeutige, bankvergebene Kennnummer des Gläubigers. In Deutschland vergeben von der Deutschen Bundesbank. Format: `DE98ZZZ09999999999` (DE + 2 Prüfziffern + ZZZ + 11 Stellen, davon 3 Branchencode).

**Mandatsaufbewahrung:**
Gläubiger müssen Mandate aufbewahren für die Dauer der Geschäftsbeziehung plus mindestens 14 Monate (Rückgaberecht-Frist) nach letzter Lastschrift.

**Pre-Notification:**
Bei SDD Core muss der Gläubiger den Schuldner mindestens **14 Kalendertage** vor Einzug informieren (z.B. auf der Rechnung: "Wir belasten Ihr Konto am 15.02.2025 mit 89,99 EUR").

### Einreichefristen (Timing)

Die strikten Timing-Regeln sind ein Kernmerkmal von SDD:

**SDD Core:**
| Mandat-Typ | Vorlauf vor Fälligkeitstag |
|---|---|
| First (erster Einzug eines neuen Mandats) | D-5 Bankarbeitstage |
| One-off (einmaliger Einzug) | D-5 Bankarbeitstage |
| Recurrent (wiederkehrender Einzug, ab 2. Mal) | D-2 Bankarbeitstage |

**SDD B2B:**
| Mandat-Typ | Vorlauf |
|---|---|
| First | D-1 Bankarbeitstag |
| One-off | D-1 Bankarbeitstag |
| Recurrent | D-1 Bankarbeitstag |

**Was bedeutet D-5?**
Die Gläubiger-Bank muss die Lastschrift spätestens 5 Bankarbeitstage vor dem Fälligkeitstag beim Clearinghaus einreichen. Der Fälligkeitstag ist das Datum der Kontobelastung beim Schuldner.

### Rückgaberechte (Return Rights)

**SDD Core — Rückgaberechte:**

| Situation | Frist | Begründung erforderlich? |
|---|---|---|
| Autorisierte Zahlung (Mandat vorhanden) | 8 Wochen ab Belastungsdatum | Nein (kein Grund notwendig) |
| Nicht-autorisierte Zahlung (kein Mandat) | 13 Monate ab Belastungsdatum | Nein |
| Technische Rückgabe (z.B. Konto aufgelöst) | Innerhalb von 5 Bankarbeitstagen | N/A |

**SDD B2B — Rückgaberechte:**
- **Kein Recht auf Erstattung** für autorisierte Zahlungen (das ist der Hauptunterschied zu Core!)
- Schuldner-Bank prüft vor Belastung, ob ein Mandat vorliegt (Mandate-Check)
- Nur technische Rückgaben (ungültige IBAN etc.) sind möglich

**Praktische Konsequenz:**
SDD B2B ist für Gläubiger attraktiver (keine Rückgaberisiken), aber nur mit Unternehmenskunden einsetzbar. Die Schuldner-Bank muss den B2B-Service anbieten und konfiguriert sein.

### Unterschiede SDD Core vs. SDD B2B

| Merkmal | SDD Core | SDD B2B |
|---|---|---|
| Zielgruppe | Privatkunden und Unternehmen | Nur Unternehmen |
| Rückgaberecht (autorisiert) | 8 Wochen | Keins |
| Rückgaberecht (nicht-autorisiert) | 13 Monate | Keins |
| Einreichefrist (first/one-off) | D-5 | D-1 |
| Mandate-Check der Schuldner-Bank | Optional | Pflicht |
| Pre-Notification | 14 Tage (Standard) | Wie vertraglich vereinbart |

### Interbanken-Entgelte

Historisch gab es Interbanken-Entgelte (Interchange Fees) für Lastschriften. Die EU-Verordnung 924/2009 (und deren Anpassungen) haben diese für SEPA-Lastschriften auf 0 EUR festgesetzt.

### R-Transaktionen (Rückgabe-Typen)

| R-Code | Bezeichnung | Ausgelöst von | Zeitpunkt |
|---|---|---|---|
| Return | Rückgabe nach Belastung | Schuldner-Bank | Nach Settlement |
| Refund | Erstattung auf Antrag | Gläubiger-Bank (auf Kundenwunsch) | 8 Wochen/13 Monate |
| Reject | Ablehnung vor Belastung | Schuldner-Bank | Vor Settlement |
| Recall | Rückruf durch Gläubiger | Gläubiger-Bank | Vor oder nach Settlement |
| Reversal | Stornierung durch Gläubiger | Gläubiger | Nach Settlement |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant G as Gläubiger
    participant GB as Gläubiger-Bank
    participant CH as Clearinghaus (STEP2)
    participant SB as Schuldner-Bank
    participant S as Schuldner

    Note over G,S: Voraussetzung: Mandat unterzeichnet

    G->>G: Pre-Notification mind. 14 Tage vorher
    Note over G: Rechnung: "Einzug am 15.02.2025"

    G->>GB: pain.008 (D-5 vor Fälligkeit)
    GB->>CH: SDD-Einreichung

    Note over CH: Clearing & Routing

    CH->>SB: SDD-Einzug (D-2 vor Fälligkeit)

    Note over SB: D-2: Prüfung:<br/>Konto vorhanden, Deckung

    rect rgb(200, 220, 255)
        Note over CH,SB: Fälligkeitstag D
        SB->>S: Kontobelastung
        CH-->>GB: Settlement via TARGET2
        GB->>G: Kontoeingang
    end

    Note over S: Rückgaberecht:<br/>8 Wochen (autorisiert)<br/>13 Monate (nicht-autorisiert)

    opt Rückgabe durch Schuldner
        S->>SB: Rückgabeanforderung (8 Wochen)
        SB->>CH: pacs.004 Return
        CH->>GB: Return
        GB->>G: Belastung des Gläubigers
    end
```

## Häufige Missverständnisse

**1. "SEPA-Lastschriften können jederzeit zurückgebucht werden"**
Das 8-Wochen-Recht gilt für autorisierte Lastschriften (Mandat liegt vor). Nach 8 Wochen ist keine Rückgabe mehr möglich. Bei fehlenden Mandaten sind es 13 Monate.

**2. "SDD B2B kann für alle Unternehmenskunden eingesetzt werden"**
Die Schuldner-Bank muss SDD B2B aktiv anbieten und der Schuldner muss das B2B-Mandat bei seiner Bank registrieren. Nicht alle Banken bieten SDD B2B an; nicht alle Unternehmen haben es konfiguriert.

**3. "Das Pre-Notification-Datum kann frei gewählt werden"**
Die 14-Tage-Frist ist ein Standardwert. Gläubiger und Schuldner können vertraglich kürzere Fristen vereinbaren. Die 14-Tage-Frist gilt, wenn keine andere Vereinbarung getroffen wurde.

**4. "Die Einreichefrist D-5 bedeutet, der Gläubiger hat 5 Tage Zeit"**
D-5 ist die spätestmögliche Einreichung bei der Gläubiger-Bank. Der Gläubiger kann früher einreichen, um die Verarbeitung sicherzustellen.

## Querverweise

- Voraussetzung: [SEPA-Überweisung](ueberweisung-dauerauftrag.md), [BIC und IBAN](../stufe-1-fundamentals/bic-iban-aufbau.md)
- Vertiefung: [SEPA-XML-Formate](sepa-xml-formate.md), [STEP2 und EURO1](step2-euro1.md)
- Verwandte Themen: [PSD2 und PSD3](../stufe-3-europa/psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SDD Core Rulebook (aktuell)](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-direct-debit-core-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [EPC SDD B2B Rulebook (aktuell)](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-direct-debit-b2b-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [PSD2 Art. 76–77](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [Bundesbank: SEPA-Lastschrift](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/sepa/sepa-lastschrift) | Offizielle Erklärung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was muss ein gültiges SEPA-Lastschriftmandat mindestens enthalten?
2. Welche Einreichefristen gelten für SDD Core (first) und SDD B2B (recurrent)?
3. Was sind die Rückgaberechte bei SDD Core, und warum gibt es bei SDD B2B kein Verbraucher-Rückgaberecht?
4. Erklären Sie den Unterschied zwischen einem "Return" und einem "Refund" im SDD-Kontext.
5. Warum ist die Pre-Notification für Gläubiger wichtig, obwohl sie keine technische Anforderung des Clearinghauses ist?
