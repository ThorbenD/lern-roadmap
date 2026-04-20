---
title: "EVM & Smart Contract Payments"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Wood, G. (2014): Ethereum Yellow Paper"
  - "ERC-4337 – Account Abstraction Using Alt Mempool"
verwandte_themen:
  - "./layer2-skalierungsloesungen.md"
  - "./stablecoins-als-zahlungsmittel.md"
  - "./rwa-tokenisierung.md"
---

# EVM & Smart Contract Payments

## Lernziel

> - EVM Account-Modell vom Bitcoin UTXO-Modell abgrenzen.
> - Wichtige Token-Standards (ERC-20, ERC-721, ERC-4337) für Zahlungsverkehr beschreiben.
> - Zahlungsrelevante Smart-Contract-Muster (Escrow, Streaming, Batch, Account Abstraction) erklären.

## Einordnung

Ethereum (2015, The Merge Sept. 2022 → Proof of Stake, >99,9 % Energiereduktion) ermöglicht **programmierbare Finanzlogik** via EVM (Turing-vollständig). EVM-Design genutzt von > 50 Chains (Polygon, Arbitrum, Base, Optimism).

## Inhalt

### UTXO vs. Account-Modell

| Merkmal | Bitcoin (UTXO) | Ethereum (Account) |
|---|---|---|
| Analogie | Physische Münzen/Scheine | Bankkonto |
| Smart Contracts | Begrenzt (Bitcoin Script) | Turing-vollständig (EVM) |
| Transaktionslogik | Input/Output-basiert | Funktionsaufruf-basiert |

**Gas (EIP-1559):** Base Fee (verbrannt, algorithmisch) + Priority Fee (Tip an Validator). Mainnet: $10–100/Tx bei Auslastung; Layer-2: < $0,01 seit EIP-4844 (März 2024).

### Token-Standards

| Standard | Jahr | Funktion | Zahlungsrelevanz |
|---|---|---|---|
| ERC-20 | 2015 | Fungible Tokens | USDC, USDT, DAI — Grundlage aller Stablecoin-Zahlungen |
| ERC-721 | 2018 | NFTs (einzigartige Assets) | Immobilien, Zertifikate, RWA |
| ERC-4337 | 2023 | **Account Abstraction** | Gasless Tx, Social Recovery, Batch Tx |
| ERC-3643 | — | Permissioned Security Token | KYC-Whitelist on-chain (T-REX) |

**ERC-4337 für Payment-Apps:** Sponsoren zahlen Gas für Nutzer (kein ETH-Guthaben nötig). Session Keys für wiederkehrende Zahlungen. Batch Transactions: N Zahlungen in 1 Tx.

**Smart-Contract-Muster:** **Escrow** (Zahlung gesperrt bis Oracle-Bestätigung); **Streaming** (Superfluid: Zahlung pro Sekunde); **Batch Payments** (Gnosis Safe: N Empfänger, 1 Tx).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Buyer as Käufer (EOA)
    participant Escrow as Escrow Smart Contract
    participant Oracle as Chainlink Oracle
    participant Seller as Verkäufer

    Buyer->>Escrow: deposit(100 USDC) + Bedingung: Lieferbestätigung
    Note over Escrow: 100 USDC gesperrt
    Oracle->>Escrow: confirm(deliveryProof)
    Escrow->>Seller: transfer(100 USDC) automatisch
    Escrow->>Buyer: Event: EscrowReleased
```

## Häufige Missverständnisse

**„Smart Contracts sind unveränderlich und damit immer sicher."** Smart-Contract-Bugs sind auch unveränderlich. DAO-Hack 2016 ($60 Mio.), Poly Network 2021 ($611 Mio.) — Audits sind Standard, aber keine Garantie.

**„Ethereum ist zu teuer für Zahlungen."** Ethereum Mainnet ja. Layer-2 (Base, Arbitrum, Optimism) bieten EVM-Kompatibilität bei < $0,01 — seit EIP-4844 praktisch für Massenzahlungen.

## Querverweise

- Vertiefung: [Layer-2 Skalierungslösungen](./layer2-skalierungsloesungen.md)
- Verwandte Themen: [RWA-Tokenisierung](./rwa-tokenisierung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Ethereum Yellow Paper (Wood, 2014)](https://ethereum.github.io/yellowpaper/paper.pdf) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [ERC-4337 – Account Abstraction](https://eips.ethereum.org/EIPS/eip-4337) | EIP | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den Unterschied zwischen UTXO (Bitcoin) und Account-Modell (Ethereum) und die Implikationen für Smart-Contract-Zahlungen.
2. Was ist ERC-4337 (Account Abstraction), und welche Möglichkeiten entstehen für Payment-Apps mit nicht-krypto-nativen Nutzern?
3. Wie funktioniert ein Escrow-Smart-Contract, und welche Vorteile bietet er gegenüber einem klassischen Treuhänder?
