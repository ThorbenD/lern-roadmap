---
title: "Geldschöpfung"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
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

> - Den modernen Prozess der Geldschöpfung (Kreditschöpfung ex nihilo) erklären.
> - Den veralteten Geldmultiplikator vom Endogenitätsansatz unterscheiden.
> - Verstehen, was die Kreditvergabe tatsächlich begrenzt (Eigenkapital, nicht Reserven).

## Einordnung

Das Lehrbuch-Modell „Banken verleihen Spareinlagen" ist seit 2014 offiziell widerlegt (Bank of England). Geld entsteht durch den Kreditvergabeprozess der Banken selbst — dies ist fundamental für das Verständnis von Zahlungsverkehrsliquidität.

## Inhalt

### Kreditschöpfung ex nihilo

Wenn eine Bank einen Kredit vergibt, entsteht neues Giralgeld **buchhalterisch aus dem Nichts**:

1. Kunde beantragt Kredit über 100.000 EUR
2. Bank prüft Kreditwürdigkeit und Eigenkapital-Unterlegung
3. Bank bucht: **Aktiva — Kreditforderung +100.000 EUR**
4. Bank bucht gleichzeitig: **Passiva — Kontogutschrift +100.000 EUR**
5. Neues Giralgeld ist entstanden — keine Spareinlage wurde verwendet

**Tilgung vernichtet Geld:** Rückzahlung = Kreditforderung sinkt + Konto belastet → Giralgeld vernichtet.

### Was die Kreditvergabe tatsächlich begrenzt

- **Eigenkapitalanforderungen (Basel III/CRR):** Hauptfaktor — jeder Kredit braucht Eigenkapital-Unterlegung (0 % für Staatsanleihen bis 150 % für unbesicherte Verbraucherkredite)
- **Profitabilität:** Zinsmarge muss Kapitalkosten und Kreditrisiko übersteigen
- **Kreditnachfrage:** Keine Bank kann mehr vergeben als nachgefragt wird
- **Liquiditätsrisiko:** Abfließendes Giralgeld muss refinanziert werden (LCR/NSFR)

*Mindestreserve (1 %) begrenzt Kreditvergabe in der Praxis kaum — Reserven folgen der Kreditvergabe, sie preceden sie nicht.*

### Bedeutung für den Zahlungsverkehr

- Kreditvergabe schafft Giralgeld für Alltagstransaktionen
- Interbank-Zahlungen (TARGET2/T2) bewegen Zentralbankgeld — beschafft via Repo oder EZB-Refinanzierung
- Wächst die Kreditvergabe → Geldmenge steigt; schrumpft sie → Geldmenge sinkt

## Ablauf / Prozess

```mermaid
flowchart TD
    A[Kreditnachfrage des Kunden] --> B{Bank prüft:<br/>Kreditwürdigkeit<br/>Eigenkapital-Unterlegung<br/>Rentabilität}
    B -->|Genehmigt| C[Kreditvertrag unterzeichnet]
    B -->|Abgelehnt| Z[Kein neues Geld entsteht]
    C --> D[Bank bucht:<br/>AKTIVA: Kreditforderung +100.000€<br/>PASSIVA: Kontogutschrift +100.000€]
    D --> E[Neues Giralgeld entstanden!<br/>100.000€ auf Kundenkonto]
    E --> F[Kunde verwendet Kredit]
    F --> G{Giralgeld fließt ab<br/>zu anderen Banken}
    G -->|Interbank-Ausgleich via TARGET2| H[Zentralbankgeld bewegt sich<br/>zwischen Bankkonten]
    F --> I[Tilgung: Giralgeld vernichtet]

    style E fill:#90EE90
    style I fill:#FFB6C1
```

## Häufige Missverständnisse

**„Banken verleihen Spareinlagen weiter."**
Falsch. Banken schaffen neues Giralgeld bei der Kreditvergabe. Einlagen sind Folge bereits geschöpften Giralgelds, nicht dessen Quelle (Bank of England 2014).

**„Der Mindestreservesatz begrenzt die Kreditvergabe."**
In modernen Volkswirtschaften nicht der entscheidende Faktor. Regulatorisches Eigenkapital (Basel III) ist der tatsächliche Hauptbeschränkungsfaktor.

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Rolle der Zentralbanken](rolle-zentralbanken.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [McLeay/Radia/Thomas: Money creation in the modern economy (2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy) | Bank of England | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Wie Geld entsteht (2017)](https://www.bundesbank.de/de/aufgaben/themen/wie-geld-entsteht-773892) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Beschreiben Sie den Buchungsvorgang bei einer Kreditvergabe (50.000 EUR). Welche Bilanzpositionen ändern sich?
2. Warum ist der Geldmultiplikator-Ansatz in der modernen Bankpraxis unzutreffend?
3. Welche drei Faktoren begrenzen die Kreditvergabe einer Geschäftsbank tatsächlich?
