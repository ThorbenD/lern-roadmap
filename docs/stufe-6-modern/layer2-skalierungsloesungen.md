---
title: "Layer-2 Skalierungslösungen (Optimism, Arbitrum, Base, zkSync)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "EIP-4844 – Shard Blob Transactions (Proto-Danksharding), März 2024"
  - "L2Beat.com – Layer-2 TVL and Security Analysis"
verwandte_themen:
  - "./evm-smart-contract-payments.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Layer-2 Skalierungslösungen

## Lernziel

> - Optimistic Rollups vs. ZK Rollups hinsichtlich Sicherheitsmodell, Finalität und Withdrawal-Zeiten vergleichen.
> - EIP-4844 (Proto-Danksharding, März 2024) und seine Auswirkung auf L2-Kosten erklären.
> - Polygon PoS von einer echten L2 abgrenzen.

## Einordnung

Ethereum Mainnet: ~15 TPS, $10–100/Tx. L2s bündeln Transaktionen außerhalb L1, erben aber Ethereum-Sicherheitsgarantien. EIP-4844 (März 2024) senkte L2-Kosten auf **< $0,01** (10–100×-Reduktion).

## Inhalt

### Optimistic vs. ZK Rollup

| Merkmal | Optimistic Rollup | ZK Rollup |
|---|---|---|
| Sicherheit | Fraud Proof (7-Tage-Challenge-Fenster) | ZK Proof (kryptographisch bewiesen) |
| Finalität | ~7 Tage (L1-Settlement) | Minuten (nach Proof-Verifikation) |
| EVM-Kompatibilität | Vollständig | Teilweise bis vollständig (zkEVM) |
| Beispiele | Optimism, Arbitrum, Base | zkSync Era, StarkNet, Polygon zkEVM |

### Wichtige L2-Netzwerke (2025)

| Netzwerk | Typ | Betreiber | Besonderheit |
|---|---|---|---|
| **Arbitrum One** | Optimistic | Offchain Labs | Größtes TVL (~$15–20 Mrd.) |
| **Base** | Optimistic (OP Stack) | Coinbase | USDC nativ; Fiat-Onramp integriert; regulatorische Glaubwürdigkeit |
| **zkSync Era** | ZK Rollup | Matter Labs | Native Account Abstraction; Paymaster |
| **Polygon zkEVM** | ZK Rollup | Polygon | Echter ZK Rollup (≠ Polygon PoS Sidechain) |

**Polygon PoS:** Eigener Validator-Set → **keine echte L2** — erbt nicht Ethereum-Sicherheitsgarantien.

**Circle CCTP:** Natives Burn & Mint von USDC zwischen 15+ Chains — kein Bridge-Risiko, Standard für institutionelle Cross-Chain-USDC-Transfers.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant User as Nutzer (Base L2)
    participant Sequencer as Base Sequencer (Coinbase)
    participant L1 as Ethereum L1

    User->>Sequencer: USDC Transfer (10 USDC an Bob)
    Sequencer->>Sequencer: 500+ Txs in Batch
    Sequencer->>L1: Blob-Daten posten (EIP-4844)
    Sequencer->>L1: State Root updaten
    Note over User: Sofortiger L2-State-Update sichtbar
    Note over L1: Fraud Proof Window: 7 Tage
    Note over User: Kosten: <$0,01
```

## Häufige Missverständnisse

**„Polygon ist eine Ethereum Layer-2."** Polygon PoS ist eine **Sidechain** mit eigenem Validator-Set — keine echte L2. Polygon zkEVM hingegen ist ein echter ZK Rollup mit L1-Sicherheitserbschaft.

**„ZK Rollups sind immer besser als Optimistic Rollups."** ZK hat schnellere Finalität, aber höhere Proof-Komplexität. Für viele Payment-Use-Cases ist der Unterschied praktisch irrelevant, wenn Bridges Instant-Withdrawals ermöglichen.

## Querverweise

- Voraussetzung: [EVM & Smart Contract Payments](./evm-smart-contract-payments.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [L2Beat – Security & TVL](https://l2beat.com) | Datenplattform | ⭐⭐⭐⭐⭐ |
| [EIP-4844 – Proto-Danksharding](https://eips.ethereum.org/EIPS/eip-4844) | EIP | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre Optimistic vs. ZK Rollup: Sicherheitsmodell und Withdrawal-Zeiten im Vergleich.
2. Was ist EIP-4844, und welchen konkreten Einfluss hatte es auf L2-Transaktionskosten?
3. Warum ist Polygon PoS keine echte L2, und worin unterscheidet es sich von Polygon zkEVM?
