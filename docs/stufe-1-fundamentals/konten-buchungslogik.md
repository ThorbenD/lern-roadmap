---
title: "Konten und Buchungslogik im Zahlungsverkehr"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "Deutsche Bundesbank: Geld und Geldpolitik (2019)"
  - "SWIFT: Correspondent Banking Handbook"
  - "PSD2 Art. 83 (EU 2015/2366): Wertstellung"
verwandte_themen:
  - "giralgeld-vs-zentralbankgeld.md"
  - "korrespondenzbanken-nostro-vostro.md"
  - "valuta-wertstellung.md"
---

# Konten und Buchungslogik im Zahlungsverkehr

## Lernziel

> - Doppelte Buchführung im Zahlungsverkehrs-Kontext anwenden.
> - Buchungssätze bei einer Überweisung auf drei Ebenen (Sender-Bank, ZB, Empfänger-Bank) nachvollziehen.
> - Nostro- und Vostro-Perspektive mit Buchungsbeispielen erläutern.

## Einordnung

Ohne Verständnis der Doppik und Kontenstruktur sind Interbank-Zahlungsflüsse, Float-Management und Nostro-Rekondiliationen nicht nachvollziehbar. **Kritische Besonderheit:** Das Girokonto eines Kunden ist in der Bankbilanz eine **Verbindlichkeit (Passivkonto)** — Gutschrift beim Kunden = Haben-Buchung auf Passivkonto.

## Inhalt

### Buchungssätze bei einer SEPA-Überweisung (Müller → Schmidt, 1.000 EUR)

**Ebene 1 — Deutsche Bank (Auftraggeber):**

| Konto | Soll | Haben |
|---|---|---|
| Girokonto Müller (Passiv) | 1.000 EUR | — |
| TARGET2-Konto bei Bundesbank (Aktiv) | — | 1.000 EUR |

**Ebene 2 — Bundesbank (TARGET2/T2 Settlement):**

| Konto | Soll | Haben |
|---|---|---|
| TARGET2-Konto Deutsche Bank | 1.000 EUR | — |
| TARGET2-Konto Commerzbank | — | 1.000 EUR |

**Ebene 3 — Commerzbank (Empfänger):**

| Konto | Soll | Haben |
|---|---|---|
| TARGET2-Konto bei Bundesbank (Aktiv) | 1.000 EUR | — |
| Girokonto Schmidt (Passiv) | — | 1.000 EUR |

### Nostro vs. Vostro

**Es ist dasselbe Konto — aus zwei Perspektiven:**

| Begriff | Perspektive | Bilanzposition |
|---|---|---|
| **Nostro** („unser Konto bei euch") | Bank A (kontoinhaltende Bank) | **Aktivposten** (Forderung) |
| **Vostro** („euer Konto bei uns") | Bank B (kontoführende Bank) | **Passivposten** (Verbindlichkeit) |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Kunde_A as Kunde A (Müller)
    participant Bank_A as Deutsche Bank
    participant TARGET2 as TARGET2/T2 (Bundesbank)
    participant Bank_B as Commerzbank
    participant Kunde_B as Kunde B (Schmidt)

    Kunde_A->>Bank_A: Überweisungsauftrag 1.000 EUR
    Note over Bank_A: Konto Müller -1.000 EUR (Soll)<br/>Nostro-Konto -1.000 EUR (Haben)

    Bank_A->>TARGET2: SEPA-Zahlungsnachricht (pacs.008)
    Note over TARGET2: DB-Konto -1.000 EUR<br/>CB-Konto +1.000 EUR<br/>FINAL & UNWIDERRUFLICH

    TARGET2->>Bank_B: Benachrichtigung Gutschrift
    Note over Bank_B: Nostro-Konto +1.000 EUR (Soll)<br/>Konto Schmidt +1.000 EUR (Haben)

    Bank_B->>Kunde_B: Gutschrift 1.000 EUR
    Note over Kunde_B: Wertstellung = Buchungstag (PSD2)
```

## Häufige Missverständnisse

**„Soll bedeutet mehr Geld, Haben weniger Geld."**
Gilt nur für Aktivkonten. Auf Passivkonten (Kundenkonto in der Bankbilanz) bedeutet Haben-Buchung mehr Geld für den Kunden.

**„Das Nostro- und Vostro-Konto sind zwei verschiedene Konten."**
Es ist dasselbe Konto — Nostro aus Sicht der haltenden Bank, Vostro aus Sicht der führenden Bank.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Korrespondenzbanken und Nostro/Vostro](korrespondenzbanken-nostro-vostro.md), [Valuta und Wertstellung](valuta-wertstellung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 Artikel 83 — Wertstellung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [SWIFT: Understanding Correspondent Banking](https://www.swift.com/your-needs/financial-crime-cyber-security/know-your-correspondent-kyc-registry) | Branchendokument | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum ist eine Gutschrift auf dem Girokonto eines Kunden in der Bankbilanz eine Haben-Buchung auf einem Passivkonto?
2. Was ist der Unterschied zwischen Nostro- und Vostro-Konto — und handelt es sich um ein oder zwei Konten?
3. Zeichnen Sie alle Buchungssätze bei einer Überweisung von 10.000 EUR zwischen zwei Banken.
