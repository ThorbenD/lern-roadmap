---
title: "Digitaler Euro (CBDC)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB – Report on a Digital Euro (Oktober 2023)"
  - "EZB – CBDC Tracker & Progress Reports 2024/2025"
  - "BIS Working Paper No. 880 – Proceeding with Caution – a Survey on CBDC"
verwandte_themen:
  - "./stablecoins-als-zahlungsmittel.md"
  - "./wallet-systeme.md"
  - "./blockchain-settlement.md"
---

# Digitaler Euro (CBDC)

## Lernziel

> - Den Begriff CBDC definieren und Retail CBDC von Wholesale CBDC konzeptionell abgrenzen.
> - Den aktuellen Stand des EZB-Projekts "Digitaler Euro" (Zeitplan, Phasen, Entscheidungsprozess)
>   beschreiben.
> - Die wesentlichen Unterschiede zwischen dem Digitalen Euro, Giralgeld und E-Geld erläutern und
>   das Disintermediation-Risiko für Geschäftsbanken einordnen.
> - Den Privacy-by-Design-Ansatz der EZB und die diskutierten Holdingbeschränkungen erklären sowie
>   internationale CBDC-Initiativen vergleichen.

## Einordnung

Eine Central Bank Digital Currency (CBDC) ist eine digitale Form von Zentralbankgeld, die direkt von
der Zentralbank ausgegeben wird und gesetzliches Zahlungsmittel darstellt. Während physisches Bargeld
bereits eine Form von Zentralbankgeld für die Allgemeinheit ist, würde eine Retail-CBDC dieses Konzept
in die digitale Welt übertragen. Die EZB forscht seit 2020 intensiv zum Digitalen Euro; die formale
Untersuchungsphase endete Oktober 2023, gefolgt von einer Vorbereitungsphase. Eine endgültige
politische Entscheidung zur Einführung steht noch aus und obliegt dem EU-Gesetzgeber.

## Inhalt

### CBDC-Grundtypen: Retail vs. Wholesale

**Retail CBDC (rCBDC):**
Digitales Zentralbankgeld für die breite Bevölkerung und Unternehmen – vergleichbar mit digitalem
Bargeld. Jeder Bürger könnte ein CBDC-Konto oder eine CBDC-Wallet halten. Hauptziele: Bargeldersatz,
finanzielle Inklusion, Resilienz der Zahlungsinfrastruktur. Risiko: Massenabzug von Bankeinlagen
in Krisenzeiten (Bank-Run-Beschleunigung).

**Wholesale CBDC (wCBDC):**
Digitales Zentralbankgeld ausschließlich für Finanzinstitute zur Abwicklung von Interbankzahlungen
und Wertpapiertransaktionen. Technisch ähnlich zu bestehenden Zentralbankreserven, aber auf
Distributed-Ledger-Basis. Ziel: Effizienzsteigerung im Wholesale Settlement, tokenisierte
Wertpapierabwicklung (DvP – Delivery versus Payment). Weniger disruptiv für das Bankensystem.

### EZB-Projekt Digitaler Euro: Zeitplan und Stand

**Oktober 2021:** EZB startet formale 24-monatige Untersuchungsphase.

**Oktober 2023:** Abschluss der Untersuchungsphase, Veröffentlichung des Progress Reports. EZB-Rat
beschließt Übergang zur Vorbereitungsphase.

**November 2023 – Oktober 2025:** Vorbereitungsphase – Ausarbeitung des Regelwerks, Auswahl von
Anbietern für Infrastruktur, Prototyp-Entwicklung. Noch keine Entscheidung über Ausgabe.

**Legislativer Prozess:** EU-Kommission legte 2023 einen Legislativvorschlag für den Digitalen Euro
vor. EU-Parlament und Rat müssen zustimmen. Bis zur tatsächlichen Ausgabe sind mehrere Jahre zu
rechnen (frühestens 2027/2028).

### Digitaler Euro vs. Giralgeld vs. E-Geld

| Merkmal | Digitaler Euro (rCBDC) | Giralgeld | E-Geld |
|---|---|---|---|
| Emittent | EZB / Eurosystem | Geschäftsbank | E-Geld-Institut |
| Ausfallrisiko | Keines (Zentralbank) | Einlagenrisiko (bis 100 T€ gesichert) | Emittentenrisiko |
| Gesetzl. Zahlungsmittel | Ja (geplant) | Nein | Nein |
| Verzinsung | Nein (geplant) | Ja (Giro-/Sparkonto) | Nein |
| Regulierung | CBDC-Verordnung (geplant) | CRD/CRR, Einlagensicherung | PSD2, EMD2 |

Der zentrale Unterschied: Giralgeld ist eine Forderung gegen eine Geschäftsbank; der Digitale Euro
wäre eine Forderung gegen das Eurosystem – ohne Gegenparteirisiko.

### Privacy-by-Design und Datenschutzarchitektur

Die EZB betont einen Privacy-by-Design-Ansatz als Kernanforderung:

**Offline-Zahlungsfähigkeit:** Zahlungen zwischen zwei Wallets ohne Internetverbindung – keine
Transaktionsdaten fließen zur EZB. Technisch herausfordernd (Double-Spend-Vermeidung).

**Pseudonymisierung vs. Anonymität:** Vollständige Anonymität wie beim Bargeld ist aus AML/CFT-Gründen
nicht möglich. Die EZB diskutiert ein abgestuftes Modell: Kleine Beträge pseudonymisiert, hohe Beträge
mit stärkerem KYC-Nachweis.

**Intermediärmodell:** Geschäftsbanken und PSPs sehen Kundentransaktionen; die EZB sieht nur
aggregierte Systemdaten – kein zentrales Transaktionsregister bei der EZB.

### Holdingbeschränkungen und Disintermediation-Risiko

Um das Risiko zu begrenzen, dass Bürger massenhaft Bankeinlagen in CBDC umwandeln (Disintermediation),
diskutiert die EZB Holdingbeschränkungen:

- Maximal 3.000 EUR pro Person als diskutierter Richtwert (kein beschlossener Wert)
- "Waterfall"-Mechanismus: Zahlungen über das Limit werden automatisch vom verknüpften Bankkonto
  abgebucht
- Keine Verzinsung des Digitalen Euro – schafft keinen Anreiz, Bankeinlagen dauerhaft zu parken

Das Disintermediation-Risiko ist für Geschäftsbanken zentral: Ein massiver Abfluss von Einlagen
würde die Refinanzierungsbasis und Kreditvergabefähigkeit gefährden.

### Internationale CBDC-Initiativen

| Initiative | Land/Region | Status | Besonderheit |
|---|---|---|---|
| Digitaler Euro | Eurozone | Vorbereitungsphase | Zweiebenen-Modell, Privacy-Fokus |
| e-CNY (Digital Yuan) | China | Pilotbetrieb seit 2020 | Programmierbarkeit, staatliche Kontrolle |
| Sand Dollar | Bahamas | Live seit 2020 | Weltweit erste vollständig eingeführte CBDC |
| DCash | Ostkaribik | Live seit 2021 | Regionale CBDC für 8 Staaten |
| FedNow (USA) | USA | Live seit 2023 | Kein CBDC, sondern Echtzeit-Interbank-System |

Hinweis: FedNow ist kein CBDC, sondern ein Echtzeit-Zahlungsabwicklungssystem der Federal Reserve.
Ein digitaler Dollar ist politisch in den USA weiterhin umstritten.

## Ablauf / Prozess

```mermaid
graph TD
    EZB["EZB / Eurosystem\n(CBDC-Emittent)"]
    GB1["Geschäftsbank A\n(Intermediär)"]
    GB2["Geschäftsbank B\n(Intermediär)"]
    W1["Wallet Bürger A\n(CBDC-Holder)"]
    W2["Wallet Bürger B\n(CBDC-Holder)"]
    W3["Händler-Wallet\n(CBDC-Holder)"]

    EZB -->|"CBDC-Ausgabe\ngegen Reserven"| GB1
    EZB -->|"CBDC-Ausgabe\ngegen Reserven"| GB2
    GB1 -->|"CBDC-Bereitstellung\nan Kunden"| W1
    GB2 -->|"CBDC-Bereitstellung\nan Kunden"| W2
    GB2 -->|"CBDC-Bereitstellung\nan Händler"| W3
    W1 -->|"CBDC-Zahlung\n(Retail)"| W3
    W2 -->|"CBDC-Zahlung\n(P2P)"| W1
```

## Häufige Missverständnisse

**Missverständnis 1: „Der Digitale Euro ist dasselbe wie eine Kryptowährung."**
Richtigstellung: Der Digitale Euro ist staatlich emittiertes, gesetzliches Zahlungsmittel ohne
Kursschwankungen gegenüber dem Euro – er ist immer 1:1 zum Bargeld. Kryptowährungen wie Bitcoin
sind dezentral, ohne staatliche Garantie und mit erheblicher Kursvolatilität. Ein CBDC ist
zentralisiert und direkt durch die Zentralbank gedeckt.

**Missverständnis 2: „Die EZB hat den Digitalen Euro bereits beschlossen und führt ihn ein."**
Richtigstellung: Stand 2025 befindet sich das Projekt in der Vorbereitungsphase. Die finale
Entscheidung über die Ausgabe trifft der EU-Gesetzgeber (Europäisches Parlament + Rat). Eine
Ausgabe vor 2027/2028 ist unwahrscheinlich. Technische Prototypen und Regelwerke werden entwickelt,
aber es gibt noch keine politische Ausgabeentscheidung.

**Missverständnis 3: „FedNow in den USA ist der amerikanische Digitale Dollar (US-CBDC)."**
Richtigstellung: FedNow ist ein Echtzeit-Interbanken-Zahlungssystem der Federal Reserve für
Überweisungen zwischen Banken – vergleichbar mit TIPS in Europa. Es handelt sich nicht um eine
Retail-CBDC, da Bürger keinen direkten Zugang zur Federal Reserve erhalten. Ein digitaler Dollar
als CBDC ist in den USA politisch kontrovers und nicht eingeführt.

## Querverweise

- Voraussetzung: [Zentralbankgeld und Giralgeld Grundlagen](../stufe-1-grundlagen/geldarten.md)
- Vertiefung: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Blockchain Settlement](./blockchain-settlement.md), [Wallet-Systeme](./wallet-systeme.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB – Report on a Digital Euro (2023)](https://www.ecb.europa.eu/pub/pdf/other/ecb.digitaleurophase1report202310~e8e2ad66ff.en.pdf) | EZB-Bericht | ⭐⭐⭐⭐⭐ |
| [EZB – Digital Euro Project Page](https://www.ecb.europa.eu/paym/digital_euro/html/index.en.html) | EZB-Projektseite | ⭐⭐⭐⭐⭐ |
| [BIS Working Paper No. 880 – CBDC Survey](https://www.bis.org/publ/work880.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [EU-Kommission – Legislativvorschlag Digitaler Euro (2023)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A52023PC0369) | Gesetzgebungsdokument | ⭐⭐⭐⭐ |
| [Atlantic Council CBDC Tracker](https://www.atlanticcouncil.org/cbdctracker/) | Datenbank/Tracker | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was unterscheidet eine Retail CBDC konzeptionell von einer Wholesale CBDC, und welches Hauptrisiko
   ist mit einer Retail CBDC für das Bankensystem verbunden?
2. Warum ist der Digitale Euro keine Kryptowährung, und welche Eigenschaften teilt er mit Bargeld?
3. Erkläre das Zweiebenen-Modell des Digitalen Euro: Welche Rolle spielt die EZB, und welche Funktion
   haben Geschäftsbanken?
4. Welchen Zweck haben die diskutierten Holdingbeschränkungen (3.000 EUR), und wie soll der
   Waterfall-Mechanismus funktionieren?
5. Vergleiche den Digitalen Euro, den e-CNY (China) und den Sand Dollar (Bahamas) hinsichtlich
   Einführungsstand und inhaltlicher Schwerpunkte.
