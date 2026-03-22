---
title: "Taproot & Taproot Assets"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "BIP 340 – Schnorr Signatures for secp256k1 (Wuille et al.)"
  - "BIP 341 – Taproot: SegWit version 1 spending rules"
  - "BIP 342 – Validation of Tapscript Scripts"
  - "Lightning Labs – Taproot Assets Protocol Specification"
  - "Rosenfeld, M. (2012): Overview of Colored Coins"
verwandte_themen:
  - "./bitcoin-zahlungsnetz.md"
  - "./lightning-network.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Taproot & Taproot Assets

## Lernziel

> - Das Taproot-Upgrade (BIP 340/341/342) technisch erklären: Schnorr-Signaturen, MAST und
>   Tapscript — und deren Vorteile gegenüber dem Legacy-Bitcoin-Protokoll benennen.
> - Das Taproot-Assets-Protokoll (ehemals TARO) von Lightning Labs beschreiben: Wie werden
>   Assets auf Bitcoin repräsentiert, transferiert und über Lightning geroutet?
> - Den Unterschied zwischen dem Taproot-Bitcoin-Upgrade und dem Taproot-Assets-Application-Layer
>   klar kommunizieren und häufige Verwechslungen vermeiden.
> - Konkrete Anwendungsfälle (USD-Stablecoins auf Lightning, RWA auf Bitcoin) benennen und
>   deren Relevanz für den Zahlungsverkehr einschätzen.

## Einordnung

Taproot ist das bedeutendste Bitcoin-Protokoll-Upgrade seit SegWit (2017). Es wurde am
14. November 2021 bei Block 709.632 aktiviert und bündelt drei eng verknüpfte Bitcoin
Improvement Proposals (BIPs 340, 341, 342). Taproot verbessert Privatsphäre, Effizienz und
Flexibilität von Bitcoin-Skripten, ohne das Sicherheitsmodell zu verändern.

Taproot Assets (früher „TARO" — Taproot Asset Representation Overlay) ist ein darauf aufbauendes
Protokoll von Lightning Labs, das die Ausgabe beliebiger Assets (Stablecoins, Aktien, RWA) auf
Bitcoin ermöglicht — mit Transfer über das Lightning Network. Das Protokoll wurde im Oktober 2023
auf dem Bitcoin Mainnet live geschaltet (v0.3).

Diese beiden Konzepte werden häufig verwechselt: **Taproot** ist ein Bitcoin-Core-Protokoll-Upgrade;
**Taproot Assets** ist ein separates Application-Layer-Protokoll, das Taproot nutzt.

## Inhalt

### Taproot-Upgrade: BIPs 340, 341, 342

**BIP 340 — Schnorr-Signaturen:**
Bitcoin nutzte seit Satoshi ECDSA (Elliptic Curve Digital Signature Algorithm). Schnorr-Signaturen
(von Claus-Peter Schnorr, 1989) bieten mehrere Vorteile:

- **Linearität / Key Aggregation:** Mehrere Signaturen können zu einer einzigen kombiniert werden
  (MuSig2-Protokoll). Ein n-of-n-Multisig sieht on-chain wie eine einfache Single-Sig-Transaktion
  aus — kompakter, günstiger, privater.
- **Batch Verification:** Mehrere Schnorr-Signaturen können gleichzeitig verifiziert werden, was
  die Knotenperformance verbessert.
- **Kleinere Signaturgröße:** 64 Bytes vs. 71–73 Bytes (ECDSA) — Kosteneinsparung.

**BIP 341 — Taproot (SegWit Version 1):**
Taproot führt ein neues Script-Commitment-Schema ein: **MAST (Merklized Alternative Script Trees)**.

Anstatt alle möglichen Ausgabebedingungen im Script offenzulegen, werden sie in einem Merkle-Baum
committet. Bei der Ausgabe muss nur der tatsächlich genutzte Pfad (Leaf) mit Merkle-Proof
offengelegt werden — alle anderen Pfade bleiben geheim.

Beispiel: Ein 2-of-3-Multisig mit einem zusätzlichen Zeitschloss-Fallback-Pfad. Wenn der
normale Pfad genutzt wird, sieht die Transaktion on-chain aus wie eine Standard-Keypfad-Ausgabe.
Nur im Streitfall (Zeitschloss) würde der Fallback-Pfad sichtbar.

**BIP 342 — Tapscript:**
Überarbeitetes Script-Validierungssystem, das Schnorr-Signaturen in Skripten ermöglicht und
zukünftige Upgrades (via OP_SUCCESSx) vereinfacht.

### Taproot Assets (ehemals TARO)

**Grundprinzip:**
Taproot Assets ermöglicht die Ausgabe beliebiger Tokens (Fungible Assets wie Stablecoins, aber
auch Non-Fungible Assets) auf Bitcoin, indem Asset-Informationen als Commitment in
Taproot-Outputs gespeichert werden.

Technisch: Der Taproot-Output (x-only-Public-Key) wird mit einem Sparse Merkle Tree (SMT)
ergänzt, der die Asset-Informationen enthält. On-chain sieht die Transaktion aus wie eine
normale Bitcoin-Transaktion — die Asset-Metadaten sind für Beobachter nicht sichtbar.

**Universe — Asset-Index:**
Ein „Universe" ist ein öffentlicher Index-Server (vergleichbar einem Blockchain-Explorer für
Taproot Assets), der Ausstellungs- und Transferbeweise für Assets speichert und verifiziert.
Jeder kann einen Universe-Server betreiben; Lightning Labs betreibt den primären öffentlichen
Universe (universe.lightning.finance).

**Transfer über Lightning Network:**
Assets können nicht nur on-chain, sondern auch über das Lightning Network transferiert werden.
Dafür werden HTLC-basierte Zahlungskanäle für Taproot-Assets-Kanäle genutzt. Der Routing-Knoten
muss kein Taproot-Asset-Knoten sein — normale Lightning-Knoten können als Liquiditätsschicht
dienen, solange die End-to-End-Kanalpartner dasselbe Asset handeln.

**Konkrete Implementierung — Tether USDT auf Lightning:**
Im September 2023 kündigte Tether an, USDT über das Taproot-Assets-Protokoll auf dem Lightning
Network auszugeben. Dies ermöglicht USD-Stablecoin-Zahlungen mit Lightning-Geschwindigkeit
(<500ms) und Lightning-Kosten (<1 Sat = <$0,001) ohne BTC-Volatilität.

**Status (Stand 2025):**
- Taproot Assets v0.4+ auf Mainnet aktiv
- LND (Lightning Network Daemon) von Lightning Labs integriert native Taproot-Assets-Unterstützung
- Mehrere Wallets (Mutiny, Alby) in Integration

### Vergleich: Taproot vs. Taproot Assets

| Merkmal | Taproot (BIP 340/341/342) | Taproot Assets |
|---|---|---|
| Art | Bitcoin Core Protocol Upgrade | Separates Application-Layer-Protokoll |
| Aktivierung | November 2021 (Block 709.632) | Oktober 2023 (Mainnet v0.3) |
| Entwickler | Bitcoin Core Contributors | Lightning Labs |
| Funktion | Schnorr-Signaturen, MAST, Tapscript | Asset-Ausgabe auf Bitcoin/Lightning |
| Konsens | Teil des Bitcoin-Konsens | Nicht Teil des Bitcoin-Konsens |
| Rückwärtskompatibel | Ja (Soft Fork) | Ja (nutzt bestehende Taproot-Outputs) |

### Privatsphäre-Implikationen

Taproot verbessert die On-Chain-Privatsphäre erheblich:
- Single-Sig und Multi-Sig sehen on-chain identisch aus (bei Keypfad-Ausgabe)
- Script-Bedingungen werden nur bei tatsächlicher Nutzung offengelegt
- Taproot Assets sind für On-Chain-Beobachter nicht als solche erkennbar

Wichtig: Taproot Assets-Transfers über Lightning genießen zusätzlich Onion-Routing-Privatsphäre.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Issuer as Emittent (z.B. Tether)
    participant Universe as Universe-Server (Lightning Labs)
    participant Alice as Alice (Wallet)
    participant Lightning as Lightning Network
    participant Bob as Bob (Empfänger)

    Issuer->>Bitcoin: Asset-Genesis-Transaktion (Taproot-Output mit USDT-Commitment)
    Issuer->>Universe: Asset-Ausstellungsbeweis registrieren
    Alice->>Universe: Asset-Nachweis & Balance abrufen
    Alice->>Lightning: Taproot-Assets-Kanal öffnen (USDT-denominiert)
    Alice->>Lightning: Lightning-Invoice von Bob anfordern
    Alice->>Lightning: USDT-Zahlung via HTLC (über LN-Kanäle)
    Lightning->>Bob: USDT empfangen (Millisekunden, <$0,001 Gebühr)
    Bob->>Universe: Empfangsbeweis verifizieren
```

## Häufige Missverständnisse

**Missverständnis 1: „Taproot und Taproot Assets sind dasselbe."**
Richtigstellung: Taproot ist ein Bitcoin-Core-Konsens-Upgrade (Soft Fork), das 2021 aktiviert
wurde. Taproot Assets ist ein separates Protokoll von Lightning Labs, das Taproot als technische
Grundlage nutzt, aber kein Teil des Bitcoin-Konsenses ist und unabhängig von Bitcoin Core
entwickelt wird.

**Missverständnis 2: „Taproot Assets macht Ethereum überflüssig."**
Richtigstellung: Taproot Assets ermöglicht einfache Asset-Transfers auf Bitcoin/Lightning.
Ethereum's EVM ermöglicht beliebige Smart-Contract-Logik (DeFi, Complex Escrow, DAOs).
Beides sind komplementäre Technologien für unterschiedliche Anwendungsfälle.

**Missverständnis 3: „Nur Stablecoins können als Taproot Assets ausgegeben werden."**
Richtigstellung: Das Protokoll unterstützt beliebige Fungible und Non-Fungible Assets: Aktien,
Anleihen (RWA), Edelmetalle, NFTs. Stablecoins sind der naheliegendste erste Anwendungsfall,
aber das Protokoll ist generisch.

## Querverweise

- Voraussetzung: [Bitcoin als Zahlungsnetz](./bitcoin-zahlungsnetz.md)
- Voraussetzung: [Lightning Network](./lightning-network.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [RWA-Tokenisierung im Zahlungsverkehr](./rwa-tokenisierung.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIP 340 – Schnorr Signatures](https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki) | Bitcoin BIP | ⭐⭐⭐⭐⭐ |
| [BIP 341 – Taproot](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki) | Bitcoin BIP | ⭐⭐⭐⭐⭐ |
| [Taproot Assets Protocol Spec (GitHub)](https://github.com/lightninglabs/taproot-assets) | Protokollspezifikation | ⭐⭐⭐⭐⭐ |
| [Lightning Labs – Taproot Assets Announcement](https://lightning.engineering/posts/2023/10/18/taproot-assets-v0.3/) | Blog/Ankündigung | ⭐⭐⭐⭐ |
| [Bitcoin Optech – Taproot](https://bitcoinops.org/en/topics/taproot/) | Technische Erklärung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre die drei Taproot-BIPs (340, 341, 342) und ihren jeweiligen Beitrag zum Upgrade.
   Was verbessert Schnorr gegenüber ECDSA konkret?
2. Was ist MAST (Merklized Alternative Script Trees), und wie verbessert es die Privatsphäre
   von Bitcoin-Transaktionen mit komplexen Ausgabebedingungen?
3. Beschreibe das Taproot-Assets-Protokoll: Wie werden Assets auf Bitcoin repräsentiert, und
   welche Rolle spielt der Universe-Server?
4. Wie ermöglicht Taproot Assets USD-Stablecoin-Zahlungen über das Lightning Network? Welche
   technischen Komponenten sind beteiligt, und welche Rolle spielen Lightning-Routing-Knoten?
5. Worin liegt der grundlegende Unterschied zwischen Taproot (Bitcoin Core Upgrade) und
   Taproot Assets (Lightning Labs Protokoll), und warum ist diese Unterscheidung wichtig?
