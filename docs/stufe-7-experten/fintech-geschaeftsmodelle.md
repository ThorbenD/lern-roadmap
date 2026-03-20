---
title: "Fintech-Geschäftsmodelle im Zahlungsverkehr: Wise, Revolut, Stripe"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Wise plc — Annual Report 2023/2024"
  - "McKinsey & Company — Fintech Report 2023: The Future of Digital Finance"
  - "BIS Working Paper Nr. 1100 — BigTech and FinTech in Financial Services (2023)"
verwandte_themen:
  - "payment-strategie-banken.md"
  - "kartenorganisationen-interchange.md"
  - "../stufe-6-modern/instant-payments.md"
---

# Fintech-Geschäftsmodelle im Zahlungsverkehr: Wise, Revolut, Stripe

## Lernziel

> - Die Geschäftsmodelle von Wise, Revolut und Stripe in ihrer jeweiligen Wertschöpfungslogik, Lizenzstruktur und Unit-Economics präzise beschreiben und gegeneinander abgrenzen
> - Das Konzept der "regulatorischen Arbitrage" im Fintech-Kontext erläutern: Welche Lizenzen nutzen Fintechs, warum sind diese günstiger als Banklizenzen, und welche Grenzen bestehen
> - Die Unbundling-These für Bankleistungen auf das konkrete Beispiel des Zahlungsverkehrs anwenden: Welche Teile der Wertschöpfungskette haben Fintechs erfolgreich übernommen, welche nicht
> - Den regulatorischen Druck auf Fintechs (PSD2, MiCA, DORA, Bankaufsicht) analysieren und die Frage beurteilen, ob Skalierung zwingend zur Konvergenz mit dem Bankenmodell führt

## Einordnung

Fintechs haben in den 2010er Jahren einen Riss in das integrierte Bankenmodell des Zahlungsverkehrs geschlagen: Wo traditionelle Banken Überweisungen, FX-Umtausch, Kreditkarten und Tagesgeld als Bündel angeboten haben (mit entsprechenden Gebühren), haben Fintechs einzelne Leistungen herausgegriffen, digital vereinfacht und zu einem Bruchteil des Preises angeboten.
Wise revolutionierte internationale Überweisungen durch Peer-to-Peer-FX-Matching, Revolut baute ein Multi-Produkt-Fintech auf dem Fundament von günstigen FX-Konversionen, und Stripe machte Zahlungsabwicklung für Entwickler einfach zugänglich und skalierbar — drei fundamental verschiedene Ansätze, die aber alle die Schwäche traditioneller Banken im Kundenerlebnis und in der Preistransparenz ausnutzten.
Heute nähern sich Fintechs und Banken wieder an: Fintechs werden größer, regulierter und komplexer, während Banken in digitale Transformation investieren. Die Frage ist nicht mehr "Fintechs vs. Banken", sondern welche Rollen in der Zahlungsverkehrs-Wertschöpfungskette langfristig von welchen Akteurstypen dominiert werden.

## Inhalt

### Fintech vs. Bank: Regulierung und Geschäftsmodell

**Klassische Bank:**
- Vollbanklizenz (§ 1 KWG in Deutschland, analog in anderen EU-Ländern)
- Einlagengeschäft, Kreditgeschäft, Zahlungsverkehr als Bündel
- Eigenkapitalanforderungen nach Basel III (CET1-Quote, SREP)
- Einlagensicherung (100.000 EUR pro Kunde und Bank)
- Volle BaFin/EZB-Aufsicht

**E-Geld-Institut (EMI):**
- Lizenz nach E-Geld-Richtlinie (2EMD) und ZAG (Zahlungsdiensteaufsichtsgesetz)
- Darf E-Geld ausgeben und Zahlungsdienste erbringen
- Kein Kreditgeschäft, keine Einlagenannahme im klassischen Sinne
- Eigenkapitalanforderungen deutlich geringer: Startkapital 350.000 EUR (vs. 5 Mio. EUR Vollbank)
- Mindestanforderung: Segregation von Kundengeldern (Treuhandkonten bei regulierten Banken)
- Aufsicht: Nationale Behörden (BaFin, CSSF in Luxemburg etc.)

**Zahlungsinstitut (PI):**
- Lizenz nach PSD2, noch leichter als EMI
- Nur Zahlungsauslöse- und Kontoinformationsdienste
- Geringste Eigenkapitalanforderungen: 20.000–125.000 EUR Startkapital

**Arbitrage-Effekt:**
Ein Fintech mit EMI-Lizenz trägt ca. 30–50% der Compliance- und Eigenkapitalkosten einer Vollbank bei gleichen Zahlungsverkehrsleistungen. Dies ermöglicht deutlich niedrigere Preise oder höhere Investitionen in Technologie und Marketing.

### Wise (ehemals TransferWise): Transparenz und Peer-to-Peer-FX

**Gründung und Ursprung:**
Wise wurde 2011 in London von Kristo Käärmann und Taavet Hinrikus gegründet. Die Ursprungsidee: Beide Gründer hatten das Problem internationaler Überweisungen zwischen Estland und UK — teure Bankgebühren und versteckte FX-Margen von 3–5%.

**Kerngeschäftsmodell: Peer-to-Peer-FX-Matching**
Das originäre Wise-Modell: Wenn Person A GBP nach EUR senden will und Person B EUR nach GBP senden will, werden beide Überweisungen intern gegeneinander gematcht. Tatsächliche Grenzzahlungen finden nur für den Netto-Unterschiedsbetrag statt. Heute ist das Modell durch Bankpartnerschaften erweitert, aber das Prinzip des transparenten Mid-Market-Rate-Kurses bleibt.

**Gebührenmodell:**
- Transparente Fixgebühr pro Überweisung (differenziert nach Volumen und Währungspaar)
- FX-Kurs: Mid-Market-Rate (kein versteckter Spread, anders als Banken)
- Typische Gesamtkosten: 0,35–1,5% je nach Währungspaar vs. 3–6% bei Banken

**Lizenzstruktur:**
- UK: Zahlungsinstitut (FCA)
- EU: Zahlungsinstitut (Litauens Zentralbank, kann EU-weit tätig sein via Passporting)
- USA: Geldübertragungslizenz (Money Transmitter License, state-by-state)
- Wichtig: Wise ist **keine Bank** und bietet **keine Einlagensicherung**

**Wise Account (Multi-Currency Account):**
2017 Einführung des Wise Business- und Personal-Accounts mit lokalen Bankkontonummern in 10+ Währungen. Dies ermöglicht das Halten und Senden von Fremdwährungen zu minimalen Kosten. Erweiterung des Geschäftsmodells über pure Überweisungen hinaus.

**Börseneintritt und Finanzlage:**
- IPO: Juli 2021 (London Stock Exchange, Direktlisting, kein traditioneller Börsengang)
- Marktkapitalisierung: ca. 5–8 Mrd. GBP
- Profitabilität: Wise ist **profitabel** (ungewöhnlich für Fintechs in dieser Größenordnung)
- Annual Report 2024: Umsatz ca. 1,1 Mrd. GBP, Nettoprofitmargin ca. 20%

### Revolut: Multi-Produkt-Fintech und Banking-Lizenz-Strategie

**Gründung und Wachstum:**
Revolut wurde 2015 in London von Nikolay Storonsky und Vlad Yatsenko gegründet. Start als Multi-Währungs-Prepaid-Karte mit kostenlosen FX-Transaktionen zum Mid-Market-Kurs.

**Expansion zur "Super-App":**
Revolut hat schrittweise das Produktportfolio erweitert:
- 2015: Multi-Währungs-Karte + App
- 2017: Crypto-Trading, Premium-Abos
- 2018: Business Accounts, Aktienhandel (Revolut Trading)
- 2019: Versicherungen (Reise, Geräteschutz)
- 2021: Kredite, Ersparniskonten
- 2023: Revolut Bank (litauische Banklizenz aktiviert)
- 2024: Revolut Bank in Deutschland und anderen EU-Ländern

**Lizenzstrategie:**
- **Ursprünglich:** E-Geld-Institut (Litauen, CSSF)
- **Ab 2023:** Vollbanklizenz über Revolut Bank UAB (Litauen), EWR-Passporting
- Die Banklizenz ermöglicht echte Einlagenannahme mit Einlagensicherung — wichtig für das Vertrauen bei Skalierung

**Abo-Modell (Freemium):**
| Tier | Preis/Monat | Leistungen |
|---|---|---|
| Standard | 0 EUR | Basis-Karte, begrenzte FX-Freigrenze |
| Plus | 3,99 EUR | Mehr FX-Freivolumen, Prioritätssupport |
| Premium | 9,99 EUR | Unbegrenztes FX, Metal-Karte, Lounges |
| Ultra | 45 EUR | Alle Features, Metal-Karte, Cashback |

**Unit Economics Revolut:**
- Nutzer: ca. 50 Millionen (2024)
- Zahlende Premium-Nutzer: ca. 20–25% der Nutzerbasis
- ARPU (Average Revenue per User): ca. 25–30 EUR/Jahr gesamt
- LTV (Lifetime Value): Schwierig zu quantifizieren aufgrund hoher Churn-Raten im Freemium-Segment
- Profitabilität: Revolut erreichte 2023 erstmals operativen Gewinn (438 Mio. USD, UK-Bilanz)

### Stripe: Payment-as-a-Service und API-First-Modell

**Gründung und Positionierung:**
Stripe wurde 2010 in San Francisco von den Brüdern Patrick und John Collison gegründet. Kernidee: Zahlungsintegration für Entwickler und Startups vereinfachen — vor Stripe benötigte eine Website Merchant Accounts, separate Payment Gateways, eigene SSL-Zertifikate. Stripe reduzierte dies auf wenige Zeilen Code.

**Geschäftsmodell:**
- **Kein Endkunden-Produkt:** Stripe verkauft an Unternehmen (B2B), nicht an Endverbraucher
- **API-First:** Alle Leistungen als programmierbare API verfügbar
- **Pricing:** Typischerweise 1,4% + 0,25 EUR (Karte in EU) oder 2,9% + 30 Cent (USA)
- **Produktpalette:** Payments, Billing (Abonnements), Radar (Fraud), Terminal (POS), Issuing (eigene Kartenausgabe), Connect (Marktplatz-Payments), Atlas (Firmengründung)

**Stripe Connect: Plattform-Payments:**
Stripe Connect ermöglicht es, dass Marktplätze (Airbnb, Lyft, Amazon) Zahlungen im Namen ihrer Verkäufer/Fahrer abwickeln. Stripe splittet automatisch Zahlungen und überweist Anteile an verschiedene Parteien. Dies ist eines der komplexesten und profitabelsten Stripe-Produkte.

**Unternehmensbewertung und Profitabilität:**
- Letzte Bewertungsrunde (2023): ca. 50 Mrd. USD (nach Höchstbewertung von 95 Mrd. USD in 2021)
- Stripe ist **nicht börsennotiert** (privat)
- Revenue (geschätzt 2023): ca. 14–15 Mrd. USD
- Profitabilität: Stripe soll 2023 operativen Gewinn erzielt haben (nach Jahren des Verlustes durch aggressive Expansion)

### Unit Economics im Fintech-Zahlungsverkehr

**Take Rate:**
Take Rate = Revenues / Processed Volume. Gemischt über das Portfolio ist die Take Rate das wichtigste Profitabilitätsmaß für Zahlungs-Fintechs:
- Wise: ca. 0,7–0,8% Take Rate
- Revolut (Payments): ca. 0,3–0,5% (Abo-Erlöse separat)
- Stripe: ca. 1,5–2% (inkl. Value-Add-Services)

**LTV/CAC-Verhältnis:**
- **CAC (Customer Acquisition Cost):** Typisch 20–40 EUR (digital, Social Media), vs. 200–400 EUR bei Banken (Filialvertrieb, Werbung)
- **LTV (Lifetime Value):** Abhängig von Retentionsrate und ARPU. Wise mit höherem ARPU und hoher Retention (stickige Business-Kunden) hat besseres LTV als Revolut mit hohem Churn in der Freemium-Basis

### Regulatorische Arbitrage: Chancen und Grenzen

**Arbitrage-Strategien:**
1. **Lizenz-Minimierung:** EMI statt Vollbank → geringere Eigenkapital- und Compliance-Anforderungen
2. **Jurisdiktion-Wahl:** Litauen, Irland, Luxemburg als EU-Hub mit günstigerem regulatorischen Umfeld + EU-Passporting
3. **Produkt-Arbitrage:** Krypto-Produkte lange unter MiFID-/Bankenaufsicht-Radar (vor MiCA)
4. **Einlagen-Vermeidung:** E-Geld statt Einlagen → kein Bail-in, keine Einlagensicherungsbeiträge

**Grenzen der Arbitrage:**
- **PSD2-Harmonisierung:** Gleiche Anforderungen für alle Zahlungsdienstleister in der EU
- **MiCA (2024):** Krypto-Dienste nun vollständig reguliert
- **DORA (2025):** Operationelle Resilienz-Anforderungen gelten für alle FIs, einschließlich Fintechs
- **Proportionalitätsprinzip:** Bei Skalierung greifen proportionale Anforderungen — große Fintechs wie Revolut müssen Vollbanklizenz anstreben

### Bedrohungspotenzial für Banken: Unbundling

**Unbundling-These:**
Traditionelle Banken haben Zahlungsverkehr, Kredit, Anlage und Versicherung als integrierten Service angeboten. Fintechs haben gezielt die attraktivsten Teilleistungen (high-frequency, low-cost international Payments bei Wise; Karten + FX bei Revolut; Developer-Payments bei Stripe) herausgegriffen.

**Was Fintechs disrupriert haben:**
- Internationale Überweisungen: Wise, Revolut, CurrencyFair
- Prepaid-/Reisekarten: Revolut, N26, Curve
- Online-Payment-Akzeptanz: Stripe, Adyen, Mollie
- B2B-Zahlungen: Stripe Connect, Adyen for Platforms

**Was Banken (noch) verteidigen:**
- Hypothekenkredite und komplexe Finanzierungen
- Einlagen mit Einlagensicherung (regulatorischer Moat)
- Corporate Finance und Kapitalmarktgeschäft
- Beziehungsbasiertes Banking für KMU

## Ablauf / Prozess

```mermaid
graph LR
    subgraph Bank_Stack["Traditionelle Bank (vertikal integriert)"]
        direction TB
        B_Infra[Eigene ZV-Infrastruktur<br/>Core Banking, RTGS-Anschluss]
        B_Process[Eigene Zahlungsverarbeitung<br/>SEPA, SWIFT, Karten-Issuing]
        B_Compliance[Compliance-Layer<br/>AML, KYC, Fraud]
        B_Produkte[Produktlayer<br/>Überweisung, Karte, Kredit]
        B_Frontend[Frontend<br/>Filiale + App + Online]
        B_Infra --> B_Process --> B_Compliance --> B_Produkte --> B_Frontend
    end

    subgraph Fintech_Stack["Fintech-Stack (horizontal + API)"]
        direction TB
        F_Infra[Infrastruktur-as-a-Service<br/>AWS, GCP — keine eigene RZ]
        F_Partner[Banking-as-a-Service-Partner<br/>Solarisbank, Railsr, Currencycloud]
        F_License[Minimale Lizenz<br/>EMI oder PI]
        F_API[API-Layer<br/>Stripe API, Wise API, Revolut Open]
        F_UX[UX-Layer<br/>Mobile-First, Echtzeit-Feedback]
        F_Infra --> F_Partner --> F_License --> F_API --> F_UX
    end

    subgraph Konvergenz["Konvergenz (2024+)"]
        K1[Revolut Bank UAB<br/>Vollbanklizenz]
        K2[Wise — Banklizenz-Überlegung?]
        K3[Stripe Financial Services<br/>Stripe Treasury]
    end

    Bank_Stack -.->|Digitalisierungs-<br/>investition| Konvergenz
    Fintech_Stack -.->|Regulierungs-<br/>anpassung| Konvergenz

    style B_Frontend fill:#4169E1,color:#fff
    style F_UX fill:#32CD32,color:#fff
    style Konvergenz fill:#FFD700
```

## Häufige Missverständnisse

**Missverständnis 1: "Fintechs sind vollständig außerhalb der Bankenregulierung"**
Falsch. Wise, Revolut und Stripe unterliegen als zugelassene Zahlungsinstitute oder E-Geld-Institute der vollen PSD2-Regulierung, AML-Anforderungen (AMLD6), DORA-Pflichten (ab 2025) und Datenschutz (DSGVO). Sie sind nicht regulatorisch frei, sondern nutzen eine proportionalere Lizenzkategorie. Revolut hat darüber hinaus eine Vollbanklizenz und unterliegt damit denselben Anforderungen wie eine klassische Bank.

**Missverständnis 2: "Wise-Konten sind genauso sicher wie Bankkonten"**
Falsch. Wise hält Kundengelder als E-Geld-Institut auf Treuhandkonten bei regulierten Banken — diese sind segre giert, aber es besteht **keine Einlagensicherung** (100.000 EUR-Schutz). Im Insolvenzfall wären Kundengelder vorrangig getrennt, aber das Insolvenzrisiko bleibt. Revolut Bank UAB (mit Banklizenz) bietet hingegen Einlagensicherung für Kundeneinlagen in der EU.

**Missverständnis 3: "Skalierung von Fintechs führt automatisch zu besseren Konditionen für Kunden"**
Falsch. Mit Skalierung steigen Regulierungskosten (DORA, MiCA, proportionale Eigenkapitalanforderungen), Fraud-Schadensfälle, Kundenservice-Aufwand und operationelle Komplexität. Gleichzeitig entsteht Preissetzungsmacht, wenn Kunden wechselträge sind. Mehrere Fintechs haben nach der Wachstumsphase Gebühren erhöht (Revolut: Freemium-Leistungskürzungen) oder neue Gebühren eingeführt.

## Querverweise

- Voraussetzung: [Payment-Strategie von Banken](payment-strategie-banken.md)
- Vertiefung: [Kartenorganisationen und Interchange](kartenorganisationen-interchange.md)
- Verwandte Themen: [Instant Payments und SCT Inst](../stufe-6-modern/instant-payments.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Wise plc — Annual Report 2023/2024](https://wise.com/gb/about/investor-relations) | Geschäftsbericht | ⭐⭐⭐⭐⭐ |
| [McKinsey Fintech Report 2023](https://www.mckinsey.com/industries/financial-services/our-insights/fintechs-a-new-paradigm-of-growth) | Branchenreport | ⭐⭐⭐⭐⭐ |
| [BIS Working Paper — BigTech and FinTech in Financial Services (2023)](https://www.bis.org/publ/work1100.htm) | Forschungspapier | ⭐⭐⭐⭐⭐ |
| [Revolut — Annual Report 2022](https://www.revolut.com/de-DE/news/annual-report-2022) | Geschäftsbericht | ⭐⭐⭐⭐ |
| [Stripe — Press Room / Investor Relations](https://stripe.com/newsroom) | Unternehmensquelle | ⭐⭐⭐ |

## Verständnisfragen

1. Vergleichen Sie die Lizenzstrategie von Wise (E-Geld-Institut) mit der von Revolut (E-Geld-Institut → Vollbank). Welche strategischen und regulatorischen Überlegungen könnten Revolut dazu bewegt haben, eine Vollbanklizenz anzustreben, und welche Kosten entstehen dadurch?

2. Beschreiben Sie die Unit Economics von Wise: Was ist die Take Rate, wie berechnet sich der LTV eines Business-Kunden, und warum ist Wise profitabel, während viele andere Fintechs Verluste schreiben?

3. Stripe hat sein Geschäftsmodell über reine Zahlungsabwicklung hinaus auf Stripe Connect, Stripe Issuing und Stripe Treasury ausgebaut. Erklären Sie die strategische Logik: Warum ist horizontale Expansion für Stripe attraktiver als tieferes Eindringen in einzelne geografische Märkte?

4. Die Unbundling-These besagt, dass Fintechs die attraktivsten Bankleistungen herausgegriffen haben. Welche Bankleistungen im Zahlungsverkehr wurden erfolgreich disrupriert, und bei welchen scheiterten Fintechs oder sind bisher nicht erfolgreich eingedrungen? Was erklärt die Unterschiede?

5. MiCA (Markets in Crypto Assets Regulation) ist seit 2024 vollständig anwendbar. Wie verändert MiCA die regulatorische Arbitrage-Position von Fintechs, die Krypto-Zahlungsdienste anbieten (z.B. Revolut Crypto, Stripe Crypto Onramp)?
