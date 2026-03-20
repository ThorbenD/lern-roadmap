---
title: "Konten und Buchungslogik im Zahlungsverkehr"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Das Prinzip der doppelten Buchführung im Zahlungsverkehrs-Kontext anwenden können.
> - Buchungssätze bei einer Überweisung auf allen drei Ebenen (Kunde, Korrespondenzbank, Empfänger) nachvollziehen.
> - Den Unterschied zwischen Nostro- und Vostro-Perspektive mit konkreten Buchungsbeispielen erläutern.
> - Buchungstag, Wertstellung und Valuta voneinander abgrenzen und die PSD2-Anforderungen kennen.

## Einordnung

Buchungslogik ist das Fundament jeder Zahlungsverkehrsoperation. Ohne Verständnis der Doppik und der Kontenstruktur sind Interbank-Zahlungsflüsse, Float-Management und Nostro-Rekondiliationen nicht nachvollziehbar. Dieses Thema verbindet Buchhaltungsgrundlagen mit dem spezifischen Zahlungsverkehrs-Kontext.

## Inhalt

### Doppelte Buchführung (Doppik) im Zahlungsverkehrs-Kontext

Die doppelte Buchführung ("Doppik") besagt: **Jede Geschäftsvorfälle wird zweimal gebucht — einmal im Soll, einmal im Haben.** Die Summe aller Sollbuchungen entspricht immer der Summe aller Habenbuchungen.

Im Bankkontext gilt:
- **Soll = Belastung (Debit):** Auf Aktivkonten steigt der Wert; auf Passivkonten sinkt er.
- **Haben = Gutschrift (Credit):** Auf Aktivkonten sinkt der Wert; auf Passivkonten steigt er.

**Kritische Besonderheit für Banken:**
Die Bilanzperspektive einer Bank ist das Gegenteil der Kundenperspektive:
- Kundenkonto (Girokonto): In der **Bankbilanz ist es eine Verbindlichkeit (Passivkonto)**.
- Wenn der Kunde Geld einzahlt, steigt die Verbindlichkeit der Bank → Haben-Buchung auf dem Kundenkonto der Bank.
- Daher: "Kontogutschrift beim Kunden" = Haben-Buchung in der Bankbilanz.

### Buchungssätze bei einer SEPA-Überweisung

**Beispiel:** Müller (Deutsche Bank) überweist 1.000 EUR an Schmidt (Commerzbank).

**Ebene 1 — Deutsche Bank (Auftraggeber-Bank):**

| Konto | Soll | Haben |
|---|---|---|
| Girokonto Müller (Verbindlichkeit der DB gegenüber Müller) | 1.000 EUR | — |
| Nostro-Konto bei Bundesbank (TARGET2-Konto) | — | 1.000 EUR |

Interpretation: Deutsche Bank schuldet Müller 1.000 EUR weniger (Verbindlichkeit sinkt = Soll-Buchung auf Passivkonto). Das Geld fließt über das Zentralbankkonto.

**Ebene 2 — Bundesbank (TARGET2/T2 Settlement):**

| Konto | Soll | Haben |
|---|---|---|
| TARGET2-Konto Deutsche Bank | 1.000 EUR | — |
| TARGET2-Konto Commerzbank | — | 1.000 EUR |

Interpretation: Das Guthaben der Deutschen Bank bei der Bundesbank sinkt; das der Commerzbank steigt.

**Ebene 3 — Commerzbank (Empfänger-Bank):**

| Konto | Soll | Haben |
|---|---|---|
| Nostro-Konto bei Bundesbank (TARGET2-Konto) | 1.000 EUR | — |
| Girokonto Schmidt (Verbindlichkeit der CB gegenüber Schmidt) | — | 1.000 EUR |

Interpretation: Commerzbank hat nun 1.000 EUR mehr auf ihrem Zentralbankkonto (Aktivseite steigt = Soll) und schuldet Schmidt 1.000 EUR mehr (Verbindlichkeit steigt = Haben auf Passivkonto).

### Nostro vs. Vostro — exakte Definitionen

Diese Begriffe beschreiben das **gleiche Konto aus zwei verschiedenen Perspektiven**:

**Nostro-Konto ("unser Konto bei euch"):**
Das Konto, das Bank A bei ihrer Korrespondenzbank B unterhält. Aus Sicht von Bank A:
- Nostro-Konto ist ein **Aktivposten** in der Bilanz von Bank A (Forderung gegen Bank B).
- Bank A sieht auf ihrem eigenen Kontoauszug (Mirror Account/Shadow Account) den Saldo.

**Vostro-Konto ("euer Konto bei uns"):**
Das gleiche Konto, aber aus Sicht von Bank B:
- Vostro-Konto ist ein **Passivposten** in der Bilanz von Bank B (Verbindlichkeit gegenüber Bank A).
- Bank B bezeichnet das Konto als Vostro oder "Due to Account".

**Buchungsbeispiel aus Nostro/Vostro-Perspektive:**

Bank A (Deutschland) sendet 50.000 EUR an Bank C (USA) via Korrespondenzbank B (USA).

*Bei Bank A:*
```
Nostro-Konto bei Bank B (Aktivkonto): -50.000 EUR (Haben)
Kundenkonto Auftraggeber (Passivkonto): -50.000 EUR (Soll)
```

*Bei Bank B (Korrespondenzbank):*
```
Vostro-Konto von Bank A (Passivkonto): -50.000 EUR (Soll)
Nostro-Konto bei Fedwire/CHIPS: -50.000 EUR (Haben)
... [Kette weiter zu Bank C]
```

### Kontentypen im Zahlungsverkehr

**Korrespondenzbankkonto (Nostro/Vostro):**
Für grenzüberschreitende Zahlungen in Fremdwährungen. USD-Zahlungen laufen über Nostro-Konten bei US-Banken. GBP-Zahlungen über Nostro-Konten bei UK-Banken.

**TARGET2/T2-Konto (PM-Account, Payment Module):**
Konto einer Bank bei ihrer nationalen Zentralbank für Euro-Großbetragszahlungen.

**TIPS-Dedicated Cash Account (DCA):**
Konto für Instant-Payment-Settlement, separat vom PM-Account in T2.

### Buchungstag, Wertstellung (Valuta) und Verfügbarkeit

Diese drei Begriffe werden im Kundengespräch und in der Praxis häufig verwechselt:

**Buchungstag (Posting Date / Booking Date):**
Der Tag, an dem ein Zahlungsvorgang in der Bankbuchhaltung erfasst wird. Der Buchungstag erscheint im Kontoauszug. Er sagt noch nichts über Zinswirkung oder Verfügbarkeit.

**Wertstellung (Value Date / Valuta):**
Das Datum, ab dem:
- Ein Guthaben **verzinst** wird (bei Spareinlagen relevant)
- Ein Saldo für die **Zinswertigkeit** berücksichtigt wird
- Historisch: Banken nutzten die Differenz zwischen Buchungs- und Wertstellungsdatum zur Generierung von Zinserträgen (Float).

**Verfügbarkeit (Availability):**
Das Datum, ab dem der Betrag tatsächlich verfügt werden kann (Überweisungen, Abhebungen).

**PSD2-Anforderung (Art. 83):**
Für Zahlungsgutschriften gilt seit PSD2: "Der Wertstellungstag einer dem Zahlungskonto des Zahlungsempfängers gutgeschriebenen Zahlung ist spätestens der Geschäftstag, an dem der Betrag dem Konto des Zahlungsdienstleisters des Zahlungsempfängers gutgeschrieben wurde." Banken dürfen die Wertstellung nicht mehr verzögern.

**Historischer Float:**
Vor PSD2 war es gängige Praxis, z.B.:
- Überweisung eingeht am Dienstag → Wertstellung erst Donnerstag
- Bank verdient 2 Tage Zinsen auf dem Betrag

Dies ist nach PSD2 für reguläre Zahlungen nicht mehr zulässig.

**Ausführungsfristen SEPA:**
- SCT (SEPA Credit Transfer): max. D+1 Bankarbeitstag
- SCT Inst. (Instant): max. 10 Sekunden
- SDD (Lastschrift): Präsentation D-5 (first) bzw. D-2 (recurrent) vor Fälligkeitstag

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Kunde_A as Kunde A (Müller)
    participant Bank_A as Deutsche Bank
    participant TARGET2 as TARGET2/T2 (Bundesbank)
    participant Bank_B as Commerzbank
    participant Kunde_B as Kunde B (Schmidt)

    Note over Kunde_A,Kunde_B: Tag D — Überweisung 1.000 EUR

    Kunde_A->>Bank_A: Überweisungsauftrag 1.000 EUR
    Note over Bank_A: Buchung:<br/>Konto Müller -1.000 EUR (Soll)<br/>Nostro-Konto -1.000 EUR (Haben)

    Bank_A->>TARGET2: SEPA-Zahlungsnachricht (pacs.008)
    Note over TARGET2: Settlement in Zentralbankgeld:<br/>DB-Konto -1.000 EUR<br/>CB-Konto +1.000 EUR<br/>FINAL & UNWIDERRUFLICH

    TARGET2->>Bank_B: Benachrichtigung Gutschrift
    Note over Bank_B: Buchung:<br/>Nostro-Konto +1.000 EUR (Soll)<br/>Konto Schmidt +1.000 EUR (Haben)

    Bank_B->>Kunde_B: Gutschrift 1.000 EUR
    Note over Kunde_B: Wertstellung = Buchungstag<br/>(PSD2-Anforderung)
```

## Häufige Missverständnisse

**1. "Soll bedeutet mehr Geld, Haben weniger Geld"**
Falsch — das gilt nur für Aktivkonten. Auf Passivkonten (wie dem Kundenkonto in der Bankbilanz) bedeutet Haben-Buchung mehr Geld für den Kunden. Die Begriffe Soll und Haben beziehen sich auf buchhalterische Seiten, nicht auf "gut" oder "schlecht".

**2. "Das Nostro-Konto und das Vostro-Konto sind verschiedene Konten"**
Es ist dasselbe Konto — nur aus zwei Perspektiven betrachtet. Nostro: aus Sicht der Bank, die das Konto hält. Vostro: aus Sicht der Bank, die das Konto führt.

**3. "Wertstellung und Buchungstag sind immer identisch"**
Nur für Gutschriften nach PSD2-Vorgabe. Bei Belastungen (Überweisungsausgänge) oder bei älteren Kontoprodukten kann es immer noch Unterschiede geben. Auch bei Auslandszahlungen (außerhalb PSD2-Geltungsbereich) können Differenzen bestehen.

**4. "Die Bank bucht sofort, wenn ich die Überweisung eingebe"**
Online-Banking-Überweisungen können in Batches verarbeitet werden (z.B. nachts). Der angezeigte "Auftrag" ist nicht identisch mit dem abgeschlossenen Buchungsvorgang.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Korrespondenzbanken und Nostro/Vostro](korrespondenzbanken-nostro-vostro.md), [Valuta und Wertstellung](valuta-wertstellung.md)
- Verwandte Themen: [Clearing vs. Settlement](clearing-vs-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [PSD2 Artikel 83 — Wertstellung und Verfügbarkeit](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015L2366) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Zahlungsverkehrsstatistik](https://www.bundesbank.de/de/statistiken/banken-und-andere-finanzielle-institute/zahlungsverkehr) | Statistik | ⭐⭐⭐⭐ |
| [SWIFT: Understanding Correspondent Banking](https://www.swift.com/your-needs/financial-crime-cyber-security/know-your-correspondent-kyc-registry/correspondent-banking) | Branchendokument | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie, warum eine Gutschrift auf dem Girokonto eines Kunden in der Bankbilanz eine Haben-Buchung auf einem Passivkonto ist.
2. Was ist der Unterschied zwischen dem Nostro-Konto aus Sicht von Bank A und dem Vostro-Konto aus Sicht von Bank B — und handelt es sich dabei um ein oder zwei Konten?
3. Welche PSD2-Anforderung gilt für die Wertstellung von Zahlungsgutschriften, und was war die frühere Praxis?
4. Zeichnen Sie die Buchungssätze aller beteiligten Parteien bei einer Überweisung von 10.000 EUR zwischen zwei verschiedenen Banken auf.
5. Was versteht man unter "Float" und warum ist er aus Bankperspektive historisch relevant gewesen?
