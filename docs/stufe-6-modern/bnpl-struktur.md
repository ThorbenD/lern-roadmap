---
title: "Buy Now Pay Later (BNPL)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EBA Report on Buy Now Pay Later (EBA/REP/2022/01)"
  - "EU Consumer Credit Directive 2 (CCD2, EU 2023/2225)"
  - "BaFin – Verbraucherschutz: Buy Now Pay Later – Risiken und Regulierung"
verwandte_themen:
  - "./open-banking-apis.md"
  - "./wallet-systeme.md"
  - "./ai-fraud-detection.md"
---

# Buy Now Pay Later (BNPL)

## Lernziel

> - Das BNPL-Geschäftsmodell im Dreiparteimodell beschreiben und erklären, warum Händlergebühren das
>   Kernumsatzmodell darstellen.
> - Die regulatorische Lücke von BNPL vor CCD2 und die wesentlichen Neuregelungen der EU Consumer
>   Credit Directive 2 (CCD2) erläutern.
> - Die verschiedenen BNPL-Varianten (Pay in 4, Ratenkauf, Rechnungskauf) voneinander abgrenzen und
>   marktspezifische Unterschiede beschreiben.
> - Risiken für Konsumenten (Überschuldung, fehlendes Scoring) und regulatorische Reaktionen benennen.

## Einordnung

Buy Now Pay Later ist ein Zahlungs- und Kreditmodell, das Konsumenten ermöglicht, Käufe sofort zu
tätigen und den Betrag in Raten – häufig zinsfrei – zurückzuzahlen. BNPL-Anbieter treten als
Zwischenhändler auf: Sie bezahlen den Händler sofort und tragen das Kreditrisiko gegenüber dem
Konsumenten. Das rasante Wachstum von BNPL (insbesondere durch Klarna, Afterpay/Block, Affirm)
hat Regulierungsbehörden weltweit auf den Plan gerufen, da klassische Verbraucherkreditschutz-
vorschriften lange Zeit nicht anwendbar waren. Die EU-Richtlinie CCD2 (2023) schließt diese Lücke.

## Inhalt

### Das BNPL-Dreiparteimodell und Geschäftsmodell

**Die drei Parteien:**

1. **Händler:** Bietet BNPL als Zahlungsoption an. Erhält sofortige Zahlung vom BNPL-Anbieter
   abzüglich der Händlergebühr (Merchant Discount Rate, typisch 2–8 %). Profitiert von höheren
   Conversion Rates und durchschnittlich größeren Warenkörben.

2. **Konsument:** Erhält die Ware sofort, zahlt in Raten (zinsfrei oder zinsgünstig). Minimale
   bis keine Bonitätsprüfung bei kleinen Beträgen. Risiko: Verlust des Überblicks über
   ausstehende BNPL-Verbindlichkeiten (mehrere parallele BNPL-Konten möglich).

3. **BNPL-Anbieter (z. B. Klarna, Afterpay):** Bezahlt den Händler sofort, finanziert den
   Konsumenten. Umsatz aus Händlergebühren; bei verspäteter Zahlung des Konsumenten: Mahngebühren
   oder Verkauf der Forderung an Inkasso-Dienstleister.

**Wirtschaftliche Logik:**
Händler subventionieren faktisch die zinsfreie Rate – durch die Händlergebühr. Der Konsument zahlt
keine expliziten Zinsen, der Händler trägt die Finanzierungskosten als Marketingaufwand.

### BNPL-Varianten im Vergleich

**Pay in 4 (USA-dominant, Afterpay-Modell):**
4 gleiche Raten im 2-Wochen-Rhythmus, erste Rate sofort fällig. Zinsfrei, aber Strafgebühren bei
verspäteter Zahlung. Kurzfristige Finanzierung für kleine Beträge (typisch < 500 USD).

**Rechnungskauf (Deutschland-dominant, Klarna "Pay in 30"):**
Zahlung innerhalb von 14–30 Tagen nach Erhalt der Ware. Klassisches deutsches Versandhandelsmodell,
digital optimiert. Klarna bietet Rechnungskauf als "Pay in 30" oder "Sofort" an.

**Ratenkauf / Flexible Teilzahlung:**
Laufzeit 3–36 Monate, teilweise mit Zinsen (bei längeren Laufzeiten). Faktisch ein klassischer
Konsumentenkredit, der durch das BNPL-Interface zugänglich gemacht wird.

| Variante | Zinsen | Laufzeit | Hauptmarkt | Regulierung vor CCD2 |
|---|---|---|---|---|
| Pay in 4 | Nein (Strafgebühren) | 6–8 Wochen | USA, AU, UK | Regulierungslücke |
| Rechnungskauf | Nein | 14–30 Tage | DE, AT, NL | Regulierungslücke |
| Ratenkauf | Teilweise | 3–36 Monate | Global | Kreditrecht anwendbar |

### Marktführer und Marktstruktur

| Anbieter | Heimatmarkt | Besonderheit |
|---|---|---|
| Klarna | Schweden | Größter BNPL-Anbieter Europas, eigene Bank-Lizenz (Klarna Bank AB) |
| Afterpay / Block | Australien / USA | Übernommen von Square/Block, "Pay in 4"-Pionier |
| Affirm | USA | Börsennotiert, fokus auf Ratenkredite mit variablen Zinsen |
| Paidy | Japan | Übernommen von PayPal für 2,7 Mrd. USD (2021) |
| Ratepay | Deutschland | B2B-Fokus, Teil von Mastercard |

### Regulatorische Lücke und CCD2

**Vor CCD2:**
Die EU-Verbraucherkreditrichtlinie (CCD1, 2008/48/EG) sah Ausnahmen vor für Kredite unter 200 EUR
und für Kredite mit Laufzeit unter 3 Monaten ohne oder mit geringen Kosten. BNPL-Anbieter
strukturierten ihre Produkte gezielt so, um diese Ausnahmen zu nutzen: keine Bonitätsprüfung,
kein standardisiertes Informationsblatt (SECCI), keine Überschuldungswarnung.

**EU Consumer Credit Directive 2 (CCD2, EU 2023/2225):**
In Kraft getreten November 2023, Umsetzungsfrist für Mitgliedstaaten bis November 2025.
Kernpunkte:
- BNPL-Produkte (auch zinsfrei, auch kurz laufend) fallen grundsätzlich unter das Kreditrecht
- Pflicht zur Kreditwürdigkeitsprüfung (Affordability Assessment)
- Standardisiertes europäisches Verbraucherinformationsblatt (SECCI) verpflichtend
- Widerrufsrecht (14 Tage) auch für BNPL
- Verbot aggressiver Cross-Selling-Praktiken

### Risiken und Kritikpunkte

**Überschuldungsrisiko:**
Konsumenten können simultan mehrere BNPL-Konten bei verschiedenen Anbietern haben. Da BNPL-Schulden
bisher nicht in Kreditbüros (SCHUFA, Creditreform) gemeldet wurden, ist das Gesamtengagement für
andere Kreditgeber unsichtbar. CCD2 verpflichtet zur Meldung an Kreditbüros.

**Fehlende KYC und Scoring:**
Minimales Onboarding ermöglicht schnelles Wachstum, aber auch Betrug und Identity Theft.
Junge Konsumenten ohne Kredithistorie nehmen überproportional BNPL in Anspruch.

**Regulierungsarbitrage:**
BNPL-Anbieter ohne Kreditlizenz operierten in einem Graubereich zwischen Zahlung und Kredit.
CCD2 beendet diese Arbitrage für EU-Mitgliedstaaten.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Consumer as Konsument
    participant Merchant as Online-Händler
    participant BNPL as BNPL-Anbieter (z.B. Klarna)
    participant Bureau as Kreditbüro (SCHUFA)

    Consumer->>Merchant: Artikel in Warenkorb, Checkout
    Merchant->>BNPL: Zahlungsanfrage (Betrag, Käuferdaten)
    BNPL->>Bureau: Soft-Credit-Check (Scoring-Anfrage)
    Bureau-->>BNPL: Scoring-Ergebnis
    BNPL->>BNPL: Kreditentscheidung (< 1 Sekunde)
    BNPL-->>Merchant: Genehmigung + Zahlungsgarantie
    BNPL-->>Consumer: BNPL-Vertrag angezeigt (Ratenplan)
    Consumer->>BNPL: Bestätigung / Akzeptanz
    BNPL->>Merchant: Auszahlung (Kaufpreis minus Händlergebühr)
    Merchant->>Consumer: Warenlieferung
    Consumer->>BNPL: Ratenzahlungen (Rate 1/2/3/4)
```

## Häufige Missverständnisse

**Missverständnis 1: „BNPL ist für den Konsumenten immer kostenlos."**
Richtigstellung: BNPL ist oft zinsfrei, aber nicht kostenlos bei Zahlungsverzug. Mahngebühren,
Inkassokosten und in einigen Märkten auch Strafzinsen können anfallen. Zudem zahlen Konsumenten
indirekt – Händler überwälzen die Händlergebühr in Form leicht höherer Preise auf alle Käufer.

**Missverständnis 2: „BNPL wird durch die CCD2 komplett verboten."**
Richtigstellung: CCD2 verbietet BNPL nicht, sondern unterwirft es denselben Verbraucherschutz-
anforderungen wie klassische Konsumentenkredite. BNPL-Anbieter müssen Kreditwürdigkeitsprüfungen
durchführen, standardisierte Informationsblätter bereitstellen und das Widerrufsrecht gewähren.
Zinsfreie Produkte können weiterhin angeboten werden.

**Missverständnis 3: „BNPL ist dasselbe wie ein klassischer Ratenkredit der Bank."**
Richtigstellung: Klassische Ratenkredite werden von Banken aus eigener Bilanz vergeben, sind
zinspflichtig und erfordern umfangreiche Bonitätsprüfungen. BNPL basiert auf einem
Dreiparteimodell, bei dem Händlergebühren das primäre Umsatzmodell sind. Der strukturelle
Unterschied liegt im Anreizgefüge: Der BNPL-Anbieter ist gleichzeitig Zahlungsabwickler und
Kreditgeber.

## Querverweise

- Voraussetzung: [Konsumentenkreditrecht Grundlagen](../stufe-3-regulierung/verbraucherkreditrecht.md)
- Vertiefung: [KI in Fraud Detection](./ai-fraud-detection.md)
- Verwandte Themen: [Wallet-Systeme](./wallet-systeme.md), [Open Banking APIs](./open-banking-apis.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EBA Report on Buy Now Pay Later (2022)](https://www.eba.europa.eu/eba-report-buy-now-pay-later) | EBA-Bericht | ⭐⭐⭐⭐⭐ |
| [CCD2 – EU 2023/2225](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023L2225) | EU-Richtlinie | ⭐⭐⭐⭐⭐ |
| [BaFin – Verbraucherschutz BNPL](https://www.bafin.de/DE/Verbraucher/Kredit/Besondere_Kreditformen/BNPL/bnpl_node.html) | BaFin-Verbraucherschutz | ⭐⭐⭐⭐⭐ |
| [CFPB – Buy Now, Pay Later Report (2022)](https://www.consumerfinance.gov/data-research/research-reports/buy-now-pay-later-market-trends-and-consumer-impacts/) | US-Regulierungsbericht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das BNPL-Dreiparteimodell: Wer sind die Parteien, und warum ist die Händlergebühr das
   zentrale Erlösmodell des BNPL-Anbieters?
2. Warum konnte BNPL vor CCD2 in der EU ohne Bonitätsprüfung und ohne Verbraucherinformationspflicht
   angeboten werden – welche gesetzlichen Ausnahmetatbestände wurden genutzt?
3. Welche fünf konkreten Pflichten führt CCD2 für BNPL-Anbieter ein, und ab wann müssen diese
   in Deutschland umgesetzt sein?
4. Unterscheide "Pay in 4" (amerikanisches Modell) vom deutschen Rechnungskauf hinsichtlich
   Laufzeit, Zinsen und typischem Transaktionswert.
5. Warum ist paralleles Nutzen mehrerer BNPL-Konten aus Überschuldungsperspektive problematisch,
   und wie adressiert CCD2 dieses Problem?
