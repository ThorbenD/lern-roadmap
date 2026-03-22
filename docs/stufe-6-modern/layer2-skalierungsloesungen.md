---
title: "Layer-2 Skalierungslösungen (Optimism, Arbitrum, Base, zkSync)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "EIP-4844 – Shard Blob Transactions (Proto-Danksharding), März 2024"
  - "Ethereum Foundation – Rollup-centric Roadmap (Vitalik Buterin, 2020)"
  - "L2Beat.com – Layer-2 TVL and Security Analysis"
  - "Optimism – OP Stack Documentation"
  - "zkSync Era – Technical Documentation (Matter Labs)"
verwandte_themen:
  - "./evm-smart-contract-payments.md"
  - "./stablecoins-als-zahlungsmittel.md"
  - "./rwa-tokenisierung.md"
---

# Layer-2 Skalierungslösungen (Optimism, Arbitrum, Base, zkSync)

## Lernziel

> - Die zwei Haupttypen von Ethereum-Rollups (Optimistic Rollups vs. ZK Rollups) technisch
>   erklären und hinsichtlich Sicherheitsmodell, Finalität und Kosten vergleichen.
> - Die wichtigsten Layer-2-Netzwerke (Optimism, Arbitrum, Base, zkSync Era, Polygon) und ihre
>   Einsatzgebiete kennen und einordnen.
> - Die Bedeutung von EIP-4844 (Proto-Danksharding, März 2024) für die Kostenreduktion auf
>   Layer-2-Netzwerken erklären.
> - Layer-2-Relevanz für Zahlungsverkehr: Wann sind L2s eine realistische Payment-Infrastruktur?

## Einordnung

Ethereum Mainnet verarbeitet ~15 Transaktionen pro Sekunde (TPS) bei Kosten von $10–100 pro
Transaktion — ungeeignet für Massenzahlungen. Layer-2 (L2) sind separate Blockchain-Netzwerke,
die Transaktionen außerhalb des Ethereum Mainnets (Layer 1, L1) bündeln und verarbeiten, aber
die Sicherheitsgarantien von Ethereum L1 erben.

Die „Rollup-centric Roadmap" (Vitalik Buterin, Oktober 2020) machte L2 zur offiziellen
Skalierungsstrategie von Ethereum. Heute (2024) hat die Kombination aus ausgereiften L2-Protokollen
und EIP-4844 (März 2024) Zahlungskosten auf <$0,01 gesenkt — eine Transformation für Payment-Use-Cases.

## Inhalt

### Rollup-Typen: Optimistic vs. ZK

**Optimistic Rollups — Prinzip:**
Transaktionen werden auf L2 ausgeführt. Ein „Sequencer" bündelt viele L2-Transaktionen und
postet komprimierte Daten sowie ein State Root auf Ethereum L1. Die Grundannahme ist optimistisch:
Transaktionen gelten als gültig, solange niemand einen Betrug nachweist.

**Fraud Proof Window:** 7 Tage. Jeder kann in diesem Zeitraum einen Betrug nachweisen
(Fraud Proof einreichen). Wenn kein Betrug nachgewiesen wird, ist der State final.
**Konsequenz für Withdrawals:** Auszahlungen von L2→L1 dauern ~7 Tage (Fraud Proof Period).
Drittanbieter-Bridges (Hop Protocol, Across) bieten schnellere Withdrawals gegen Gebühr.

**ZK Rollups — Prinzip:**
Transaktionen werden auf L2 ausgeführt. Ein „Prover" generiert einen kryptographischen
Zero-Knowledge-Beweis (ZK Proof, meist SNARK oder STARK), der mathematisch beweist, dass alle
Transaktionen korrekt ausgeführt wurden. Dieser Beweis wird auf L1 verifiziert.
**Finalität:** Sofort nach L1-Verifikation des ZK Proofs — kein Fraud Proof Window.
**Konsequenz für Withdrawals:** L2→L1-Withdrawals in Minuten bis Stunden (Proof-Generierungszeit).

**Vergleich:**

| Merkmal | Optimistic Rollup | ZK Rollup |
|---|---|---|
| Sicherheitsmechanismus | Fraud Proof (7 Tage Challenge) | ZK Proof (kryptographisch) |
| Finalität | ~7 Tage (L1-Settlement) | Minuten (nach Proof-Verifikation) |
| Proof-Komplexität | Einfacher | Sehr komplex (SNARK/STARK) |
| EVM-Kompatibilität | Vollständig (EVM-equivalent) | Teilweise bis vollständig (zkEVM) |
| Kosten für Nutzer | Sehr günstig | Sehr günstig (leicht höher durch Proof) |
| Beispiele | Optimism, Arbitrum, Base | zkSync Era, StarkNet, Polygon zkEVM |

### Wichtige Layer-2-Netzwerke (Stand 2025)

**Arbitrum One (Offchain Labs):**
- Typ: Optimistic Rollup (Nitro-Stack, WASM-basiert)
- TVL: ~$15–20 Mrd. (2024, größtes L2 nach TVL laut L2Beat)
- Fokus: DeFi (GMX, Uniswap, Aave), institutionelle Nutzung
- Arbitrum Orbit: Framework für App-spezifische L3-Chains
- Besonderheit: Stylus ermöglicht Rust/WASM-Smart-Contracts neben Solidity

**Optimism (OP Mainnet, OP Labs):**
- Typ: Optimistic Rollup (OP Stack)
- TVL: ~$6–8 Mrd. (2024)
- OP Stack: Open-Source-Framework → ermöglicht „Superchain"-Ökosystem
- Superchain-Mitglieder: Base, Mode, Zora, Metal, Redstone etc.
- Relevanz: OP-Governance-Token, RetroPGF (Funding für öffentliche Güter)

**Base (Coinbase, OP Stack):**
- Typ: Optimistic Rollup (OP Stack)
- TVL: ~$5–10 Mrd. (2024, am schnellsten wachsendes L2)
- Betreiber: Coinbase (börsennotiert, US-reguliert)
- Besonderheit: Coinbase-Nutzerbasis + Fiat-Onramp direkt integriert
- USDC (Circle) nativ auf Base; Coinbase als Primary-USDC-Partner
- Relevanz für ZV: Coinbase-regulatorische Glaubwürdigkeit + USDC-Integration

**zkSync Era (Matter Labs):**
- Typ: ZK Rollup (zkEVM, SNARKs)
- TVL: ~$3–5 Mrd. (2024)
- Native Account Abstraction (ERC-4337 in Protokoll integriert)
- Paymaster: Dritte bezahlen Gas für Nutzer — relevant für Payment-Apps
- zkSync Elastic Chain: L3-Framework in Entwicklung

**Polygon (MATIC → POL):**
- Typ: Mehrere Lösungen in einem Ökosystem
  - Polygon PoS: Sidechain (nicht echtes Rollup, eigener Konsens)
  - Polygon zkEVM: ZK Rollup
  - Polygon CDK: Chain Development Kit für eigene ZK-Chains
- Stärke: Breite Enterprise-Adoption (JPMorgan, Starbucks, Reddit)
- Schwäche: Polygon PoS ist keine echte L2 (kein L1-Sicherheitserbschaft)

**StarkNet (StarkWare):**
- Typ: ZK Rollup (STARKs — größere Proofs, keine Trusted Setup erforderlich)
- Eigene Sprache: Cairo (nicht direkt EVM-kompatibel, aber Transpiler existieren)
- Institutioneller Fokus: StarkEx (Deribit, dYdX v3, Immutable X) als separates SaaS-Produkt

### EIP-4844: Die Payment-Game-Changer-Upgrade

**Proto-Danksharding (EIP-4844), aktiviert März 2024:**
Führte ein neues Transaktionstyp (Typ-3, „Blob Transactions") ein. L2s posten ihre Daten in
temporären „Blobs" (128 KB), die ~18 Tage auf Ethereum gespeichert werden — separat vom
permanenten State, deutlich billiger.

**Auswirkung auf L2-Kosten:**
- Vor EIP-4844: L2-Gebühren ~$0,05–0,50 (Datenverfügbarkeitskosten dominierten)
- Nach EIP-4844: L2-Gebühren ~$0,001–0,01 (Kostensenkung 10–100×)
- Base, Optimism, Arbitrum: Kosten für einfache ERC-20-Transfers <$0,01

**Bedeutung für Zahlungsverkehr:**
Mit <$0,01 pro Transaktion sind L2-Zahlungen preislich mit klassischen Kartentransaktionen
vergleichbar und für Micropayments und internationale Transfers praktisch.

### L2 für Zahlungsverkehr in der Praxis

**USDC auf Base (Circle + Coinbase):**
Circle hat USDC als nativen Token auf Base deployt. Coinbase-Kunden können USDC direkt auf
Base halten und senden — ohne ETH als Gas (via Smart Account + Paymaster). Für internationale
Remittances: Coinbase → Base → Empfänger in Minuten, <$0,01.

**Cross-Chain Token Protocol (CCTP, Circle):**
Circle's CCTP ermöglicht natives Burning/Minting von USDC zwischen 15+ Chains (Ethereum, Base,
Arbitrum, Polygon, Solana, Avalanche). Kein Bridge-Risiko: echter Burn & Mint-Mechanismus.
Standard für institutionelle Cross-Chain-USDC-Transfers.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant User as Nutzer (Base L2)
    participant Sequencer as Base Sequencer (Coinbase)
    participant L1Contract as Ethereum L1 Contract
    participant Ethereum as Ethereum Mainnet

    User->>Sequencer: USDC Transfer (10 USDC an Bob)
    Sequencer->>Sequencer: Transaktion in Batch aufnehmen (500+ Txs)
    Sequencer->>L1Contract: Blob-Daten posten (EIP-4844 Blob Tx)
    Sequencer->>L1Contract: State Root updaten
    L1Contract->>Ethereum: State Root on-chain (mit ~2 Min. Delay)
    Note over User: Nutzer sieht sofortigen L2-State-Update
    Note over L1Contract: Fraud Proof Window: 7 Tage (Optimistic)
    Note over User: Kosten: <$0,01 für USDC Transfer
```

## Häufige Missverständnisse

**Missverständnis 1: „Polygon ist eine Ethereum Layer-2."**
Richtigstellung: Polygon PoS (die meistgenutzte Polygon-Chain) ist eine **Sidechain**, keine
echte L2. Sie hat einen eigenen Validator-Set und erbt NICHT die Sicherheitsgarantien von
Ethereum. Polygon zkEVM hingegen ist ein echter ZK Rollup. Diese Unterscheidung ist für
Sicherheitsbewertungen kritisch.

**Missverständnis 2: „ZK Rollups sind immer besser als Optimistic Rollups."**
Richtigstellung: ZK Rollups haben schnellere Finalität, aber höhere Proof-Generierungskosten
und -zeiten. Optimistic Rollups sind technisch einfacher und haben derzeit breitere
EVM-Kompatibilität. Für viele Zahlungsanwendungen ist der Unterschied praktisch irrelevant,
wenn Bridges Instant-Withdrawals ermöglichen.

**Missverständnis 3: „L2s sind separate Blockchains ohne Verbindung zu Ethereum."**
Richtigstellung: L2s erben die Sicherheit von Ethereum L1 durch regelmäßige State-Root-Updates
auf L1. Im schlimmsten Fall (Sequencer-Ausfall) können Nutzer Transaktionen direkt auf L1
erzwingen (Force Include). Dies ist ein fundamentaler Unterschied zu permissionless Sidechains.

## Querverweise

- Voraussetzung: [EVM & Smart Contract Payments](./evm-smart-contract-payments.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [RWA-Tokenisierung im Zahlungsverkehr](./rwa-tokenisierung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [L2Beat – Security & TVL Analysis](https://l2beat.com) | Datenplattform | ⭐⭐⭐⭐⭐ |
| [EIP-4844 – Proto-Danksharding](https://eips.ethereum.org/EIPS/eip-4844) | EIP | ⭐⭐⭐⭐⭐ |
| [Buterin – Rollup-centric Roadmap (2020)](https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [Arbitrum Technical Documentation](https://docs.arbitrum.io) | Technische Docs | ⭐⭐⭐⭐ |
| [Circle CCTP Documentation](https://developers.circle.com/stablecoins/docs/cctp-getting-started) | Technische Docs | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den Unterschied zwischen Optimistic Rollup und ZK Rollup: Wie funktioniert das
   jeweilige Sicherheitsmodell, und was bedeutet das für Withdrawal-Zeiten?
2. Was ist EIP-4844 (Proto-Danksharding), und welchen konkreten Einfluss hatte es auf die
   Transaktionskosten auf Layer-2-Netzwerken?
3. Warum ist Polygon PoS keine echte Ethereum Layer-2, und worin unterscheidet es sich von
   Polygon zkEVM hinsichtlich Sicherheitsgarantien?
4. Beschreibe das Circle Cross-Chain Transfer Protocol (CCTP): Wie unterscheidet es sich von
   einer Bridge, und warum ist der Burn & Mint-Mechanismus sicherer?
5. Welches Layer-2-Netzwerk würdest du für eine regulierte Payment-Applikation mit USDC empfehlen,
   und welche Faktoren (Betreiber, Regulierung, Kosten, Finalität) begründen deine Wahl?
