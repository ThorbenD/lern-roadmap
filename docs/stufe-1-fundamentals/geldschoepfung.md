---
title: "Geldschöpfung"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Bank of England: Money creation in the modern economy (2014)"
  - "Deutsche Bundesbank: Geld und Geldpolitik (2019)"
  - "Bundesbank: How money is created (2017)"
verwandte_themen:
  - "giralgeld-vs-zentralbankgeld.md"
  - "rolle-zentralbanken.md"
---

# Geldschöpfung

## Lernziel

> - Den modernen Prozess der Geldschöpfung durch Geschäftsbanken (Kreditschöpfung ex nihilo) erklären können.
> - Den veralteten Geldmultiplikator-Ansatz vom modernen Endogenitätsansatz unterscheiden.
> - Verstehen, welche Faktoren die Kreditvergabe tatsächlich begrenzen (Eigenkapital, nicht Reserven).
> - Die Bedeutung der Geldschöpfung für die Liquidität im Zahlungsverkehr einordnen können.

## Einordnung

Geldschöpfung ist ein häufig missverstandenes Grundlagenthema. Die populäre Vorstellung, Banken würden Spareinlagen weiterreichen, ist seit mindestens 2014 offiziell als falsch klassifiziert. Die Bank of England hat in einem vielzitierten Artikel klargestellt, wie Geld tatsächlich entsteht — durch den Kreditvergabeprozess der Geschäftsbanken selbst. Dieses Wissen ist fundamental für das Verständnis von Zahlungsverkehrsliquidität.

## Inhalt

### Das traditionelle Modell (Geldmultiplikator — veraltet)

Das traditionelle Lehrbuch-Modell stellt Geldschöpfung so dar: Die Zentralbank stellt Basisgeld (M0, Zentralbankgeld) bereit. Geschäftsbanken nehmen Einlagen an und verleihen einen Teil davon weiter. Durch den Reservesatz (z.B. 10%) entsteht ein "Geldmultiplikator": 100 EUR Zentralbankgeld werden zu 1.000 EUR Giralgeld.

**Warum dieses Modell falsch ist:**
- Banken verleihen keine Einlagen weiter — sie schaffen beim Kreditvergabeprozess neues Giralgeld
- In der Praxis gibt es keine feste Verbindung zwischen Reserven und Kreditvolumen
- Zentralbanken setzen Zinssätze, nicht Geldmengen — sie passen das Basisgeld der Nachfrage an
- Die Europäische Zentralbank hat dies ausdrücklich bestätigt

### Das moderne Modell (Endogenität der Geldmenge)

**Kreditschöpfung ex nihilo:** Wenn eine Bank einen Kredit vergibt, entsteht neues Giralgeld buchhalterisch "aus dem Nichts" (ex nihilo). Der Prozess:

1. Kunde beantragt Kredit über 100.000 EUR
2. Bank prüft Kreditwürdigkeit und genehmigt
3. Bank bucht: **Forderung (Kredit) 100.000 EUR** auf der Aktivseite
4. Bank bucht gleichzeitig: **Verbindlichkeit (Kontogutschrift) 100.000 EUR** auf der Passivseite
5. Das Konto des Kunden zeigt nun 100.000 EUR Guthaben — neues Giralgeld ist entstanden

Es wurden keine vorhandenen Einlagen verwendet. Das Giralgeld wurde neu geschöpft.

**Tilgung vernichtet Geld:** Wenn der Kunde das Darlehen zurückzahlt, wird das Giralgeld vernichtet:
- Kontobelastung: 100.000 EUR (Verbindlichkeit der Bank sinkt)
- Kreditrückzahlung: Forderung der Bank sinkt

### Mindestreserve in der Praxis

Die EZB-Mindestreservepflicht verlangt, dass Banken einen bestimmten Prozentsatz ihrer relevanten Verbindlichkeiten als Reserve bei der Zentralbank halten müssen:
- **Bis 2012:** 2%
- **2012–2023:** 1%
- **Seit 2023:** 1% (aber unverzinst; Überreserven ebenfalls unverzinst — dies änderte den Anreiz zur Hortung von Überschussreserven)

**Kritische Erkenntnis:** Die Mindestreserve begrenzt die Kreditvergabe in der Praxis kaum. Wenn eine Bank einen rentablen Kredit vergeben will, aber zu wenig Reserven hat, leiht sie sich Reserven am Interbankenmarkt (z.B. über TARGET2) oder von der Zentralbank. Reserven folgen der Kreditvergabe — sie preceden sie nicht.

### Was die Kreditvergabe tatsächlich begrenzt

**Eigenkapitalanforderungen (Basel III/CRR):**
Der eigentliche Begrenzungsfaktor ist das regulatorische Eigenkapital (Capital Requirements Regulation, CRR). Jeder Kredit erfordert Eigenkapital-Unterlegung abhängig vom Risikogewicht:
- Staatsanleihen: 0% Risikogewicht → kaum Eigenkapital erforderlich
- Hypothekarkredite: 35–75% (Standard-IRB)
- Unternehmenskredite: 20–150% je nach Rating
- Unbesicherte Verbraucherkredite: 75–150%

**Profitabilitätskalkulation:**
Banken vergeben nur Kredite, wenn der erwartete Ertrag (Zinsmarge) die Kapitalkosten und das Kreditrisiko übersteigt.

**Kreditnachfrage:**
Keine Bank kann mehr Kredite vergeben als nachgefragt wird. Die Wirtschaftslage, Zinsniveau und Kreditwürdigkeit der Kreditnehmer bestimmen die Nachfrage.

**Liquiditätsrisiko:**
Nach der Kreditvergabe kann Giralgeld abfließen (Kunde zahlt an andere Banken). Die Bank muss sicherstellen, dass sie diese Abflüsse finanzieren kann (Refinanzierung, Einlagen, Liquiditätspuffer nach LCR/NSFR).

### Bedeutung für den Zahlungsverkehr

**Liquiditätsversorgung:** Geschäftsbanken schaffen Giralgeld für den Alltag. Ohne Kreditvergabe würde die im Wirtschaftskreislauf verfügbare Geldmenge sinken — weniger Transaktionen wären möglich.

**Intraday-Liquidität:** Für Großbetragssysteme (TARGET2/T2) benötigen Banken Zentralbankgeld. Dieses beschaffen sie durch:
- Repo-Geschäfte mit der EZB (Hauptrefinanzierungsgeschäfte)
- Innertageskredite von der Bundesbank (collateralized)
- Verkauf von Wertpapieren an die EZB im Rahmen von Offenmarktoperationen

**Giralgeld-Clearing:** Wenn Bank A Giralgeld an Bank B überweist, ändert sich die Bilanzsumme der Banken: A's Verbindlichkeiten sinken, B's steigen. Der Ausgleich erfolgt über Zentralbankgeld in TARGET2/T2 — Interbanken-Zahlungsverkehr verändert letztlich immer Zentralbankgeld-Bestände der beteiligten Banken.

### Der Kreislauf in der Gesamtwirtschaft

```
Kreditvergabe → Giralgeld entsteht → Transaktionen → Einlagen bei verschiedenen Banken
→ Tilgung → Giralgeld vernichtet
```

Im Nettoergebnis: Wächst die Kreditvergabe, wächst die Geldmenge. Schrumpft sie, schrumpft die Geldmenge. Die EZB beeinflusst diesen Prozess indirekt über den Zinssatz, nicht direkt über Geldmengensteuerung.

## Ablauf / Prozess

```mermaid
flowchart TD
    A[Kreditnachfrage des Kunden] --> B{Bank prüft:<br/>Kreditwürdigkeit<br/>Eigenkapital-Unterlegung<br/>Rentabilität}
    B -->|Genehmigt| C[Kreditvertrag unterzeichnet]
    B -->|Abgelehnt| Z[Kein neues Geld entsteht]
    C --> D[Bank bucht:<br/>AKTIVA: Kreditforderung +100.000€<br/>PASSIVA: Kontogutschrift +100.000€]
    D --> E[Neues Giralgeld entstanden!<br/>100.000€ auf Kundenkonto]
    E --> F[Kunde verwendet Kredit<br/>z.B. Hauskauf, Investition]
    F --> G{Giralgeld fließt ab<br/>zu anderen Banken}
    G -->|Interbank-Ausgleich via TARGET2| H[Zentralbankgeld bewegt sich<br/>zwischen Bankkonten bei Bundesbank]
    F --> I[Kredit läuft → Zins + Tilgung]
    I --> J[Tilgung: Giralgeld vernichtet<br/>AKTIVA: Kreditforderung -100€<br/>PASSIVA: Konto -100€]

    style E fill:#90EE90
    style J fill:#FFB6C1
```

## Häufige Missverständnisse

**1. "Banken verleihen Spareinlagen weiter"**
Falsch. Banken schaffen neues Giralgeld bei der Kreditvergabe. Spareinlagen beschränken die Kreditvergabe nicht direkt — sie sind Folge von vorher geschöpftem Giralgeld, das irgendwo als Einlage gelandet ist. Quelle: Bank of England Quarterly Bulletin 2014/Q1.

**2. "Die Bundesbank/EZB kontrolliert die Geldmenge direkt"**
Zentralbanken kontrollieren primär kurzfristige Zinssätze (den "Preis" des Geldes), nicht die Menge. In der Praxis ist die Geldmenge endogen — sie entsteht durch Kreditnachfrage und Kreditvergabebereitschaft der Banken, nicht durch Zentralbankentscheidungen.

**3. "Der Mindestreservesatz begrenzt die Kreditvergabe"**
In modernen Volkswirtschaften ist das nicht der entscheidende Faktor. Wenn eine Bank mit mehr Eigenkapital ausgestattet ist, kann sie mehr Kredite vergeben — unabhängig vom Reservesatz. Regulatorisches Eigenkapital (Basel III) ist der tatsächliche Hauptbeschränkungsfaktor.

**4. "Geldschöpfung durch Banken ist problematisch oder illegal"**
Das Gegenteil ist der Fall: Geldschöpfung durch Banken ist bewusst so konstruiert und ermöglicht die Kreditversorgung der Wirtschaft. Die Regulierung (Eigenkapitalanforderungen, Einlagensicherung, Liquiditätspuffer) stellt sicher, dass dieser Prozess stabil bleibt.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Rolle der Zentralbanken](rolle-zentralbanken.md), [Intraday-Liquidität](../stufe-7-experten/intraday-liquiditaet.md)
- Verwandte Themen: [Konten und Buchungslogik](konten-buchungslogik.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [McLeay/Radia/Thomas: Money creation in the modern economy (2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy) | Akademischer Artikel (Bank of England) | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Wie Geld entsteht (2017)](https://www.bundesbank.de/de/aufgaben/themen/wie-geld-entsteht-773892) | Offizielle Erklärung | ⭐⭐⭐⭐⭐ |
| [Jakab/Kumhof: Banks are not intermediaries of loanable funds (2015)](https://www.bankofengland.co.uk/working-paper/2015/banks-are-not-intermediaries-of-loanable-funds) | BIS/BoE Working Paper | ⭐⭐⭐⭐ |
| [EZB: Was Geld ist und wie es entsteht](https://www.ecb.europa.eu/explainers/tell-me-more/html/what_is_money.de.html) | EZB Erklärvideo/Artikel | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Beschreiben Sie den Buchungsvorgang bei einer Kreditvergabe in Höhe von 50.000 EUR. Welche Bilanzpositionen ändern sich?
2. Warum ist der Geldmultiplikator-Ansatz (Zentralbankgeld → Kreditvergabe) in der modernen Bankpraxis unzutreffend?
3. Welche drei Faktoren begrenzen die Kreditvergabe einer Geschäftsbank in der Praxis hauptsächlich?
4. Was passiert mit der Geldmenge, wenn alle Banken gleichzeitig ihre Kreditvergabe zurückfahren?
5. Erklären Sie, warum die Bundesbank den Leitzins zur Steuerung der Wirtschaft nutzt und nicht die Geldmenge direkt kontrolliert.
