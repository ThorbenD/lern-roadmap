---
title: "RWA-Tokenisierung im Zahlungsverkehr"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BlackRock – BUIDL Fund SEC Filing (2024)"
  - "BIS – Blueprint for the future monetary system (2023)"
  - "EU Pilot Regime – DLT Financial Instruments (Verordnung 2022/858)"
  - "BaFin – Elektronisches Wertpapier (eWpG), Juli 2021"
verwandte_themen:
  - "./evm-smart-contract-payments.md"
  - "./tokenisierte-bankeinlagen.md"
  - "./wholesale-cbdc-dlt.md"
---

# RWA-Tokenisierung im Zahlungsverkehr

## Lernziel

> - RWA-Tokenisierung definieren und führende Emissionen (BUIDL, BENJI) beschreiben.
> - Regulatorische Rahmenbedingungen in der EU (eWpG, DLT Pilot Regime) kennen.
> - ERC-3643 (T-REX) als Compliance-Standard für Security Tokens erklären.

## Einordnung

Real World Asset (RWA) Tokenisierung = Repräsentation realer Vermögenswerte (Staatsanleihen, Immobilien, Trade Finance) als Blockchain-Token. Gesamtvolumen 2024 > $10 Mrd. (ohne Stablecoins). Prognose BCG/BlackRock: $16 Billionen bis 2030.

## Inhalt

### Führende Tokenisierte Geldmarktfonds (2024)

| Fund | Emittent | Chain | AUM | Besonderheit |
|---|---|---|---|---|
| BUIDL | BlackRock | Ethereum | > $500 Mio. | Größter tokenisierter US-Geldmarktfonds |
| BENJI | Franklin Templeton | Stellar + Polygon | > $400 Mio. | Erster US-regulierter tokenisierter Fonds |
| OUSG | Ondo Finance | Ethereum | > $200 Mio. | On-Chain-US-Treasury als DeFi-Collateral |

### Regulatorische Rahmenbedingungen

**Deutschland: eWpG (Juli 2021):** Erlaubt Inhaber-Schuldverschreibungen als elektronische Wertpapiere — zwei Varianten:
- **Zentralregisterwertpapier:** bei zugelassenem Führer (Clearstream, Bundesbank)
- **Kryptowertpapier:** in dezentralem Register (Blockchain) — Siemens 2023: €60 Mio. auf Polygon

**EU: DLT Pilot Regime (VO 2022/858, seit März 2023):** Regulatorische Ausnahmen für DLT-Handels- und Abwicklungssysteme. Limits: €6 Mrd. Aktien-Marktkapitalisierung, €1 Mrd. Anleihen-Volumen.

### ERC-3643 (T-REX) — Security Token Standard

Eingebettete Compliance-Regeln:
- **Transfer-Whitelist:** Nur KYC-verifizierte Adressen (On-Chain-Identity-Registry)
- Automatische Compliance-Checks bei jedem Transfer
- Verwaltung durch Agents (Issuer, Compliance-Officer)

**Schnittstelle zum ZV — Atomic DvP:** Smart Contract übergibt Token nur wenn Zahlung (Stablecoin/CBDC) gleichzeitig eingeht — kein Herstatt-Risiko, kein Counterparty-Risiko. **Kupon-Zahlungen** automatisch via Smart Contract an alle Token-Inhaber.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Issuer as Emittent (Siemens)
    participant SmartContract as Bond Contract (ERC-3643)
    participant Investor1 as Investor A (KYC)
    participant Investor2 as Investor B (KYC)

    Issuer->>SmartContract: Token minten → Investor A
    SmartContract->>Investor1: USDC-Kuponzahlung (automatisch)
    Investor1->>SmartContract: Transfer 50% → Investor B
    SmartContract->>SmartContract: KYC-Check Investor B
    SmartContract->>Investor2: Transfer genehmigt (Atomic DvP)
```

## Häufige Missverständnisse

**„RWA-Tokenisierung macht Assets sofort global handelbar."** Regulatorische Beschränkungen (KYC, Investorenqualifikation, Länderbeschränkungen) bleiben bestehen und werden via Smart Contract (T-REX) durchgesetzt.

**„Der tokenisierte Asset ist so sicher wie der Token."** Zusätzlich zum Smart-Contract-Risiko besteht Emittentenrisiko. Die Token-Inhaberschaft gibt einen off-chain rechtlich durchsetzbaren Anspruch — der muss separat gesichert sein.

## Querverweise

- Verwandte Themen: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)
- Verwandte Themen: [Wholesale CBDC & DLT](./wholesale-cbdc-dlt.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS 2023 – Blueprint for Future Monetary System](https://www.bis.org/publ/arpdf/ar2023e3.htm) | BIS Annual Economic Report | ⭐⭐⭐⭐⭐ |
| [EU Pilot Regime – VO 2022/858](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32022R0858) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [eWpG (2021)](https://www.gesetze-im-internet.de/ewpg/) | Deutsches Gesetz | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist RWA-Tokenisierung, und welche drei Emissionen (Emittent, Chain, Volumen) sind führend?
2. Erkläre ERC-3643 (T-REX): Wie setzt es Compliance on-chain durch?
3. Wie verändert atomares DvP via Smart Contract die klassische Wertpapier-Abwicklung, und welche Risiken eliminiert es?
