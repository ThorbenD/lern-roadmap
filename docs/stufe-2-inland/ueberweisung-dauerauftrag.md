---
title: "SEPA-Überweisung (SCT) und Dauerauftrag"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC SCT Rulebook v1.1 (2024)"
  - "PSD2 Art. 78–83 (EU 2015/2366)"
  - "ZAG §§ 57–71 (Ausführungsfristen)"
verwandte_themen:
  - "../stufe-1-fundamentals/bic-iban-aufbau.md"
  - "../stufe-1-fundamentals/valuta-wertstellung.md"
  - "lastschrift-sepa.md"
---

# SEPA-Überweisung (SCT) und Dauerauftrag

## Lernziel

> - Den SEPA Credit Transfer (SCT) nach EPC-Regelwerk beschreiben: Pflichtfelder, D+1-Frist, Ablauf.
> - Den Dauerauftrag als periodisch ausgelösten SCT von der Lastschrift abgrenzen.
> - R-Transaktionen (Return, Recall, Reject) erklären.

## Einordnung

Der **SEPA Credit Transfer (SCT)** ist die häufigste Zahlungsform im europäischen Raum (36 SEPA-Länder). Seit dem SEPA-Enddate 2014 ersetzt er alle nationalen Überweisungsverfahren. Das EPC-Rulebook ist für alle Teilnehmer verbindlich.

## Inhalt

### Pflichtfelder

| Pflichtfeld | Beschreibung |
|---|---|
| IBAN des Empfängers | ISO 13616, eindeutige Kontoidentifikation |
| Betrag + Währung | Nur EUR, technisch bis 999.999.999,99 EUR |
| Name Auftraggeber / Empfänger | je max. 70 Zeichen |
| End-to-End-Referenz | max. 35 Zeichen (kann „NOTPROVIDED" sein) |
| Verwendungszweck | optional, max. 140 Zeichen |

BIC ist bei SEPA-Inlandsüberweisungen **nicht mehr** vom Kunden anzugeben (seit 2016) — die Bank ermittelt ihn aus der IBAN.

### Ausführungsfrist D+1

**D = Tag der Auftragsannahme** (vor Buchungsschluss der Bank). Eingang nach Buchungsschluss → D = nächster Bankarbeitstag → Wertstellung erst übermorgen.

### Verarbeitungsprozess

1. **Auftragsannahme:** Format-Validierung, Deckungsprüfung, Sanktionsscreening
2. **Clearing:** pacs.008 an STEP2 oder EMZ → Routing, Nettoposition berechnen
3. **Settlement + Gutschrift:** Nettopositionen in T2 in Zentralbankgeld; Empfänger-Bank schreibt Betrag gut (PSD2: Wertstellung = Buchungstag, max. D+1)

### R-Transaktionen

- **Return (pacs.004):** Konto nicht vorhanden → Rückgabe innerhalb 5 Bankarbeitstage
- **Reject:** Ablehnung vor Ausführung mit Reason Code (AC01 = ungültige IBAN, AM04 = fehlende Deckung)
- **Recall (camt.056):** Nachträglicher Rückruf durch Auftraggeber-Bank; Empfänger-Bank muss nicht zustimmen

### Dauerauftrag vs. Lastschrift

| Merkmal | Dauerauftrag | Lastschrift (SDD) |
|---|---|---|
| Initiierung | Zahler (Push) | Gläubiger (Pull) |
| Betrag | Fest | Variabel möglich |
| Mandat | Nicht erforderlich | Pflicht |
| Rückgaberecht | Nein | Ja (8 Wochen / 13 Monate) |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Auftraggeber
    participant AB as Auftraggeber-Bank
    participant CH as Clearinghaus (STEP2/EMZ)
    participant EB as Empfänger-Bank
    participant E as Empfänger

    K->>AB: Überweisungsauftrag
    Note over AB: Validierung, Sanktionen, BIC-Ermittlung
    AB->>CH: pacs.008 SCT-Nachricht
    Note over CH: Clearing + Netting
    CH->>EB: SCT weitergeleitet
    CH-->>AB: Settlement via T2 (D+1)
    EB->>E: Gutschrift (Wertstellung = Buchungstag)
```

## Häufige Missverständnisse

**„SCT ist sofort verfügbar."** SCT hat max. D+1. Nur SCT Inst. liefert in unter 10 Sekunden.

**„Dauerauftrag = Lastschrift."** Grundlegender Unterschied: Beim Dauerauftrag initiiert der Zahler (Push); bei der Lastschrift der Gläubiger (Pull). Daueraufträge haben kein Rückgaberecht.

## Querverweise

- Voraussetzung: [BIC und IBAN](../stufe-1-fundamentals/bic-iban-aufbau.md), [Valuta und Wertstellung](../stufe-1-fundamentals/valuta-wertstellung.md)
- Vertiefung: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md), [SEPA-XML-Formate](sepa-xml-formate.md)
- Verwandte Themen: [SEPA Lastschrift](lastschrift-sepa.md), [STEP2 und EURO1](step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SCT Rulebook (aktuell)](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-credit-transfer-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [PSD2 Art. 78–83 (EU 2015/2366)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die Pflichtfelder eines SCT nach EPC Rulebook, und warum ist der BIC nicht mehr Pflicht?
2. Erklären Sie die D+1-Ausführungsfrist: Was ist „D", und was passiert bei einem Auftrag nach Buchungsschluss?
3. Was ist der fundamentale Unterschied zwischen Dauerauftrag und SEPA-Lastschrift?
