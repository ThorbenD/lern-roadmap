---
title: "Digitaler Euro (CBDC)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EZB – Report on a Digital Euro (Oktober 2023)"
  - "BIS Working Paper No. 880 – Proceeding with Caution – a Survey on CBDC"
verwandte_themen:
  - "./stablecoins-als-zahlungsmittel.md"
  - "./wallet-systeme.md"
  - "./wholesale-cbdc-dlt.md"
---

# Digitaler Euro (CBDC)

## Lernziel

> - Retail CBDC von Wholesale CBDC abgrenzen und das Disintermediation-Risiko beschreiben.
> - Den Digitalen Euro von Giralgeld und E-Geld unterscheiden.
> - EZB-Projektstand (Vorbereitungsphase, Holdingbeschränkung, Zweiebenen-Modell) beschreiben.

## Einordnung

CBDC = digitale Form von Zentralbankgeld. **Retail CBDC** für Bürger; **Wholesale CBDC** nur für Finanzinstitute. EZB ist seit Oktober 2023 in der Vorbereitungsphase — finale Ausgabeentscheidung liegt beim EU-Gesetzgeber (frühestens 2027/2028).

## Inhalt

### Digitaler Euro vs. Giralgeld vs. E-Geld

| Merkmal | Digitaler Euro (rCBDC) | Giralgeld | E-Geld |
|---|---|---|---|
| Emittent | EZB / Eurosystem | Geschäftsbank | E-Geld-Institut |
| Ausfallrisiko | Keines | Einlagenrisiko (bis 100 T€ gesichert) | Emittentenrisiko |
| Gesetzl. Zahlungsmittel | Ja (geplant) | Nein | Nein |
| Verzinsung | Nein (geplant) | Ja | Nein |

**Holdingbeschränkung:** ~3.000 EUR diskutiert + „Waterfall" (Überschuss vom Bankkonto abgebucht) — verhindert Massenabzug von Bankeinlagen (Disintermediation-Risiko).

**Internationale Vergleiche:** e-CNY (China, Pilotbetrieb seit 2020, programmierbar); Sand Dollar (Bahamas, live seit 2020); FedNow (USA) **kein CBDC** — sondern Echtzeit-Interbankensystem.

## Ablauf / Prozess

```mermaid
graph TD
    EZB["EZB (CBDC-Emittent)"]
    GB1["Geschäftsbank A"]
    GB2["Geschäftsbank B"]
    W1["Wallet Bürger A"]
    W2["Wallet Bürger B"]
    W3["Händler-Wallet"]

    EZB -->|"CBDC-Ausgabe gegen Reserven"| GB1
    EZB -->|"CBDC-Ausgabe gegen Reserven"| GB2
    GB1 --> W1
    GB2 --> W2
    GB2 --> W3
    W1 -->|"CBDC-Zahlung"| W3
    W2 -->|"P2P"| W1
```

## Häufige Missverständnisse

**„Der Digitale Euro ist eine Kryptowährung."** Der Digitale Euro ist staatlich emittiertes, gesetzliches Zahlungsmittel — 1:1 zum Bargeld, zentralisiert, ohne Kursschwankungen. Bitcoin ist dezentral, ohne staatliche Garantie, mit Volatilität.

**„Die EZB hat den Digitalen Euro bereits beschlossen."** Stand 2025: Vorbereitungsphase. Finale Entscheidung trifft der EU-Gesetzgeber. Ausgabe frühestens 2027/2028.

## Querverweise

- Vertiefung: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Wholesale CBDC & DLT](./wholesale-cbdc-dlt.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB – Report on a Digital Euro (2023)](https://www.ecb.europa.eu/pub/pdf/other/ecb.digitaleurophase1report202310~e8e2ad66ff.en.pdf) | EZB-Bericht | ⭐⭐⭐⭐⭐ |
| [Atlantic Council CBDC Tracker](https://www.atlanticcouncil.org/cbdctracker/) | Datenbank | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was unterscheidet Retail CBDC von Wholesale CBDC, und welches Hauptrisiko entsteht für Geschäftsbanken?
2. Worin liegt der zentrale Unterschied zwischen Giralgeld und dem Digitalen Euro aus Sicht des Gegenparteirisikos?
3. Welchen Zweck haben die diskutierten Holdingbeschränkungen, und wie funktioniert der Waterfall-Mechanismus?
