---
title: "Kartenorganisationen: Vier-Parteien-Modell, Interchange und Regulierung"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Interchange Fee Regulation (EU) 2015/751 (IFR)"
  - "Europäische Kommission — Interchange Fees for Card Payments Report (2020)"
  - "Rochet/Tirole (2002) — Cooperation Among Competitors (Zwei-Seiten-Märkte)"
verwandte_themen:
  - "./processing-anbieter.md"
  - "./payment-strategie-banken.md"
  - "../stufe-2-inland/girocard.md"
---

# Kartenorganisationen: Vier-Parteien-Modell, Interchange und Regulierung

## Lernziel

> - Geldfluss im Vier-Parteien-Modell vollständig beschreiben: Wer zahlt was an wen in welcher Reihenfolge.
> - IFR 2015/751 systematisch erklären: Obergrenzen, Ausnahmen und Auswirkungen auf Issuer-Erträge.
> - MSC = Interchange + Scheme Fee + Acquirer-Marge numerisch berechnen; Girocard-Modell abgrenzen.

## Einordnung

Das Vier-Parteien-Modell (Open Loop) von Visa/Mastercard ist eine der am meisten missverstandenen Strukturen im Zahlungsverkehr. Die EU-Interchange-Fee-Regulation (IFR, 2015) hat Interchange für Consumer Cards um 70–80% gesenkt — und gleichzeitig Scheme Fees stimuliert, die heute wieder im regulatorischen Fokus stehen.

## Inhalt

### Das Vier-Parteien-Modell

| Partei | Rolle | Beispiele |
|---|---|---|
| Karteninhaber | Zahlt mit Karte | Endverbraucher |
| **Issuer** | Gibt Karte aus, autorisiert | Deutsche Bank, Sparkasse |
| **Acquirer** | Akzeptiert Zahlung für Händler | Worldline, Nexi, Concardis |
| Händler | Akzeptiert Karte | Rewe, Amazon |
| **Scheme** | Regelwerk, Routing | Visa, Mastercard (kein direkter Zahlungsfluss!) |

### Geldfluss (Beispiel: 100 EUR Einkauf, Credit Card)

- Händler erhält **~98,20 EUR netto** (nach MSC-Abzug)
- **MSC** (Merchant Service Charge) = IF + Scheme Fee + Acquirer-Marge = **~0,30 + 0,10 + 0,40 = 0,80 EUR**
- **Interchange Fee (IF):** Acquirer zahlt 0,30 EUR an Issuer (wichtigste Issuer-Ertragskomponente)
- **Scheme Fee:** Visa/MC erhält 0,10 EUR
- **Acquirer-Marge:** 0,40 EUR

**Interchange-Kategorisierung:** Debitkarte < Kreditkarte < Business Card; POS < E-Commerce; nach MCC variierend.

### IFR 2015/751 — EU-Interchange-Obergrenzen

| Kartentyp | IFR-Cap | Gilt für |
|---|---|---|
| Consumer Debit | 0,20% | EU/EWR, Vier-Parteien, Consumer |
| Consumer Credit | 0,30% | EU/EWR, Vier-Parteien, Consumer |
| Commercial Cards | Keine Obergrenze | IFR gilt nur Consumer |
| AmEx / Diners | Keine direkte Obergrenze | Drei-Parteien-Modell (Closed Loop) |

**Auswirkungen:** Issuer-Erträge –~2 Mrd. EUR/Jahr EU-weit; Kompensation über Kontogebühren, gestrichene Prämienprogramme. Scheme Fees von Visa/MC stiegen — EC-Kartelluntersuchung 2019/2020.

### Girocard-Modell (Deutschland)

- **Trägerschaft:** Deutsche Kreditwirtschaft (DK)
- **Gebühren:** Bilateral ausgehandelt (keine zentral gesetzte IF) — typisch 0,2–0,3% für Großhändler
- **Co-Badging:** IFR-Pflicht — Händler kann zwischen Girocard und Debit-MC/Visa wählen
- **Vorteil:** Kostengünstiger als internationale Schemes; **Nachteil:** Keine Prämienprogramme

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant KI as Karteninhaber
    participant Haendler as Händler
    participant Acquirer as Acquirer
    participant Scheme as Visa/MC
    participant Issuer as Issuer

    Note over KI,Issuer: Phase 1: Autorisierung (ms)
    KI->>Haendler: Karte (100 EUR)
    Haendler->>Acquirer->>Scheme->>Issuer: Autorisierungsanfrage
    Issuer->>Issuer: Deckung + Fraud-Check
    Issuer->>Scheme->>Acquirer->>Haendler: Genehmigt

    Note over KI,Issuer: Phase 2: Clearing + Settlement (T+1/T+2)
    Haendler->>Acquirer: Batch-Clearing
    Acquirer->>Scheme: Clearing + IF-Berechnung
    Scheme->>Issuer: Clearing + IF-Netting
    Issuer->>KI: Kontoabbuchung / Monatsrechnung
    Note right of Issuer: IF = 0,30 EUR an Issuer
```

## Häufige Missverständnisse

**„Der Karteninhaber zahlt die Interchange."** Interchange ist eine Interbank-Gebühr zwischen Acquirer und Issuer. IFR verbietet Händlern in der EU sogar Surcharging für geregelte Karten — Karteninhaber zahlt sie indirekt über Produktpreise.

**„IFR hat Kartenzahlungen für Händler kostenlos gemacht."** IFR deckelte Interchange auf 0,20%/0,30%, aber Scheme Fees und Acquirer-Margen sind nicht gedeckelt und teilweise gestiegen. Typische MSC heute: 0,5–1,5%.

## Querverweise

- Voraussetzung: [Processing-Anbieter](./processing-anbieter.md)
- Vertiefung: [Girocard](../stufe-2-inland/girocard.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [IFR — Verordnung (EU) 2015/751](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015R0751) | Rechtstext | ⭐⭐⭐⭐⭐ |
| [Rochet/Tirole (2002) — Economics of Payment Card Associations](https://doi.org/10.2307/3132408) | Akademisch | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Berechne den Nettobetrag für einen Händler bei 200 EUR Kreditkartenzahlung: IF 0,30%, Scheme Fee 0,12%, Acquirer-Marge 0,40%.
2. Erkläre das ökonomische Zwei-Seiten-Markt-Argument (Rochet/Tirole): Warum ist Interchange trotz asymmetrischer Preissetzung sozial optimal?
3. Warum sind Commercial Cards von der IFR ausgenommen, und welche Marktverzerrungen entstanden dadurch?
