---
title: "Wechselkurse und Devisenhandel"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "BIS Triennial Central Bank Survey on FX (2022)"
  - "Deutsche Bundesbank: Glossar Devisenkurs"
  - "BIS: Herstatt Risk and Payment versus Payment (2008)"
verwandte_themen:
  - "korrespondenzbanken-nostro-vostro.md"
  - "herstatt-risiko.md"
  - "internationale-zahlungssysteme-ueberblick.md"
---

# Wechselkurse und Devisenhandel

## Lernziel

> - Geldkurs (Bid) und Briefkurs (Ask) sowie den Spread präzise erklären können.
> - Spot-Kurs und Forward-Kurs unterscheiden und die Zinsparitätsbedingung einordnen.
> - Verstehen, wie Devisenkurse am Interbankenmarkt entstehen (Market Maker, ECN).
> - Wechselkursrisiken und das FX-Settlement-Risiko (Herstatt-Risiko) im Zahlungsverkehrskontext identifizieren.

## Einordnung

Devisenhandel und Wechselkurse sind das Fundament internationaler Zahlungen. Jede grenzüberschreitende Zahlung in eine andere Währung erfordert eine FX-Konversion. Mit einem täglichen Handelsvolumen von über 7,5 Billionen USD (BIS Triennial Survey 2022) ist der Devisenmarkt der größte Finanzmarkt der Welt. Für Zahlungsverkehrsexperten ist besonders das Settlement-Risiko bei FX-Transaktionen relevant.

## Inhalt

### Grundbegriffe des Devisenkurses

**Devisenkurs** ist der Preis einer Währung ausgedrückt in einer anderen Währung.

**Notation:**
- EUR/USD = 1,0850 bedeutet: 1 EUR kostet 1,0850 USD
- Die erste Währung (EUR) ist die Basiswährung, die zweite (USD) ist die Kurswährung/Quotierungswährung.

**Geldkurs (Bid-Kurs):**
Der Preis, zu dem ein Market Maker (Bank, Broker) die Basiswährung **kauft**. Der Kunde verkauft die Basiswährung zu diesem Kurs. Der Geldkurs ist immer der **niedrigere** der beiden angezeigten Kurse.

**Briefkurs (Ask-Kurs/Offer-Kurs):**
Der Preis, zu dem ein Market Maker die Basiswährung **verkauft**. Der Kunde kauft die Basiswährung zu diesem Kurs. Der Briefkurs ist immer der **höhere** der beiden angezeigten Kurse.

**Beispiel:**
```
EUR/USD: Bid = 1,0845 | Ask = 1,0855
```
- Kunde kauft EUR (verkauft USD): zahlt 1,0855 USD pro EUR
- Kunde verkauft EUR (kauft USD): erhält 1,0845 USD pro EUR
- Spread: 1,0855 - 1,0845 = 0,0010 (10 Pips)

**Spread** ist die Vergütung des Market Makers für das Bereitstellen von Liquidität. Enge Spreads bei liquiden Währungspaaren (EUR/USD: 0,5–2 Pips); weite Spreads bei illiquiden Paaren (exotische Emerging-Market-Währungen: 50–200+ Pips).

### Spot-Kurs vs. Forward-Kurs

**Spot-Kurs:**
Aktueller Marktpreis einer Währung für sofortige Lieferung. Im FX-Handel bedeutet "sofortig" standardmäßig T+2 (Handelstag + 2 Bankarbeitstage). Für USD/CAD gilt T+1.

**Forward-Kurs (Terminkurs):**
Vereinbarter Kurs für eine FX-Transaktion, die zu einem zukünftigen Datum abgewickelt wird. Forward-Kontrakte laufen typischerweise 1 Woche bis 12 Monate.

**Zinsparität (Interest Rate Parity):**
Forward-Kurse sind nicht spekulativ — sie ergeben sich rechnerisch aus dem Zinsdifferential zwischen zwei Währungen:

```
Forward-Kurs = Spot-Kurs × (1 + Zinssatz Inlandswährung) / (1 + Zinssatz Auslandswährung)
```

Wenn EUR-Zinsen höher sind als USD-Zinsen, notiert EUR/USD im Forward günstiger als im Spot (EUR ist im Forward schwächer). Dies verhindert risikofreie Arbitrage (Covered Interest Rate Parity).

**Wirtschaftliche Bedeutung für Zahlungsverkehr:**
Importeure und Exporteure sichern sich mit Forwards gegen Wechselkursrisiken ab. Eine deutsche Firma, die in 6 Monaten USD benötigt, kann heute den Forward-Kurs fixieren.

### Der Interbankenmarkt

**Struktur:**
Der Devisenmarkt ist ein dezentraler OTC-Markt (Over The Counter) ohne zentrale Börse. Er besteht aus:

1. **Interbankenmarkt (Tier 1):** Große Banken handeln direkt miteinander oder über Broker. Typische Transaktionsgrößen: Millionen bis Milliarden USD. Engste Spreads.

2. **Kundenmarkt (Tier 2):** Banken handeln mit institutionellen Kunden (Unternehmen, Fonds). Größere Spreads als Tier 1.

3. **Retail FX:** Privatpersonen, Reisewährungsumtausch. Weiteste Spreads.

**Market Maker:**
Große Banken (Citi, Deutsche Bank, JPMorgan, Barclays, HSBC) fungieren als Market Maker — sie stellen kontinuierlich Kauf- und Verkaufspreise und profitieren vom Spread.

**Electronic Communication Networks (ECN):**
Plattformen wie EBS (Electronic Broking Services) und Reuters Matching, auf denen Banken anonym Devisen handeln. ECNs haben den Interbankenhandel weitgehend automatisiert und Spreads komprimiert.

**Tägliches Handelsvolumen (BIS Triennial Survey 2022):**
- Gesamt: USD 7,5 Billionen/Tag
- Spot: USD 2,1 Billionen/Tag
- FX Swaps: USD 3,8 Billionen/Tag (größter Anteil!)
- Outright Forwards: USD 1,1 Billionen/Tag

**Handelszentren:** London (38%), New York (19%), Singapur (9%), Hongkong (7%), Tokio (5%).

### FX-Konversion bei internationalen Zahlungen

Wenn eine deutsche Firma 100.000 USD an einen US-Lieferanten zahlen will:
1. Die Hausbank konvertiert EUR → USD zum vereinbarten (oder Tages-)Kurs.
2. Die Bank debitiert das EUR-Konto des Unternehmens.
3. USD-Betrag wird über CHIPS/Fedwire zum US-Empfänger weitergeleitet.
4. Die Bank hält USD auf ihrem Nostro-Konto bei ihrer US-Korrespondenzbank.

**FX-Spread als Kostenkomponente:** Bei Auslandsüberweisungen verdienen Banken an:
- Expliziter Transaktionsgebühr
- FX-Spread (häufig nicht transparent für Kunden)
- Correspondent Banking Fees

Transparenzanforderungen durch PSD2 und SWIFT gpi haben die Sichtbarkeit dieser Kosten erhöht.

### Cross-Rates und Triangular Arbitrage

**Cross-Rate:**
Wechselkurs zwischen zwei Währungen, der über eine dritte Währung (meist USD) berechnet wird.

Beispiel: EUR/JPY aus EUR/USD und USD/JPY:
```
EUR/JPY = EUR/USD × USD/JPY = 1,0850 × 148,50 = 161,12
```

**Triangular Arbitrage:**
Wenn die quotierten Cross-Rates vom berechneten Kurs abweichen, entsteht risikofreie Gewinnmöglichkeit durch gleichzeitigen Kauf/Verkauf der beteiligten Währungspaare. In modernen ECN-Märkten eliminiert automatisierter Hochfrequenzhandel solche Arbitrage-Möglichkeiten in Millisekunden.

### FX-Risiken im Zahlungsverkehr

**Wechselkursrisiko (Translation Risk):**
Der Wert einer Fremdwährungsposition ändert sich durch Kursbewegungen. Relevant für Unternehmen mit Fremdwährungsforderungen oder -verbindlichkeiten.

**Herstatt-Risiko (FX Settlement Risk / Principal Risk):**
Das Risiko, dass bei einer FX-Transaktion eine Seite zahlt, die andere aber aufgrund von Insolvenz oder operativen Problemen nicht mehr liefert. Benannt nach dem Herstatt-Bank-Kollaps 1974.

Der zeitliche Versatz zwischen der Zahlung in einer Währung und dem Empfang der anderen Währung (in verschiedenen Zeitzonen) erzeugt ein unbesichertes Risiko in Höhe des vollen Transaktionsbetrags. Die CLS Bank (Continuous Linked Settlement) löst dieses Problem für die 18 CLS-Währungen durch simultanes PvP-Settlement.

## Ablauf / Prozess

```mermaid
flowchart LR
    A[Unternehmen benötigt<br/>100.000 USD] --> B[Hausbank quotiert<br/>EUR/USD: 1,0845/1,0855]
    B --> C{Kurs akzeptiert?}
    C -->|Ja| D[Konversion:<br/>100.000 / 1,0855 = 92.120 EUR<br/>Belastung EUR-Konto]
    D --> E[Bank sendet USD via<br/>Nostro-Konto bei US-Bank]
    E --> F{USD-Settlement}
    F --> G[CHIPS/Fedwire:<br/>USD-Zahlung zum<br/>US-Empfänger]
    G --> H[Empfänger erhält 100.000 USD]

    style D fill:#FFE5B4
    style H fill:#90EE90
```

## Häufige Missverständnisse

**1. "Spot bedeutet sofortige Lieferung am gleichen Tag"**
Im professionellen FX-Markt bedeutet Spot standardmäßig T+2 (zwei Bankarbeitstage nach Handelsabschluss). Für USD/CAD gilt T+1. Nur "Today" oder "Tom" (tomorrow) Transaktionen liefern früher.

**2. "Forward-Kurse spiegeln Markterwartungen für zukünftige Kurse wider"**
Forward-Kurse werden durch Zinsdifferentiale bestimmt (Covered Interest Rate Parity), nicht durch Markterwartungen. Der Markt erwartet nicht, dass EUR/USD in 6 Monaten beim Forward-Kurs steht.

**3. "Bei internationalen Überweisungen zahlt man nur die angegebene Überweisungsgebühr"**
Der FX-Spread ist oft die größere Kostenkomponente und nicht explizit ausgewiesen. PSD2 Art. 45 verlangt Transparenz der Gesamtkosten inklusive FX-Aufschläge für Verbraucher.

**4. "Das Herstatt-Risiko existiert heute nicht mehr"**
CLS eliminiert das Herstatt-Risiko nur für CLS-Währungen und CLS-Mitglieder. Zahlreiche Emerging-Market-Währungen und Nicht-CLS-Transaktionen haben weiterhin unbesichertes FX-Settlement-Risiko — täglich im Billionen-Dollar-Bereich (BIS-Schätzung).

## Querverweise

- Voraussetzung: [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md), [Konten und Buchungslogik](konten-buchungslogik.md)
- Vertiefung: [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md), [Korrespondenzbanken (vertieft)](../stufe-4-international/korrespondenzbanken-vertieft.md)
- Verwandte Themen: [Internationale Zahlungssysteme](../stufe-4-international/internationale-zahlungssysteme-ueberblick.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS Triennial Central Bank Survey 2022](https://www.bis.org/statistics/rpfx22.htm) | Statistik | ⭐⭐⭐⭐⭐ |
| [BIS: FX settlement risk remains a key issue (2022)](https://www.bis.org/publ/qtrpdf/r_qt2212f.htm) | BIS Quarterly Review | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Glossar Devisenkurs](https://www.bundesbank.de/de/service/glossar) | Offizielle Definitionen | ⭐⭐⭐⭐⭐ |
| [CLS: FX Settlement Risk](https://www.cls-group.com/products/settlement/) | Branchendokument | ⭐⭐⭐⭐ |

## Verständnisfragen

1. EUR/USD wird mit Bid=1,0800 und Ask=1,0820 quotiert. Welchen Kurs zahlt ein Unternehmen, das EUR kaufen und USD verkaufen möchte?
2. Warum sind Forward-Kurse keine Markterwartungen für zukünftige Kassapreise?
3. Erklären Sie das Herstatt-Risiko anhand eines konkreten Beispiels mit einer EUR/USD-Transaktion.
4. Was ist der Unterschied zwischen einem Spot-Kurs und einem Forward-Kurs, und wann würde ein Exporteur welchen nutzen?
5. Warum ist der FX-Swap-Markt (USD 3,8 Billionen/Tag) noch größer als der Spot-Markt?
