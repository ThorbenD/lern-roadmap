---
title: "Kartenorganisationen: Vier-Parteien-Modell, Interchange und Regulierung"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Interchange Fee Regulation (EU) 2015/751 (IFR)"
  - "Europäische Kommission — Interchange Fees for Card Payments: Report (2020)"
  - "BaFin — Merkblatt Kartenzahlungen und Zahlungsinstitute (2022)"
verwandte_themen:
  - "processing-anbieter.md"
  - "payment-strategie-banken.md"
  - "../stufe-2-inland/girocard.md"
---

# Kartenorganisationen: Vier-Parteien-Modell, Interchange und Regulierung

## Lernziel

> - Den Geldfluss im Vier-Parteien-Modell vollständig und korrekt beschreiben: Wer zahlt was an wen, in welcher Reihenfolge und auf welcher Grundlage
> - Die EU-Interchange-Fee-Regulierung (IFR 2015/751) in ihrer Systematik erläutern: geltende Obergrenzen, Ausnahmen, Durchsetzungsmechanismen und Auswirkungen auf die Ertragsstruktur von Issuern
> - Den Unterschied zwischen Interchange Fee, Scheme Fee und Merchant Service Charge (MSC) präzise erklären und an einem numerischen Beispiel die tatsächliche Kostenbelastung eines Händlers berechnen
> - Das Girocard-Modell als alternatives Gebührenmodell dem Vier-Parteien-Modell gegenüberstellen und die strukturellen Unterschiede in der Preisfindung analysieren

## Einordnung

Das Vier-Parteien-Modell von Visa und Mastercard ist eine der elegantesten und gleichzeitig am häufigsten missverstandenen Strukturen im Zahlungsverkehr: Ein scheinbar einfacher Bezahlvorgang an der Kasse involviert vier Parteien mit teils divergierenden Interessen, und die Preisfindung über Interchange-Gebühren führte zu einem jahrzehntelangen regulatorischen Konflikt, der erst durch die EU-Interchange-Fee-Regulation (IFR) von 2015 beendet wurde.
Die IFR ist eine der bedeutendsten Zahlungsverkehrs-Regulierungen der EU: Sie hat die Interchange-Gebühren für Consumer-Karten um 70–80% gesenkt, die Ertragsstrukturen von Issuern fundamental verändert und gleichzeitig neue Gebührenformen (Scheme Fees) stimuliert, die heute wieder im regulatorischen Fokus stehen.
Das Verständnis von Interchange ist nicht nur akademisch relevant: Es ist Grundvoraussetzung für Verhandlungen zwischen Banken, Händlern und Prozessoren sowie für die strategische Positionierung im Kartengeschäft.

## Inhalt

### Das Vier-Parteien-Modell

Das Vier-Parteien-Modell (auch: Open-Loop-Modell) umfasst vier Hauptbeteiligte plus das Netzwerk als neutralen Regelsetzer:

| Partei | Rolle | Beispiele |
|---|---|---|
| Karteninhaber (Payer) | Initiiert Zahlung mit Karte | Endverbraucher |
| Issuer (Issuing Bank) | Gibt Karte aus, autorisiert Transaktion | Deutsche Bank, Sparkasse, ING |
| Acquirer (Acquiring Bank) | Akzeptiert Kartenzahlung für Händler | Worldline, Nexi, Concardis |
| Händler (Payee) | Akzeptiert Kartenzahlung | Rewe, Amazon, lokales Restaurant |
| Netzwerk (Scheme) | Regelwerk, Routing, Clearing | Visa, Mastercard |

**Wichtig:** Das Netzwerk (Scheme) ist **kein direkter Zahlungsfluss-Beteiligter**, sondern setzt die Regeln für alle anderen. Visa und Mastercard haben keine direkte Kundenbeziehung zu Karteninhabern oder Händlern.

### Geldfluss im Vier-Parteien-Modell

**Zahlungsfluss (Transaktion: 100 EUR Einkauf):**

1. **Karteninhaber zahlt 100 EUR** an Händler (Nettopreis der gekauften Ware)
2. **Händler erhält netto** ca. 97,5–98,5 EUR (nach Abzug der Merchant Service Charge)
3. **Acquirer erhält MSC** von ca. 1,5–2,5 EUR (vom Händler)
4. **Acquirer zahlt Interchange** von ca. 0,3 EUR an Issuer
5. **Acquirer zahlt Scheme Fee** von ca. 0,05–0,15 EUR an Visa/Mastercard
6. **Acquirer-Marge** = MSC − Interchange − Scheme Fee (ca. 0,2–0,5 EUR)
7. **Issuer erhält Interchange** = 0,3 EUR (die wichtigste Ertragskomponente für den Issuer neben Zinsen)

**Numerisches Beispiel (Credit Card, EU, nach IFR):**
- Transaktionsbetrag: 100 EUR
- Interchange Fee (IFR-Cap): max. 0,30 EUR (0,30%)
- Scheme Fee (geschätzt): 0,10 EUR
- MSC (Händler zahlt): 0,80 EUR (kompetitiver Acquirer-Markt)
- Acquirer-Marge: 0,80 − 0,30 − 0,10 = 0,40 EUR

### Interchange Fee: Mechanismus und Höhe

**Was ist die Interchange Fee?**
Die Interchange Fee (IF) ist eine Gebühr, die der Acquirer an den Issuer für jede verarbeitete Kartentransaktion zahlt. Sie wird **nicht direkt vom Karteninhaber oder Händler** gezahlt, sondern als Netting-Betrag zwischen den Banken verrechnet.

**Warum gibt es Interchange?**
Die ökonomische Rechtfertigung der Interchange stützt sich auf das "Zwei-Seiten-Markt"-Modell:
- Issuer trägt erhebliche Kosten: Kreditrisiko (bei Credit Cards), Betrugsprävention, Kunden-Incentives, Infrastruktur
- Ohne Interchange würde kein Issuer profitabel Karten ausgeben (insbesondere Credit Cards)
- Interchange balanciert die Kostenverteilung zwischen der Issuer-Seite und der Acquirer-Seite des Marktes

**Interchange-Kategorisierung:**
Interchange ist nicht einheitlich — sie variiert nach:
- **Kartentyp:** Debitkarte < Kreditkarte < Business Card < Premium Card
- **Transaktionskanal:** Präsenz (POS) vs. Fernzahlung (E-Commerce, höheres Betrugsrisiko)
- **Händlerkategorie:** MCC (Merchant Category Code) — Supermarkt hat typischerweise niedrigere IF als Juwelier
- **Regionale Unterschiede:** EU-regulierte IF vs. US-unregulierte IF

### Interchange-Regulierung in der EU (IFR 2015/751)

Die **Interchange Fee Regulation (EU) 2015/751** (IFR), in Kraft seit Juni 2015 (Caps ab Dezember 2015), ist die zentrale EU-Regulierung für Kartengebühren.

**Obergrenzen:**

| Kartentyp | IFR-Obergrenze |
|---|---|
| Consumer Debit Card | 0,20% des Transaktionsbetrags |
| Consumer Credit Card | 0,30% des Transaktionsbetrags |
| Commercial Debit/Credit | Keine gesetzliche Obergrenze (IFR gilt nur für Consumer) |
| Three-Party-Schemes (AmEx, Diners) | Keine direkte Obergrenze (eigene Regeln) |

**Geltungsbereich:**
IFR gilt für:
- Transaktionen innerhalb der EU/EWR (beide Karten und Terminals in EU)
- Consumer Cards (nicht Commercial/Business Cards)
- Vier-Parteien-Modell (Visa, Mastercard, Girocard)

**IFR-Auswirkungen:**
- Issuer-Erträge aus Interchange sanken um ca. 2 Mrd. EUR jährlich in der EU
- Kompensation: Höhere Konto-Grundgebühren, Streichung von Prämien-Programmen, Bearbeitungsgebühren
- Acquirer-Margen wurden komprimiert → Konsolidierungsdruck
- Händler profitierten von niedrigerer MSC, aber weniger als erwartet (Acquirer-Margen stiegen)

### Merchant Service Charge (MSC)

Die **Merchant Service Charge (MSC)** ist die Gesamtgebühr, die der Händler an den Acquirer für die Annahme von Kartenzahlungen zahlt. Sie setzt sich zusammen aus:

**MSC = Interchange Fee + Scheme Fee + Acquirer-Marge**

**Pricing-Modelle:**
- **Blended Rate (IC++):** Einheitliche Prozentsatz-Gebühr unabhängig vom Kartentyp. Händler zahlt z.B. stets 1,5% unabhängig ob Debit oder Credit. Einfach, aber nicht transparent.
- **Interchange++ (IC++):** Händler zahlt tatsächliche Interchange + feste Scheme Fee + feste Acquirer-Marge. Transparenter, aber komplexer.
- **Flatrate:** Fester Betrag pro Transaktion (typisch bei Low-Value-Payments)

### Drei-Parteien-Modell: American Express und Diners

American Express und Diners Club betreiben das **Drei-Parteien-Modell** (Closed-Loop):
- AmEx ist gleichzeitig Issuer, Acquirer und Netzwerk
- Kein Interchange zwischen verschiedenen Banken (alles intern)
- AmEx-eigene Berechnung des Händlerrabatts (Discount Rate)

**Konsequenzen:**
- Typischerweise höhere Händler-Discount-Rate (2–3%) als Visa/Mastercard nach IFR
- Höhere Karteninhaber-Prämien (Punkte, Miles) aus höherer Händlermarge finanziert
- Höheres Akzeptanzproblem (nicht überall akzeptiert)

**IFR-Ausnahme:**
AmEx und Diners fallen grundsätzlich nicht unter die IFR-Obergrenzen, sofern sie als echte Drei-Parteien-Schemes agieren. Die Europäische Kommission überwacht jedoch, ob AmEx Banken als "co-Issuer" einsetzt, was die IFR-Pflicht auslösen könnte.

### Scheme Fees: Was verlangt Visa/Mastercard?

Neben der Interchange erheben Visa und Mastercard eigene **Scheme Fees**:

| Fee-Kategorie | Beschreibung |
|---|---|
| Switching Fee | Pro Autorisierungs-Transaktion |
| Clearing Fee | Pro Clearing-Datensatz |
| Service Assessment Fee | Prozentualer Anteil des Volumens |
| Cross-Border Fee | Bei grenzüberschreitenden Transaktionen |
| Brand Volume Fee | Volumenabhängige Jahresgebühr |

**Regulatorisches Problem:**
Seit der IFR die Interchange gedeckelt hat, steigen Scheme Fees deutlich an. Händlerverbände und die EU-Kommission haben kritisiert, dass Scheme Fees die Interchange-Reduktion teilweise zunichte machen. Die EU-Kommission hat 2019/2020 Kartelluntersuchungen eingeleitet.

### Girocard-Modell: Deutschland

Die **Girocard** (ehemals EC-Karte) ist das deutsche Debitkartensystem unter Trägerschaft der deutschen Kreditwirtschaft (Die Deutsche Kreditwirtschaft / DK).

**Besonderheiten:**
- **Kein klassisches Interchange-Modell:** Girocard-Gebühren werden bilateral zwischen Issuer-Bank und Acquirer-Bank ausgehandelt (keine zentral festgelegte IF)
- **Autorisierungsverfahren:** PIN-basiert (Offline-PIN oder Online-PIN), kein Signature
- **Co-Badging:** Deutsche Karten tragen häufig sowohl Girocard- als auch Debit-Mastercard- oder Visa-Debit-Chip (Co-Badging nach IFR-Anforderung)
- **Kosten für Händler:** Typischerweise 0,2–0,3% bei großen Händlern, deutlich günstiger als internationale Karten

**Herausforderung:**
Mit der IFR-Pflicht zum Routing an günstigste Karte (Händler kann zwischen Girocard und internationalem Scheme wählen) gerät Girocard unter Druck. Das Modell ist kosteneffizienter, aber die Karteninhaber haben weniger Incentives (keine Prämienprogramme wie bei Visa/MC-Kreditkarten).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant KI as Karteninhaber
    participant Haendler as Händler
    participant Acquirer as Acquirer-Bank
    participant Scheme as Visa/Mastercard Scheme
    participant Issuer as Issuer-Bank

    Note over KI, Issuer: Phase 1: Autorisierung (Millisekunden)
    KI->>Haendler: Karte präsentieren (100 EUR)
    Haendler->>Acquirer: Autorisierungsanfrage
    Acquirer->>Scheme: Routing Autorisierungsanfrage
    Scheme->>Issuer: Autorisierungsanfrage weiterleiten
    Issuer->>Issuer: Deckungsprüfung + Betrugsprüfung
    Issuer->>Scheme: Autorisierung (Approve/Decline)
    Scheme->>Acquirer: Autorisierungsantwort
    Acquirer->>Haendler: Genehmigung → Beleg drucken
    Haendler->>KI: Quittung

    Note over KI, Issuer: Phase 2: Clearing (T+0/T+1)
    Haendler->>Acquirer: Batch-Clearing aller Tages-Trans.
    Acquirer->>Scheme: Clearing-Datensätze
    Scheme->>Issuer: Clearing-Datensätze + IF-Berechnung

    Note over KI, Issuer: Phase 3: Settlement (T+1/T+2)
    Issuer->>Scheme: Netto-Settlement-Betrag
    Note over Scheme: Netting aller Transaktionen
    Scheme->>Acquirer: Netto-Auszahlung
    Acquirer->>Haendler: MSC-Abzug, Netto-Gutschrift

    Note over Issuer, KI: Separate Abrechnung
    Issuer->>KI: Kontoabbuchung (Debit) oder Monatsrechnung (Credit)

    Note right of Issuer: Issuer erhält IF = 0,30 EUR<br/>von Acquirer via Scheme-Netting
```

## Häufige Missverständnisse

**Missverständnis 1: "Der Karteninhaber zahlt die Interchange"**
Falsch. Die Interchange ist eine Interbank-Gebühr zwischen Acquirer und Issuer. Der Karteninhaber zahlt in der Regel keine direkte Interchange; die Kosten sind indirekt in der MSC des Händlers enthalten, die dieser in seinen Produktpreisen weiterwälzen kann. In der EU verbietet die IFR Händlern sogar, Zusatzgebühren für Kartenzahlungen zu erheben (Surcharging-Verbot für geregelte Karten).

**Missverständnis 2: "Die IFR hat Kartenzahlungen für Händler kostenlos gemacht"**
Falsch. Die IFR hat die Interchange auf 0,20%/0,30% gedeckelt, aber die MSC setzt sich auch aus Scheme Fees und Acquirer-Margen zusammen. Diese sind nicht gedeckelt und sind seit der IFR teilweise gestiegen. Händler zahlen heute typischerweise 0,5–1,5% MSC, nicht 0%. Zudem sind Commercial Cards von der IFR ausgenommen und können höhere IF tragen.

**Missverständnis 3: "American Express und Girocard funktionieren nach denselben Prinzipien wie Visa"**
Falsch. AmEx betreibt ein Drei-Parteien-Modell (Closed Loop): keine Trennung zwischen Issuer und Acquirer, kein Interchange zwischen Banken. Girocard hingegen ist ein Vier-Parteien-System, aber mit bilateral verhandelten (statt zentral gesetzten) Gebühren und einem anderen Autorisierungsverfahren (PIN-basiert). Beide unterscheiden sich fundamental vom Visa/Mastercard-Modell.

## Querverweise

- Voraussetzung: [Processing-Anbieter im Zahlungsverkehr](processing-anbieter.md)
- Vertiefung: [Girocard — deutsches Debitkartensystem](../stufe-2-inland/girocard.md)
- Verwandte Themen: [Payment-Strategie von Banken](payment-strategie-banken.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [IFR — Verordnung (EU) 2015/751](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32015R0751) | Rechtstext | ⭐⭐⭐⭐⭐ |
| [Europäische Kommission — Interchange Report 2020](https://ec.europa.eu/competition/sectors/financial_services/payments/interchange_fees_en.html) | Offizieller Bericht | ⭐⭐⭐⭐⭐ |
| [BaFin — Merkblatt Kartenzahlungen (2022)](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Merkblatt/mb_kartenzahlungen.html) | Regulatorisch | ⭐⭐⭐⭐ |
| [ECB — Card Payments in Europe (2022)](https://www.ecb.europa.eu/press/pub/annual-payments-report/html/index.en.html) | Statistik | ⭐⭐⭐⭐⭐ |
| [Rochet/Tirole (2002) — Cooperation Among Competitors: Some Economics of Payment Card Associations](https://doi.org/10.2307/3132408) | Akademisch (Zwei-Seiten-Märkte) | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein mittelgroßer Bekleidungshändler fragt Sie, was er netto für eine Kreditkartenzahlung über 200 EUR erhält. Berechnen Sie den Nettobetrag unter Annahme: IFR-maximale Credit Card Interchange (0,30%), Scheme Fee 0,12%, Acquirer-Marge 0,40%.

2. Erläutern Sie das ökonomische Argument für die Interchange aus der "Zwei-Seiten-Markt"-Theorie (Rochet/Tirole 2002). Warum kann ein Markt mit unterschiedlicher Preissetzung auf Issuer-Seite (subventioniert) und Acquirer-Seite (belastet) sozial optimal sein?

3. Warum hat die IFR die Interchange für Consumer Cards auf 0,20%/0,30% gedeckelt, aber Commercial Cards explizit ausgenommen? Welche ökonomischen Argumente lagen dieser Unterscheidung zugrunde, und welche Marktverzerrungen entstanden dadurch?

4. Beschreiben Sie das Co-Badging-Prinzip nach IFR (Art. 8): Welche Wahlrechte hat der Händler, welche der Karteninhaber, und welche Pflichten entstehen für Issuer und Acquirer?

5. Scheme Fees von Visa und Mastercard stehen seit 2019 im regulatorischen Fokus. Erläutern Sie, warum Scheme Fees aus wettbewerbsrechtlicher Sicht problematisch sein könnten, und welche Regulierungsoptionen der EU-Gesetzgeber hat.
