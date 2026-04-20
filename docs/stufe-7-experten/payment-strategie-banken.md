---
title: "Payment-Strategie von Banken: Make, Buy, Partner"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "McKinsey & Company — Global Payments Report 2023"
  - "BCG — Global Payments Report 2023"
  - "EBA Payment Statistics 2023"
verwandte_themen:
  - "./processing-anbieter.md"
  - "./fintech-geschaeftsmodelle.md"
  - "./cpmi-red-book.md"
---

# Payment-Strategie von Banken: Make, Buy, Partner

## Lernziel

> - Make vs. Buy vs. Partner mit Kosten-, Risiko- und Kontrollprofilen abwägen und für Banktypen empfehlen.
> - Ertragsstruktur (Float, Transaktionsgebühren, Cross-Selling) und Wirkung von Instant Payment auf Float erklären.
> - Konsolidierungstrend im Processing (FIS, Worldline, Nexi) und PSD2-Wirkung strategisch einordnen.

## Einordnung

Zahlungsverkehr war historisch die "Cash Cow" der Retailbanken. Drei gleichzeitige Druckkräfte erodieren diese Stellung: **Regulierung** (PSD2, IFR, DORA), **Technologie** (Instant Payment, API-Banking) und **neue Wettbewerber** (Fintechs, BigTechs). McKinsey: globaler ZV-Revenue-Pool >2,2 Bio. USD (2022), aber Margen unter Druck.

## Inhalt

### Make vs. Buy vs. Partner

| Option | Vorteil | Nachteil | Geeignet für |
|---|---|---|---|
| **Make** (Eigenbetrieb) | Volle Datenkontrolle, Differenzierung | Hohe Fixkosten, Legacy-Risiko | Großbanken (JPMorgan, BNP, DB) |
| **Buy** (Outsourcing) | Variable Kosten, Technologie sofort | Datenverlust, DORA-Risiko, Lock-in | Mittelgroße/Regionalbanken |
| **Partner** (Kooperation) | Shared Investment, Ecosystem-Zugang | Strategische Abhängigkeit | Nischenanbieter, Kooperativen |

**Break-even:** Eigenbetrieb typischerweise ab ~200–300 Mio. Transaktionen/Jahr wirtschaftlich.

### Ertragsquellen und Instant-Payment-Effekt

- **Float-Erträge:** T+1/T+2-Abwicklung → Zinsertrag auf Zwischenbestand. **SCT Inst eliminiert Float bei Überweisungen** (ab Oktober 2025 EU-Standard für alle Banken)
- **Transaktionsgebühren:** Volumenabhängig für Firmenkunden; Privatkunden DE weitgehend kostenfrei
- **Cross-Selling:** Banken mit aktivem ZV-Konto haben 3–5× höhere Produktnutzungsrate (McKinsey)

**Synthese:** ZV-Infrastruktur wird commoditisiert — aber Zahlungsdaten und Kundenerlebnis bleiben differenzierbar. Strategische Frage: Wer kontrolliert die Daten?

### Konsolidierungstrend und Insourcing

**Top-Processing-Anbieter:** FIS (~14 Mrd. USD Umsatz, USA), Worldline (~2,3 Mrd. EUR, Europa), Nexi (~2,5 Mrd. EUR, Südeuropa).

**Treiber der Konsolidierung:** Skalenökonomien, Regulierungskosten (PSD2, PCI-DSS, DORA), Milliardeninvestitionen für ISO 20022 / Real-Time.

**Gegentrend: Re-Insourcing bei Großbanken** — JPMorgan, BNP Paribas, Deutsche Bank holen Processing zurück. Grund: Datenkontrolle für Kreditentscheidungen und KI-Modelle zu kritisch für vollständiges Outsourcing.

### PSD2: Bedrohung oder Chance?

- **Bedrohung:** AISPs lesen Kontodaten → Datenverlust; PISPs initiieren direkt → Banken werden "dumb pipes"; BigTechs (Apple/Google Pay) unsichtbar machen Bankmarke
- **Chance:** Eigene AISP/PISP-Rolle; API-Ökosystem für Cross-Selling; R2P als neue Ertragsquelle
- **Empirisch:** PSD2-Disruption geringer als erwartet — Open-Banking-Penetration <10% in den meisten EU-Ländern; Disruption kommt eher von BigTechs als Fintechs

## Ablauf / Prozess

```mermaid
graph LR
    subgraph Infra["Infrastruktur"]
        T2[TARGET2 / RTGS]
        SEPA[SEPA / EBA Clearing]
    end
    subgraph Processing["Verarbeitung"]
        Eigen[Eigenentwicklung\nJPMorgan / BNP]
        Prozessoren[FIS / Worldline / Nexi\nOutsourcing]
    end
    subgraph Bank["Bank-Layer"]
        Core[Core-Banking + Compliance]
    end
    subgraph Frontend["Frontend"]
        App[Mobile App]
        API[PSD2-API]
    end
    T2 & SEPA --> Eigen & Prozessoren
    Eigen & Prozessoren --> Core --> App & API
    API -->|PSD2| Fintechs[AISPs / PISPs]
    App -->|Wallet| BigTech[Apple/Google Pay]

    style Eigen fill:#32CD32,color:#fff
    style Prozessoren fill:#FF8C00,color:#fff
```

## Häufige Missverständnisse

**„Instant Payment bedeutet das Ende aller Float-Erträge."** SCT Inst eliminiert Float bei Privatkundenüberweisungen, aber Kreditkarten-Float (bis 45 Tage), grenzüberschreitende Non-SEPA-Zahlungen und Firmensalden generieren weiterhin Erträge.

**„PSD2 hat Banken vollständig disrupriert."** PSD2 hat Open Banking ermöglicht, aber Penetrationsraten unter 10%. Verbraucherträgheit und starkes Bankvertrauen bremsen die Disruption — BigTechs (Apple Pay) sind disruptiver als Fintechs.

## Querverweise

- Vertiefung: [Processing-Anbieter](./processing-anbieter.md)
- Verwandte Themen: [Fintech-Geschäftsmodelle](./fintech-geschaeftsmodelle.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [McKinsey Global Payments Report 2023](https://www.mckinsey.com/industries/financial-services/our-insights/the-2023-mckinsey-global-payments-report) | Branchenreport | ⭐⭐⭐⭐⭐ |
| [BCG Global Payments Report 2023](https://www.bcg.com/publications/2023/global-payments-report) | Branchenreport | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Eine Regionalbank mit 80 Mio. Transaktionen/Jahr erwägt Make vs. Buy. Welche Faktoren prüfst du, und bei welcher Volumenschwelle wird Eigenbetrieb typischerweise wirtschaftlich?
2. Erkläre, warum Zahlungsdaten als strategischer Asset gelten — welche Geschäftsentscheidungen verbessern sich durch vollständige Transaktionsdaten?
3. Bewertet die PSD2-Bedrohungsthese für Banken empirisch: Warum blieb die erwartete Disruption bisher aus, und von wem droht die eigentliche Bedrohung?
