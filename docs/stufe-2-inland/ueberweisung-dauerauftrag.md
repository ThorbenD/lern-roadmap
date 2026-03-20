---
title: "SEPA-Überweisung (SCT) und Dauerauftrag"
stufe: 2
kategorie: "Inlandszahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Den SEPA Credit Transfer (SCT) nach EPC-Regelwerk vollständig beschreiben können (Pflichtfelder, Fristen, Ablauf).
> - Die Ausführungsfrist D+1 und ihre rechtliche Grundlage in PSD2 kennen.
> - Den Dauerauftrag als periodisch ausgelösten SCT korrekt definieren und von der Lastschrift abgrenzen.
> - Den technischen SCT-Ablauf von der Auftragsannahme über das Clearing bis zum Settlement nachvollziehen.

## Einordnung

Der SEPA Credit Transfer (SCT) ist die häufigste Zahlungsform im europäischen Zahlungsraum. Seit dem SEPA-Enddate 2014 ersetzt er alle nationalen Überweisungsverfahren in den 36 SEPA-Ländern. Das zugehörige EPC-Regelwerk ist die Rechtsgrundlage für Banken und Zahlungsdienstleister.

## Inhalt

### Was ist der SEPA Credit Transfer (SCT)?

Der **SEPA Credit Transfer** ist eine Überweisung innerhalb des SEPA-Raums (36 Länder), die nach dem einheitlichen EPC-Regelwerk abgewickelt wird. SCT zeichnet sich aus durch:
- **Einheitliches Regelwerk:** EPC SCT Rulebook, gültig in allen SEPA-Ländern
- **Pflichtformat:** IBAN des Empfängers, BIC (optional bei Inlands-SEPA)
- **Maximale Ausführungsfrist:** D+1 Bankarbeitstag
- **Betragslimit:** Kein offizielles Betragslimit im EPC Rulebook (technisch bis zu 999.999.999,99 EUR)
- **Währung:** Nur EUR

### EPC und das Rulebook

**European Payments Council (EPC):**
Der EPC ist die privatrechtliche Selbstregulierungsorganisation der europäischen Banken und Zahlungsdienstleister. Er erstellt die SEPA-Rulebooks, die von allen Teilnehmern verbindlich zu unterzeichnen sind (Adherence Agreement).

**SCT Rulebook:**
Das Rulebook definiert:
- Pflichtattribute einer SCT-Zahlung
- Rechte und Pflichten aller beteiligten Parteien (Originator, Originator Bank, Beneficiary Bank, Beneficiary)
- Ausführungsfristen
- Rückgaberegeln (R-Transaktionen)
- Interoperabilitätsanforderungen

**Versionierung:** Das EPC überarbeitet alle Rulebooks jährlich (Gültigkeitsbeginn: November eines jeden Jahres). Die aktuelle Version ist in der EPC-Dokumentenbibliothek abrufbar.

### Pflichtfelder einer SCT-Zahlung

| Pflichtfeld | Beschreibung | Beispiel |
|---|---|---|
| IBAN des Empfängers | ISO 13616, eindeutige Kontoidentifikation | DE89370400440532013000 |
| BIC (optional) | ISO 9362, nur bei non-SEPA-Ländern Pflicht | COBADEFFXXX |
| Betrag | EUR, max. 12 Stellen | 1500,00 |
| Währung | Nur EUR bei SCT | EUR |
| Name des Auftraggebers | Max. 70 Zeichen | Max Mustermann |
| Name des Empfängers | Max. 70 Zeichen | Sabine Schmidt |
| Verwendungszweck (optional) | Max. 140 Zeichen | Rechnungsnummer 2024-0815 |
| End-to-End-Referenz | Max. 35 Zeichen, Pflicht (kann "NOTPROVIDED" sein) | REF20240101001 |

### Ausführungsfristen nach PSD2

**Rechtliche Grundlage:** PSD2 Art. 83 (umgesetzt in ZAG § 67):

- **D+1 Bankarbeitstag:** Maximale Zeit von Auftragsannahme bis Wertstellung beim Empfänger
- **"D" = Tag der Auftragsannahme** durch die Auftraggeber-Bank
- **Auftragsannahme:** bis zum definierten Buchungsschluss (Cut-off Time) der Bank

**Praxisbeispiel:**
- Montag 13:00 Uhr: Überweisung eingegeben, Buchungsschluss der Bank ist 14:00 Uhr
- Auftragsannahme = Montag
- D+1 = Dienstag: Wertstellung beim Empfänger obligatorisch

- Montag 16:00 Uhr: Überweisung eingegeben, Buchungsschluss 14:00 Uhr überschritten
- Auftragsannahme = Dienstag
- D+1 = Mittwoch: Wertstellung beim Empfänger obligatorisch

### Verarbeitungsprozess einer SCT-Zahlung

**Schritt 1 — Auftragsannahme:**
Kunde gibt Überweisungsauftrag über Online-Banking, Mobile-Banking oder Papierformular ein. Bank prüft: Format-Validierung, Deckung, Sanktionsscreening.

**Schritt 2 — BIC-Ermittlung (falls nicht angegeben):**
Bank ermittelt den BIC der Empfänger-Bank aus der IBAN (IBAN-BIC-Datenbank des EPC oder Bundesbank-Bankleitzahldatei).

**Schritt 3 — Clearing:**
SCT-Nachricht (pain.001 → pacs.008) wird an das Clearinghaus (STEP2 oder EMZ) übergeben. Das Clearinghaus leitet sie an die Empfänger-Bank weiter.

**Schritt 4 — Settlement:**
Am Ende des Clearing-Zyklus oder am nächsten Morgen erfolgt das Settlement in TARGET2/T2. Die Empfänger-Bank erhält Zentralbankgeld.

**Schritt 5 — Gutschrift:**
Empfänger-Bank schreibt den Betrag auf das Konto des Empfängers gut, wertgestellt spätestens am Buchungstag.

### Rückgaben und R-Transaktionen

**Rücküberweisung (Return):**
Wenn die Zahlung nicht ausgeführt werden kann (z.B. Konto aufgelöst, IBAN inkorrekt), sendet die Empfänger-Bank eine pacs.004-Rücküberweisung. Frist: innerhalb von 5 Bankarbeitstagen.

**Recall (Rückruf):**
Die Auftraggeber-Bank kann eine ausgeführte Zahlung zurückrufen (camt.056). Die Empfänger-Bank muss nicht zwingend zustimmen.

**Reject:**
Ablehnung einer Zahlung vor der Ausführung (Format-Fehler, Deckungsprobleme). Immer mit Reason Code (z.B. AC01 = Invalid Account Number, AM04 = Insufficient Funds).

### Dauerauftrag — Definition und Abgrenzung

Ein **Dauerauftrag** ist technisch eine periodisch (täglich, wöchentlich, monatlich, jährlich) wiederkehrende Einzelüberweisung. Es handelt sich **nicht um ein eigenständiges Zahlungsinstrument**, sondern um eine SCT-Zahlung, die vom Bankensystem automatisch wiederholt ausgelöst wird.

**Abgrenzung zur Lastschrift:**
- **Dauerauftrag:** Initiierung liegt beim Zahler (Push-Zahlung). Der Zahler gibt einmal den Auftrag, die Bank führt ihn regelmäßig aus.
- **Lastschrift (SDD):** Initiierung liegt beim Gläubiger (Pull-Zahlung). Der Gläubiger zieht auf Basis eines Mandats vom Konto des Schuldners.

**Typische Anwendungsfälle Dauerauftrag:**
- Mietzahlungen (fixer Betrag, festes Datum)
- Ratenzahlungen
- Unterhaltszahlungen

**Nicht geeignet für:**
- Variable Beträge (→ stattdessen Lastschrift oder manuelle Überweisung)
- Zahlungen auf sich ändernde IBANs

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant K as Auftraggeber (Kunde)
    participant AB as Auftraggeber-Bank
    participant CH as Clearinghaus (STEP2/EMZ)
    participant EB as Empfänger-Bank
    participant E as Empfänger

    K->>AB: Überweisungsauftrag (Online-Banking / App)
    Note over AB: Validierung:<br/>Format, Deckung, Sanktionen<br/>BIC-Ermittlung

    AB->>CH: pacs.008 SCT-Nachricht
    Note over CH: Clearing:<br/>Routing zur Empfänger-Bank<br/>Nettoposition berechnen

    CH->>EB: SCT weitergeleitet
    CH-->>AB: Settlement via TARGET2 (D+1)

    Note over EB: Prüfung:<br/>IBAN gültig, Konto aktiv
    EB->>E: Gutschrift auf Konto
    Note over E: Wertstellung = Buchungstag<br/>(PSD2-Anforderung)<br/>Max. D+1 nach Auftragsannahme
```

## Häufige Missverständnisse

**1. "Eine SEPA-Überweisung ist immer sofort verfügbar"**
SCT hat eine maximale Frist von D+1 — nicht D+0. Nur SCT Inst. (Instant Payment) bietet eine 10-Sekunden-Abwicklung.

**2. "Der BIC ist für SEPA-Überweisungen immer Pflicht"**
Seit 2014 (Privatkunden) bzw. 2016 ist der BIC für SEPA-Inlandsüberweisungen innerhalb der EU nicht mehr vom Kunden anzugeben. Die Bank ermittelt ihn selbst aus der IBAN.

**3. "Ein Dauerauftrag ist dasselbe wie eine Lastschrift"**
Fundamentaler Unterschied: Beim Dauerauftrag ist der Zahler die initiierende Partei; bei der Lastschrift ist es der Gläubiger. Daueraufträge haben kein Rückgaberecht wie Lastschriften.

**4. "SEPA-Überweisungen gelten nur in der Eurozone"**
SEPA umfasst 36 Länder — auch Nicht-Euro-Länder wie Schweiz, Norwegen, Großbritannien (post-Brexit weiterhin SEPA-Mitglied). Allerdings können Überweisungen in Nicht-Euro-Länder in Nicht-EUR-Währungen abgewickelt werden (dann oft als "SEPA-kompatibel" bezeichnet).

## Querverweise

- Voraussetzung: [BIC und IBAN](../stufe-1-fundamentals/bic-iban-aufbau.md), [Valuta und Wertstellung](../stufe-1-fundamentals/valuta-wertstellung.md)
- Vertiefung: [SEPA Instant Credit Transfer](sepa-instant-credit-transfer.md), [SEPA-XML-Formate](sepa-xml-formate.md)
- Verwandte Themen: [SEPA Lastschrift](lastschrift-sepa.md), [STEP2 und EURO1](step2-euro1.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SCT Rulebook (aktuell)](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-credit-transfer-rulebook) | EPC-Regelwerk | ⭐⭐⭐⭐⭐ |
| [PSD2 Art. 78–83 (EU 2015/2366)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [ZAG §§ 57–71](https://www.gesetze-im-internet.de/zag_2018/) | Deutsches Recht | ⭐⭐⭐⭐⭐ |
| [Bundesbank: SEPA-Überweisungen](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/sepa/sepa-ueberweisung) | Offizielle Erklärung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was sind die Pflichtfelder eines SEPA Credit Transfer nach dem EPC Rulebook?
2. Erklären Sie die D+1-Ausführungsfrist: Was ist "D", und was passiert, wenn ein Auftrag nach dem Buchungsschluss eingeht?
3. Was ist der fundamentale Unterschied zwischen einem Dauerauftrag und einer SEPA-Lastschrift?
4. Was passiert, wenn die IBAN des Empfängers nicht existiert? Welche R-Transaktion wird ausgelöst?
5. Welche Rolle spielt das EPC, und was ist der Unterschied zum ZAG als gesetzliche Grundlage?
