---
title: "Request to Pay (R2P)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EPC SEPA Request-to-Pay Rulebook v2.0 (EPC014-20)"
  - "Deutsche Bundesbank – Request to Pay: Erläuterungen und Marktperspektive"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./iso20022-vollmigration.md"
---

# Request to Pay (R2P)

## Lernziel

> - R2P vom klassischen Push-Zahlungsauftrag und von der SEPA-Lastschrift strukturell abgrenzen.
> - Das SRTP-Vier-Parteien-Modell und die ISO-20022-Nachrichtentypen beschreiben.
> - Den kombinierten Ablauf R2P + SCT Inst. erklären.

## Einordnung

R2P ist ein **Overlay-Messaging-Service** — kein Zahlungsinstrument. Das EPC SRTP-Rulebook (2021) definiert einen EU-weiten Standard. Die eigentliche Zahlung erfolgt per SCT oder SCT Inst.

## Inhalt

### Abgrenzung: R2P vs. Überweisung vs. Lastschrift

| Merkmal | Überweisung (SCT) | Lastschrift (SDD) | R2P |
|---|---|---|---|
| Initiierung | Zahler (Push) | Gläubiger (Pull, Mandat) | Gläubiger sendet Request |
| Zustimmung | Einmalig | Mandat vorab | **Aktive Bestätigung je Request** |
| Widerruf | Nein (nach Ausführung) | Bis 8 Wochen | Ablehnung vor Zahlung |

### ISO-20022-Nachrichtentypen (SRTP)

| Nachricht | Funktion | ISO-Typ |
|---|---|---|
| Request | Zahlungsaufforderung vom Payee | pain.013 |
| Response Accept/Reject | Zahler entscheidet | pain.014 |
| Cancellation | Payee zieht Request zurück | pain.055 |
| Status Report | PSP-Rückmeldung | pain.002 |

**R2P + SCT Inst. Gesamtdauer:** typisch < 30 Sekunden (pain.013 → Bestätigung → pacs.008 → Gutschrift).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Payee as Zahlungsempfänger
    participant PayeePSP as Payee PSP
    participant PayerPSP as Payer PSP
    participant Payer as Zahler

    Payee->>PayeePSP: R2P Request (Betrag, IBAN, Fälligkeit)
    PayeePSP->>PayerPSP: pain.013
    PayerPSP->>Payer: Push-Notification / App
    Payer->>PayerPSP: Akzeptieren + SCA
    PayerPSP->>PayeePSP: pain.014 – Accepted
    PayerPSP->>PayeePSP: pacs.008 – SCT Inst.
    PayeePSP->>Payee: Gutschrift < 10 Sekunden
```

## Häufige Missverständnisse

**„R2P ist eine neue Zahlungsart wie Lastschrift oder Kreditkarte."** R2P steuert nur die Kommunikation der Zahlungsaufforderung — die Zahlung erfolgt separat per SCT/SCT Inst.

**„Ein R2P-Request zieht das Geld automatisch ein."** Im Gegensatz zur SEPA-Lastschrift erfordert jeder Request die aktive Bestätigung des Zahlers. Kein vorab erteiltes Mandat.

## Querverweise

- Voraussetzung: SCT Inst.
- Vertiefung: [Open Banking APIs](./open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EPC SRTP Rulebook v2.0](https://www.europeanpaymentscouncil.eu/document-library/rulebooks/sepa-request-pay-srtp-scheme-rulebook) | EPC-Rulebook | ⭐⭐⭐⭐⭐ |
| [Deutsche Bundesbank – R2P](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/zahlungsverkehrsthemen/request-to-pay) | Fachpublikation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum ist R2P kein Zahlungsinstrument, und welches Instrument wird für die eigentliche Zahlung genutzt?
2. Welche ISO-20022-Nachrichten kommen im SRTP-Fluss vor, und was enthält pain.013?
3. Welche Faktoren hemmen die Adoption von R2P in Europa trotz bestehendem EPC-Rulebook?
