---
title: "Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "JPMorgan – Onyx by J.P. Morgan: Digital Assets and Blockchain Solutions"
  - "BIS – Project Agora: Enhancing cross-border payments (2024)"
  - "NYIC – Regulated Liability Network Proof of Concept Report (2022)"
verwandte_themen:
  - "./wholesale-cbdc-dlt.md"
  - "./rwa-tokenisierung.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN)

## Lernziel

> - Tokenisierte Bankeinlagen von Stablecoins und Wholesale CBDC rechtlich und regulatorisch abgrenzen.
> - JPMorgan Onyx (JPM Coin, Intraday Repo, Collateral) als Praxisbeispiel beschreiben.
> - Das RLN-Konzept und Project Agora erklären.

## Einordnung

Tokenisierte Bankeinlagen = digitale Repräsentation von Geschäftsbankguthaben auf DLT. **Rechtlich: Bankeinlage** (nicht Krypto-Asset) — unterliegt Einlagensicherung (bis €100.000), KWG, CRR. Dies macht sie für institutionelle Banken attraktiver als nicht-regulierte Stablecoins.

## Inhalt

### Drei-Typen-Vergleich

| Merkmal | Stablecoin (USDC) | Tokenisierte Einlage (JPM Coin) | Wholesale CBDC |
|---|---|---|---|
| Emittent | Circle (non-bank) | JPMorgan (Geschäftsbank) | Zentralbank |
| Rechtliche Natur | E-Money (MiCA) | Bankeinlage (KWG) | Zentralbankgeld |
| Einlagensicherung | Nein | Ja (bis €100.000) | N/A |
| Kontrahentenrisiko | Circle-Kreditrisiko | Bank-Kreditrisiko | Kein |

### JPMorgan Onyx

**JPM Coin (seit 2019):** Tokenisiertes USD-Bankguthaben für institutionelle JPMorgan-Kunden. Sofortige 24/7-USD-Transfers zwischen JPMorgan-Konten — unabhängig von SWIFT-Geschäftszeiten. Volumen: > $1 Mrd./Tag (2024). Kunden: Fortune-500-Unternehmen für Treasury-Operationen.

**Onyx Digital Assets:**
- **Intraday Repo:** Besicherte Kurzfristkredit in Minuten statt Stunden/Tagen
- **Collateral Settlement:** Wertpapier-Collateral-Bewegung 24/7 in Minuten (vs. T+1/T+2)
- **Project Guardian (Singapur MAS, 2022):** Erste regulatorisch genehmigte institutionelle DeFi-Transaktion (FX, Staatsanleihen auf modifizierter Ethereum-Chain)

Weitere Praxisbeispiele: **HSBC Orion** (tokenisierte Goldanleihen 2023), **Citi Token Services** (Trade Finance + automatische Zahlungsauslösung bei Lieferbestätigung).

### Regulated Liability Network (RLN) & Project Agora

**RLN (NYIC 2022, PoC):** Shared Ledger mit drei Geldtypen:
1. Tokenisierte Zentralbankeinlagen (wCBDC)
2. Tokenisierte Geschäftsbankeinlagen
3. Tokenisierte E-Money

Vorteile: Atomares DvP, 24/7-Settlement, reduzierter Liquiditätsbedarf durch Netting. Status: Positiver PoC — keine produktive Implementierung (regulatorische Fragen offen).

**Project Agora (BIS, 2024):** 7 Zentralbanken (BoE, BoJ, BoK, Fed NY, SNB, Banco de Mexico, Banque de France) + > 40 private Institute — tokenisiertes Zentralbankgeld + tokenisierte Einlagen auf gemeinsamer Plattform für grenzüberschreitende Zahlungen. Status: Design-Phase.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant CorpA as Konzern A (JPM, DE)
    participant JPM as JPMorgan Onyx
    participant SmartContract as Onyx Smart Contract
    participant CorpB as Konzern B (JPM, US)

    CorpA->>JPM: EUR auf Onyx-Konto
    JPM->>SmartContract: JPM Coins minten
    CorpA->>SmartContract: Transfer → CorpB
    SmartContract->>SmartContract: Compliance-Check
    SmartContract->>CorpB: JPM Coins gutschreiben (Sekunden)
    CorpB->>JPM: Einlösen → USD-Auszahlung
    Note over CorpA,CorpB: 24/7, kein SWIFT, keine Korrespondenzbank
```

## Häufige Missverständnisse

**„JPM Coin ist eine Kryptowährung wie Bitcoin."** JPM Coin ist ein permissioniertes, zentralisiertes tokenisiertes Bankguthaben — 1 JPM Coin = 1 USD fest, nur für JPMorgan-Kunden.

**„Das RLN ist bereits live."** Nur als PoC getestet. Produktive Implementierung erfordert gesetzliche Anpassungen und breite Industriekoordination.

## Querverweise

- Verwandte Themen: [Wholesale CBDC & DLT](./wholesale-cbdc-dlt.md)
- Verwandte Themen: [RWA-Tokenisierung](./rwa-tokenisierung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [NYIC – RLN PoC Report (2022)](https://www.newyorkfed.org/medialibrary/media/nyic/project-cedar-phase-two-report) | Fed-Bericht | ⭐⭐⭐⭐⭐ |
| [BIS – Project Agora (2024)](https://www.bis.org/about/bisih/topics/fmis/agora.htm) | BIS-Projekt | ⭐⭐⭐⭐⭐ |
| [Deutsche Bundesbank – Trigger-Lösung](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/digitales-geld/trigger-loesung) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den fundamentalen Unterschied zwischen tokenisierter Bankeinlage (JPM Coin), Stablecoin (USDC) und Wholesale CBDC hinsichtlich Emittent und rechtlicher Natur.
2. Beschreibe JPMorgan Onyx: Was ist JPM Coin, für welche Use Cases wird es genutzt, und welches Volumen verarbeitet es?
3. Was ist das RLN-Konzept, und welche drei Geldtypen sollen auf dem gemeinsamen Ledger koexistieren?
