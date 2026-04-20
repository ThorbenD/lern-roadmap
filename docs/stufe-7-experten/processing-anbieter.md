---
title: "Processing-Anbieter: Equens, SIX, Worldline, FIS, Finastra"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EBA Payment Statistics 2023"
  - "Worldline Annual Report 2023"
  - "DORA — Verordnung (EU) 2022/2554"
verwandte_themen:
  - "./payment-strategie-banken.md"
  - "./kartenorganisationen-interchange.md"
  - "../stufe-5-compliance/dora.md"
---

# Processing-Anbieter: Equens, SIX, Worldline, FIS, Finastra

## Lernziel

> - Leistungsbestandteile von ZV-Prozessoren (ACH, Card Processing, SWIFT Connectivity, Fraud) beschreiben.
> - Equens-Geschichte als Musterbeispiel für Bank-Kooperative → Worldline erklären.
> - DORA-Anforderungen für kritische Third-Party-ICT-Dienstleister (CTPPs) ableiten.

## Einordnung

Processing-Anbieter sind die **unsichtbare Infrastrukturschicht** des Zahlungsverkehrs: Routing, Formatkonversion, Fraud-Screening und Buchungsverarbeitung liegen bei spezialisierten Drittanbietern. Der Markt konsolidierte sich von nationalen Bankkooperativen zu wenigen globalen Oligopolisten — mit erheblichem Konzentrations- und Systemrisiko.

## Inhalt

### Leistungsbestandteile

- **ACH-Processing:** Formatkonversion (PAIN.001 → PACS.008), Routing zu STEP2/RT1/TARGET2, Reconciliation
- **Card Processing:** Issuer-Autorisierung, Acquirer-Processing (POS → Scheme → Issuer), Settlement
- **SWIFT Connectivity:** Service Bureau für Banken ohne eigene SWIFT-Infrastruktur (MT/MX-Formate)
- **Fraud Management:** ML-Echtzeit-Screening, 3D-Secure, Behavioral Analytics

### Marktübersicht

| Anbieter | Sitz | Stärke | Besonderheit |
|---|---|---|---|
| **Worldline** | Frankreich | Europa-Marktführer, ~15 Mrd. Tx/Jahr | Equens + SIX + Ingenico integriert |
| **Nexi** | Italien | Südeuropa (IT, DE, Skandinavien) | Nets + Concardis akquiriert |
| **FIS / Worldpay** | USA | Global, ~14 Mrd. USD Umsatz | Worldpay 2023 re-ausgegliedert |
| **Finastra** | UK | Core-Banking-Software, Trade Finance | Keine Transaktionsverarbeitung |
| **SIX Interbank Clearing** | Schweiz | CH-RTGS (SIC-System) | SIX Payment Services 2018 → Worldline |

### Equens-Geschichte: Kooperative → Konzern

1. **1960er:** Nationale Abrechnungsstellen NL (Interpay) und DE (Transact)
2. **2006:** Fusion zu Equens — erste transnationale Bank-Kooperative
3. **2015:** JV mit Worldline (Equens Worldline)
4. **2016:** Vollintegration in Worldline

**Lernpunkt:** Eigentümerbanken konnten notwendige Modernisierungsinvestitionen nicht aufbringen → Kapitalmarkt-finanziertes Worldline löste das Problem auf Kosten der direkten Bankenkontrolle.

### DORA-Anforderungen (ab 17. Januar 2025)

ZV-Prozessoren sind regelmäßig **kritische Third-Party-ICT-Dienstleister (CTPPs)**:

| DORA-Artikel | Pflicht |
|---|---|
| Art. 28 | Register aller ICT-Drittdienstleister führen |
| Art. 30 | Verträge: SLAs, Exit-Strategie, Prüfrechte |
| Art. 31 | Konzentrations-Risiko melden und begrenzen |
| Art. 26 | Exit-Plan für jeden kritischen Drittanbieter |

**Single Point of Failure:** 50+ Banken an einem Prozessor → Ausfall = simultane 50+ Bankenstörungen. DORA: direkte ESA-Untersuchungen bei CTPPs möglich.

## Ablauf / Prozess

```mermaid
graph TB
    subgraph Banken
        B1[Großbank] & B2[Regionalbank]
    end
    subgraph Prozessoren
        WL[Worldline\nACH + Card]
        FIS_P[FIS / Worldpay\nCard]
    end
    subgraph Clearing
        STEP2[EBA Clearing STEP2]
        RT1[EBA RT1 Instant]
        TARGET[TARGET2 RTGS]
    end
    B1 & B2 -->|Outsourcing| WL
    B2 -->|Outsourcing| FIS_P
    WL --> STEP2 & RT1
    FIS_P --> Visa[Visa/MC Scheme]
    STEP2 & RT1 & Visa -->|Settlement| TARGET

    style WL fill:#FF8C00,color:#fff
    style TARGET fill:#4169E1,color:#fff
```

## Häufige Missverständnisse

**„Processing-Anbieter sind reine IT-Dienstleister ohne regulatorische Relevanz."** Seit DORA (2025) unterliegen CTPPs direktem ESA-Oversight — völlig neue Regulierungsdimension für bisher weitgehend unbeaufsichtigte IT-Unternehmen.

**„Konsolidierung führt automatisch zu günstigeren Preisen für Banken."** Konsolidierung stärkt Verhandlungsposition der Prozessoren, erhöht Lock-in und reduziert Wettbewerbsdruck — nicht zwingend vorteilhaft für Banken.

## Querverweise

- Voraussetzung: [Payment-Strategie von Banken](./payment-strategie-banken.md)
- Vertiefung: [DORA](../stufe-5-compliance/dora.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [DORA — Verordnung (EU) 2022/2554](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R2554) | Regulatorisch | ⭐⭐⭐⭐⭐ |
| [EBA Payment Statistics 2023](https://www.eba.europa.eu/risk-analysis-and-data/payment-institution-register) | Statistik | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Hat ein deutsches Kreditinstitut seinen ZV-Prozessor als "kritischen Third-Party-ICT-Dienstleister" nach DORA einzustufen? Welche Kriterien gelten, und welche Vertragspflichten entstehen?
2. Erkläre die Equens-Entstehung als Kooperative und warum die Fusion mit Worldline strukturell notwendig wurde — welche Schwächen hat das Kooperativen-Modell?
3. Was ist der Unterschied zwischen Issuer-Processing und Acquirer-Processing? Beschreibe die Schritte einer POS-Kartenzahlung.
