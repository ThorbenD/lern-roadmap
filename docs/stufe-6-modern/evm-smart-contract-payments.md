---
title: "EVM & Smart Contract Payments"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "Wood, G. (2014): Ethereum: A Secure Decentralised Generalised Transaction Ledger (Yellow Paper)"
  - "ERC-20 Token Standard – EIP-20 (Fabian Vogelsteller, 2015)"
  - "ERC-4337 – Account Abstraction Using Alt Mempool (Buterin et al., 2021)"
  - "Ethereum Foundation – The Merge: PoS Transition Documentation"
  - "BIS Working Paper No. 1172 – DeFi risks and the decentralisation illusion (2022)"
verwandte_themen:
  - "./layer2-skalierungsloesungen.md"
  - "./stablecoins-als-zahlungsmittel.md"
  - "./rwa-tokenisierung.md"
---

# EVM & Smart Contract Payments

## Lernziel

> - Die Ethereum Virtual Machine (EVM) als programmierbare Zahlungsinfrastruktur erklären und
>   vom UTXO-Modell von Bitcoin abgrenzen.
> - Wichtige Token-Standards (ERC-20, ERC-721, ERC-4337) und ihre Bedeutung für Zahlungsverkehr
>   beschreiben.
> - Zahlungsrelevante Smart-Contract-Muster (Escrow, Streaming, Batch Payments, Account
>   Abstraction) erklären und auf reale Anwendungsfälle anwenden.
> - Die Grenzen von Ethereum Mainnet für Massenzahlungen und die Rolle von Layer-2 bewerten.

## Einordnung

Ethereum (launched Juli 2015) führte das Konzept der Ethereum Virtual Machine (EVM) ein —
eine Turing-vollständige, dezentrale Computer-Infrastruktur, die beliebige Smart Contracts
ausführt. Während Bitcoin primär Wert überträgt, ermöglicht Ethereum **programmierbare Finanzlogik**:
bedingungsgebundene Zahlungen, automatisierte Abwicklung, DeFi-Protokolle.

Mit dem „Merge" am 15. September 2022 wechselte Ethereum von Proof-of-Work zu Proof-of-Stake,
wodurch der Energieverbrauch um >99,9% sank. Ethereum hat mit ~$300 Mrd. Marktkapitalisierung
(2024) das zweitgrößte Krypto-Netzwerk nach Bitcoin. Das EVM-Design wird von >50 anderen Chains
verwendet (Polygon, Avalanche, BSC, Base, Arbitrum).

## Inhalt

### EVM-Architektur: Account-Modell vs. UTXO

Im Gegensatz zu Bitcoins UTXO-Modell nutzt Ethereum ein **Account-Modell**:

| Merkmal | Bitcoin (UTXO) | Ethereum (Account) |
|---|---|---|
| Zustandsmodell | Unverbrauchte Outputs | Konten mit Saldo |
| Analogie | Bargeld (physische Münzen/Scheine) | Bankkonto |
| Smart Contracts | Begrenzt (Bitcoin Script) | Turing-vollständig (EVM) |
| Transaktionslogik | Input/Output-basiert | Funktionsaufruf-basiert |
| Parallelisierung | Einfacher (UTXO unabhängig) | Schwieriger (State-Abhängigkeiten) |

**Externe Konten (EOA):** Kontrolliert durch privaten Schlüssel (Wallet-Adresse).
**Contract-Konten:** Kontrolliert durch Smart-Contract-Code. Kann Ether und Token halten,
Logik ausführen, auf Events reagieren.

### Gas — Preismechanismus für Berechnungen

Jede EVM-Operation kostet Gas. Gas-Preis (gwei, 10⁻⁹ ETH) schwankt mit Netzwerkauslastung.
EIP-1559 (August 2021) führte ein Zwei-Komponenten-Modell ein:
- **Base Fee:** Algorithmisch gesetzt, wird verbrannt (deflationary)
- **Priority Fee (Tip):** An Validator, Anreiz für schnelle Inklusion

Transaktionskosten = (Base Fee + Tip) × Gas Used

Bei hoher Auslastung: $50–200 pro Transaktion auf Ethereum Mainnet.
Auf Layer-2 (Optimism, Arbitrum, Base): <$0,01 dank EIP-4844.

### Relevante Token-Standards

**ERC-20 (2015) — Fungible Token Standard:**
Definiert eine gemeinsame Schnittstelle für Fungible Tokens (transfer, transferFrom, approve,
allowance, balanceOf). USDC, USDT, DAI, LINK sind ERC-20-Token. Standard ist fundamental für
DeFi und stellt de-facto die Grundlage aller On-Chain-Stablecoin-Zahlungen dar.

**ERC-721 (2018) — Non-Fungible Token (NFT) Standard:**
Jedes Token ist einzigartig (tokenId). Relevant für Tokenisierung von Unique Assets (Immobilien,
Kunstwerke, Zertifikate).

**ERC-1155 (2019) — Multi-Token Standard:**
Kombiniert Fungible und Non-Fungible Tokens in einem Contract. Effizienter für Batch-Transfers.
Relevant für Trade-Finance-Tokenisierung (verschiedene Warenchargen in einem Contract).

**ERC-4337 (2023) — Account Abstraction:**
Ermöglicht Smart-Contract-Wallets ohne Änderung des Ethereum-Protokolls:
- **Gasless Transactions:** Sponsoren bezahlen Gas für Nutzer (z. B. Onboarding ohne ETH-Guthaben)
- **Session Keys:** Temporäre Berechtigungen (z. B. Spiele-Transaktionen ohne ständige Bestätigung)
- **Social Recovery:** Wallet-Wiederherstellung über vertrauenswürdige Kontakte
- **Batch Transactions:** Mehrere Aktionen in einer Transaktion
Relevant für Payment-Apps: Nutzer müssen kein ETH für Gas halten — App übernimmt Gas.

**ERC-3643 (T-REX) — Permissioned Token Standard:**
Token mit eingebetteten Compliance-Regeln: Transfer-Whitelist (nur KYC-verifizierte Adressen),
automatische Compliance-Checks. Standard für Security Tokens und Regulated Assets. Genutzt von
Tokeny Solutions für institutionelle Emissionen.

### Zahlungsrelevante Smart-Contract-Muster

**Escrow-Contract:**
Bedingte Zahlung: Zahlung wird im Smart Contract gesperrt und erst bei Erfüllung einer Bedingung
(Oracle-Bestätigung, Zeitablauf, Counterparty-Signatur) freigegeben. Eliminiert Vertrauensbedarf
gegenüber Treuhänder. Anwendung: Trade Finance, Immobilientransaktionen.

**Streaming Payments (Superfluid Protocol):**
Echtzeit-Geldfluss: Zahlung fließt pro Sekunde (oder Block) an Empfänger. Kein Batch, kein
Overdue — kontinuierlicher Strom. Anwendung: Gehaltsauszahlung pro Sekunde, DeFi-Yield-Streaming.
Superfluid (>$10 Mrd. Streamvolumen 2024) ist führendes Protokoll.

**Batch Payments:**
Ein einziger Smart-Contract-Aufruf verteilt Zahlungen an N Empfänger. Gnosis Safe, Disperse.app.
Relevant für: Payroll, Airdrop, Lieferantenzahlungen. Kostenersparnis: N×Einzeltransaktionskosten
→ 1×Batch-Transaktionskosten.

**Payment Channels (State Channels):**
Bidirektionale Off-Chain-Zahlungskanäle mit On-Chain-Settlement (analog Lightning für Bitcoin).
Raiden Network für Ethereum — weniger verbreitet als Lightning, da Ethereum-L2 ähnliche Vorteile
bieten.

### Institutionelle EVM-Nutzung

**JPMorgan Quorum → ConsenSys Quorum (Besu):**
JPMorgan entwickelte Quorum — eine permissioned EVM-Blockchain für institutionelles Settlement.
Wurde zu ConsenSys Quorum (Open Source, Hyperledger Besu). Genutzt für Repo-Settlement,
Collateral-Management auf JPMorgan Onyx.

**Hyperledger Besu:**
Enterprise-Grade EVM-Implementierung der Linux Foundation. Unterstützt private/permissioned
Netzwerke mit EVM-Kompatibilität. QBFT (Quorum Byzantine Fault Tolerance) als Konsensprotokoll.
Genutzt von DEKA (Deutsche Kreditwirtschaft) für DLT-Piloten.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Buyer as Käufer (EOA)
    participant EscrowContract as Escrow Smart Contract
    participant Oracle as Chainlink Oracle
    participant Seller as Verkäufer (EOA)

    Buyer->>EscrowContract: deposit(100 USDC) + Bedingung: Lieferbestätigung
    EscrowContract->>EscrowContract: 100 USDC gesperrt (locked)
    Note over EscrowContract: Smart Contract wartet auf Oracle-Bestätigung
    Oracle->>EscrowContract: confirm(deliveryProof) – Lieferung bestätigt
    EscrowContract->>Seller: transfer(100 USDC) – automatisch
    EscrowContract->>Buyer: Event: EscrowReleased emittiert
    Note over Buyer,Seller: Keine Treuhänder nötig, vollständig automatisiert
```

## Häufige Missverständnisse

**Missverständnis 1: „Smart Contracts sind unveränderlich und damit immer sicher."**
Richtigstellung: Smart Contracts sind unveränderlich — Bugs auch. Die DAO-Hack (2016, $60 Mio.
gestohlen) und Poly Network Hack (2021, $611 Mio. gestohlen) zeigen: Code-Fehler in Smart
Contracts können katastrophale Konsequenzen haben. Audits (Trail of Bits, OpenZeppelin) sind
Standard, schließen aber keine Sicherheitsgarantie ein. Upgradeable Proxies ermöglichen Upgrades,
aber auf Kosten der echten Unveränderlichkeit.

**Missverständnis 2: „ERC-20-Transfers sind anonym."**
Richtigstellung: Alle Ethereum-Transaktionen sind auf der öffentlichen Blockchain einsehbar.
Absender-/Empfänger-Adressen, Beträge und Zeitpunkte sind permanent öffentlich nachvollziehbar.
Chain-Analytics-Firmen (Chainalysis, TRM Labs) verknüpfen Adressen mit Identitäten über
Exchange-KYC-Daten.

**Missverständnis 3: „Ethereum ist zu teuer für Zahlungen."**
Richtigstellung: Ethereum Mainnet ist mit $10–100/Transaktion zu teuer für Retail-Payments.
Layer-2-Netzwerke (Base, Arbitrum, Optimism, zkSync) bieten EVM-Kompatibilität bei Kosten von
<$0,01 — vollständig praktisch für Massenzahlungen seit EIP-4844 (März 2024).

## Querverweise

- Vertiefung: [Layer-2 Skalierungslösungen](./layer2-skalierungsloesungen.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [RWA-Tokenisierung im Zahlungsverkehr](./rwa-tokenisierung.md)
- Verwandte Themen: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Ethereum Yellow Paper (Wood, 2014)](https://ethereum.github.io/yellowpaper/paper.pdf) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [ERC-20 Standard – EIP-20](https://eips.ethereum.org/EIPS/eip-20) | EIP | ⭐⭐⭐⭐⭐ |
| [ERC-4337 – Account Abstraction](https://eips.ethereum.org/EIPS/eip-4337) | EIP | ⭐⭐⭐⭐⭐ |
| [BIS WP 1172 – DeFi Risks (2022)](https://www.bis.org/publ/work1172.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [Ethereum Foundation – The Merge](https://ethereum.org/en/upgrades/merge/) | Offiz. Dokumentation | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den Unterschied zwischen dem UTXO-Modell (Bitcoin) und dem Account-Modell (Ethereum).
   Welche Implikationen hat das Account-Modell für Smart-Contract-Zahlungen?
2. Was versteht man unter Gas in Ethereum, und wie hat EIP-1559 den Gebührenmechanismus verändert?
   Warum ist Gas ein wichtiges Konzept für Zahlungsanwendungen?
3. Beschreibe ERC-4337 (Account Abstraction): Welche Probleme löst es, und welche Möglichkeiten
   entstehen für Payment-Apps, die keine Krypto-nativen Nutzer ansprechen wollen?
4. Wie funktioniert ein Escrow-Smart-Contract, und welche Vorteile bietet er gegenüber einem
   klassischen Treuhänder in einer Handelstransaktion?
5. Warum ist Ethereum Mainnet für Retail-Payments ungeeignet, und welche technische Entwicklung
   (EIP-4844, Layer-2) verändert diese Einschätzung?
