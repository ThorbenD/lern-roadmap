---
title: "Giralgeld vs. Zentralbankgeld"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Deutsche Bundesbank: Geld und Geldpolitik (2019)"
  - "Bank of England: Money creation in the modern economy (2014)"
  - "EZB: What is central bank money? (2023)"
verwandte_themen:
  - "geldschoepfung.md"
  - "clearing-vs-settlement.md"
  - "rtgs-grundlagen.md"
---

# Giralgeld vs. Zentralbankgeld

## Lernziel

> - Den Unterschied zwischen Giralgeld (Buchgeld der Geschäftsbanken) und Zentralbankgeld (M0) präzise erklären können.
> - Verstehen, warum Großbetragszahlungssysteme wie TARGET2/T2 ausschließlich in Zentralbankgeld setteln.
> - Das Konzept der Settlement-Finalität und deren Abhängigkeit von der Geldart einordnen können.
> - Den Geldfluss bei einer Überweisung auf beiden Ebenen (Giralgeld und Zentralbankgeld) nachvollziehen können.

## Einordnung

Bevor man Zahlungssysteme verstehen kann, muss man die zwei grundlegend verschiedenen Arten von Geld kennen, die im modernen Finanzsystem existieren. Giralgeld und Zentralbankgeld unterscheiden sich nicht nur technisch, sondern vor allem in ihrer Rechtsnatur und ihrem Risikoprofil. Dieses Verständnis ist die Basis für alle weiterführenden Themen des Zahlungsverkehrs.

## Inhalt

### Was ist Giralgeld?

Giralgeld (auch: Buchgeld, Depositengeld, Bankengeld) ist das Geld, das auf Konten bei Geschäftsbanken geführt wird. Wenn ein Kunde 1.000 EUR auf seinem Girokonto bei der Sparkasse hat, besitzt er eine **Forderung gegen die Sparkasse** in Höhe von 1.000 EUR — kein eigenständiges Geld, sondern ein Versprechen der Bank.

**Rechtliche Einordnung:** Giralgeld ist eine privatrechtliche Schuldposition. Die Bank schuldet dem Kunden Geld, wenn er es abhebt oder weiterleitet. Im Unterschied zu Bargeld ist Giralgeld **kein gesetzliches Zahlungsmittel** im technischen Sinne — Gläubiger können Zahlung in Bargeld verlangen, nicht in Buchgeld. In der Praxis wird Giralgeld aber faktisch als Zahlungsmittel akzeptiert.

**Schöpfung:** Giralgeld entsteht, wenn Banken Kredite vergeben oder Einlagen entgegennehmen. Wenn die Bundesbank Daten zu "Geldmengen" veröffentlicht, bezieht sich M1 (Bargeld + täglich fällige Einlagen) und M2/M3 hauptsächlich auf Giralgeld. Giralgeld übersteigt Zentralbankgeld um ein Vielfaches.

**Risiko:** Da Giralgeld eine Forderung gegen eine Privatbank ist, trägt der Gläubiger ein **Gegenparteirisiko (Counterparty Risk)**. Wenn eine Bank insolvent wird, verliert der Kontoinhaber theoretisch sein Guthaben — abgesichert bis zu 100.000 EUR durch die gesetzliche Einlagensicherung (EU-Einlagensicherungsrichtlinie).

### Was ist Zentralbankgeld?

Zentralbankgeld (auch: Notenbankgeld, Basisgeld, M0) existiert in zwei Formen:
1. **Bargeld (Banknoten und Münzen):** Physisches Zentralbankgeld, das jeder halten kann.
2. **Zentralbankreserven (Reserve Accounts):** Guthaben von Geschäftsbanken auf ihren Konten bei der Zentralbank. Nur Banken (und bestimmte andere Finanzinstitute) können Zentralbankreserven halten.

**Rechtliche Einordnung:** Zentralbankgeld ist eine Verbindlichkeit der Zentralbank selbst. Da die Zentralbank als Lender of Last Resort fungiert und in einer Fiat-Währung nie technisch insolvent werden kann (sie kann Geld schöpfen), gibt es **kein Gegenparteirisiko** für den Halter von Zentralbankgeld. Zentralbankgeld repräsentiert **Settlement-Finalität** auf der höchsten Sicherheitsstufe.

**Schöpfung:** Zentralbankgeld wird von der Zentralbank geschöpft — durch Ankauf von Wertpapieren (Offenmarktgeschäfte), Kreditvergabe an Banken (Refinanzierungsgeschäfte) oder in historischen Extremfällen direkte Geldschöpfung. Die EZB kontrolliert die Menge des Zentralbankgelds durch Geldpolitik.

### Warum TARGET2/T2 in Zentralbankgeld settelt

RTGS-Systeme wie TARGET2/T2 setteln ausschließlich in Zentralbankgeld. Dies hat mehrere Gründe:

**1. Settlement-Finalität:** Eine Zahlung in Zentralbankgeld ist **unwiderruflich und endgültig**, sobald sie gebucht ist. Der Empfänger muss sich keine Sorgen machen, dass das Geld wieder zurückgebucht wird (Haftungsrisiko) oder die Gegenbank insolvent wird. Giralgeld-Überweisungen hingegen sind solange nicht "final", wie die sendende Bank die Forderung noch widerrufen könnte.

**2. Systemisches Risiko:** Würden Großbetragszahlungen in Giralgeld abgewickelt, entstünde eine Kette von Gegenparteirisiken zwischen Banken. Ein einzelner Bankausfall könnte das gesamte Interbank-Zahlungssystem destabilisieren.

**3. Neutrales Geld:** Zentralbankgeld ist "neutral" — es gehört nicht einer bestimmten Geschäftsbank, sondern der Zentralbank. Alle Banken haben gleichen Zugang, und keine Bank hat einen Vorteil.

**4. Regulatorische Anforderung:** Die EU-Finalitätsrichtlinie (98/26/EG) und die BIS-Prinzipien für Finanzmarktinfrastrukturen (PFMIs) schreiben vor, dass systemrelevante Zahlungssysteme in einer Weise setteln müssen, die Settlement-Finalität garantiert — was praktisch Zentralbankgeld erfordert.

### Kontenstruktur im deutschen Bankensystem

Jede Bank, die am deutschen/europäischen Zahlungsverkehr teilnimmt, hat ein Konto bei der Bundesbank (oder einer anderen nationalen Zentralbank des Eurosystems). Dieses Konto wird als **Zentralbankkonto (PM-Account in TARGET2/T2)** bezeichnet.

Wenn Bank A einen Großbetrag an Bank B überweist:
- Bank A's Konto bei der Bundesbank wird **belastet**
- Bank B's Konto bei ihrer Zentralbank wird **gutgeschrieben**
- Das Geld wechselt in Zentralbankgeld den Besitzer — unwiderruflich.

Parallel dazu laufen Buchungen auf der Giralgeld-Ebene: Die Konten der Endkunden bei ihren Banken werden angepasst. Aber die Endgültigkeit der Transaktion ergibt sich aus dem Zentralbankgeld-Settlement.

### Praxisbeispiel: Überweisung von Firma A zu Firma B

**Situation:** Firma A (Konto bei Deutsche Bank) überweist 500.000 EUR an Firma B (Konto bei Commerzbank).

**Giralgeld-Ebene:**
- Deutsche Bank belastet das Konto von Firma A um 500.000 EUR
- Commerzbank schreibt Firma B 500.000 EUR gut

**Zentralbankgeld-Ebene (TARGET2/T2):**
- Deutsche Bank sendet Zahlungsauftrag über TARGET2
- Bundesbank belastet das TARGET2-Konto der Deutschen Bank um 500.000 EUR
- Bundesbank schreibt dem TARGET2-Konto der Commerzbank 500.000 EUR gut
- Settlement ist final und unwiderruflich

**Zeitlicher Ablauf:**
- Die Giralgeld-Buchung beim Kunden kann vor oder nach dem Settlement erfolgen
- Settlement-Finalität entsteht aber erst mit der Buchung in Zentralbankgeld

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant FA as Firma A
    participant DB as Deutsche Bank
    participant BuBa as Bundesbank (TARGET2/T2)
    participant CB as Commerzbank
    participant FB as Firma B

    FA->>DB: Überweisungsauftrag 500.000 EUR
    Note over DB: Giralgeld-Ebene:<br/>Belastung Konto Firma A

    DB->>BuBa: Zahlungsauftrag in TARGET2/T2
    Note over BuBa: Zentralbankgeld-Ebene:<br/>Belastung DB-Konto
    BuBa->>CB: Gutschrift auf CB-Konto
    Note over BuBa: Settlement FINAL & UNWIDERRUFLICH

    CB->>FB: Gutschrift auf Konto Firma B
    Note over CB: Giralgeld-Ebene:<br/>Gutschrift Konto Firma B

    Note over FA,FB: Transaktion abgeschlossen:<br/>Zentralbankgeld-Settlement = Finalität
```

## Häufige Missverständnisse

**1. "Banken verleihen Spareinlagen"**
Das ist eine vereinfachte (und veraltete) Darstellung. Banken schaffen Giralgeld bei der Kreditvergabe neu — sie benötigen keine vorhandenen Einlagen als "Reservoir". Der Einlagemultiplikator-Ansatz ist überholt (Bank of England, 2014). Spareinlagen beschränken die Kreditvergabe nicht direkt; es sind Eigenkapitalanforderungen und Regulierung, die als Hauptbeschränkungen wirken.

**2. "Giralgeld und Zentralbankgeld sind dasselbe Geld in verschiedenen Formen"**
Sie sind fundamental verschieden. Giralgeld ist eine Privatschuldposition mit Gegenparteirisiko. Zentralbankgeld ist eine Zentralbankverbindlichkeit ohne praktisches Ausfallrisiko. Dieser Unterschied erklärt, warum Großbetragszahlungen nur in Zentralbankgeld as final gelten.

**3. "Eine Überweisung ist nach der Bankbuchung abgeschlossen"**
Settlement-Finalität entsteht erst mit der Buchung in Zentralbankgeld, nicht mit der Giralgeld-Buchung beim Kunden. Im RTGS-Kontext bedeutet das: erst wenn das TARGET2/T2-Konto der Empfängerbank gutgeschrieben ist, ist die Zahlung final.

**4. "Digitales Giralgeld auf Bankkonten ist dasselbe wie ein digitaler Euro"**
Ein digitaler Euro wäre Zentralbankgeld in digitaler Form — direkte Verbindlichkeit der EZB ohne Gegenparteirisiko gegenüber einer Geschäftsbank. Digitales Bankguthaben ist Giralgeld, das ein Bankausfallrisiko trägt (bis zur Einlagensicherungsgrenze).

## Querverweise

- Voraussetzung: keine (Einstiegsthema)
- Vertiefung: [Geldschöpfung](geldschoepfung.md), [RTGS-Grundlagen](rtgs-grundlagen.md)
- Verwandte Themen: [Clearing vs. Settlement](clearing-vs-settlement.md), [Gross vs. Net Settlement](gross-vs-net-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [McLeay/Radia/Thomas: Money creation in the modern economy (2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy) | Akademischer Artikel (Bank of England) | ⭐⭐⭐⭐⭐ |
| [Deutsche Bundesbank: Geld und Geldpolitik](https://www.bundesbank.de/de/publikationen/schule-und-bildung/geld-und-geldpolitik-724174) | Lehrmaterial | ⭐⭐⭐⭐⭐ |
| [EZB: What is central bank money?](https://www.ecb.europa.eu/explainers/tell-me/html/what-is-central-bank-money.de.html) | Offizielle Erklärung | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Payment system design and participant operational disruptions (2021)](https://www.bis.org/cpmi/publ/d201.htm) | BIS Working Paper | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Warum ist Giralgeld kein gesetzliches Zahlungsmittel? Was folgt daraus für die Praxis?
2. Erklären Sie, warum das TARGET2/T2-System ausschließlich in Zentralbankgeld settelt und nicht in Giralgeld.
3. Eine Bank wird insolvent. Welche Konsequenzen hat das für (a) Inhaber von Giralgeld bei dieser Bank und (b) Inhaber von Zentralbankreserven (hypothetisch)?
4. Beschreiben Sie den Geldfluss bei einer Überweisung von 1 Million EUR zwischen zwei Banken auf beiden Ebenen (Giralgeld und Zentralbankgeld).
5. Was versteht man unter "Settlement-Finalität" und warum ist sie im Zahlungsverkehr so wichtig?
