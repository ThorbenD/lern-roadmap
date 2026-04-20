---
title: "Taproot & Taproot Assets"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIP 340 – Schnorr Signatures for secp256k1"
  - "BIP 341 – Taproot: SegWit version 1 spending rules"
  - "Lightning Labs – Taproot Assets Protocol Specification"
verwandte_themen:
  - "./bitcoin-zahlungsnetz.md"
  - "./lightning-network.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Taproot & Taproot Assets

## Lernziel

> - Das Taproot-Upgrade (BIP 340/341/342): Schnorr-Signaturen, MAST und Tapscript erklären.
> - Taproot Assets (Lightning Labs) von Taproot (Bitcoin Core) klar abgrenzen.
> - USDT-Stablecoin-Zahlungen über Lightning via Taproot Assets als Anwendungsfall beschreiben.

## Einordnung

**Taproot** = Bitcoin Core Soft Fork, aktiviert November 2021 (Block 709.632). Verbessert Privatsphäre, Effizienz und Skript-Flexibilität.

**Taproot Assets** (ehem. TARO) = separates Application-Layer-Protokoll von Lightning Labs, live Oktober 2023 (v0.3). Ermöglicht beliebige Token-Ausgabe auf Bitcoin/Lightning.

## Inhalt

### Taproot-Upgrade: BIPs 340/341/342

| BIP | Inhalt | Vorteil |
|---|---|---|
| 340 | **Schnorr-Signaturen** (64 Byte vs. 71–73 Byte ECDSA) | Key Aggregation (MuSig2): n-of-n-Multisig = Single-Sig on-chain; kompakter, privater |
| 341 | **MAST** (Merklized Alternative Script Trees) | Nur genutzter Skript-Pfad wird offengelegt; übrige Bedingungen bleiben geheim |
| 342 | **Tapscript** | Schnorr in Skripten; zukünftige Upgrades via OP_SUCCESSx |

### Taproot vs. Taproot Assets

| Merkmal | Taproot (BIP 340/341/342) | Taproot Assets |
|---|---|---|
| Art | Bitcoin Core Protocol-Upgrade | Separates Application-Layer-Protokoll |
| Entwickler | Bitcoin Core Contributors | Lightning Labs |
| Aktivierung | November 2021 | Oktober 2023 (v0.3) |
| Funktion | Schnorr, MAST, Tapscript | Asset-Ausgabe auf Bitcoin/Lightning |
| Teil des Bitcoin-Konsens | Ja | Nein |

**Taproot Assets Mechanismus:** Asset-Metadaten werden als Sparse Merkle Tree in Taproot-Outputs committet — für Blockchain-Beobachter unsichtbar. **Universe-Server** (öffentlicher Index) speichert Ausstellungs- und Transferbeweise.

**USDT auf Lightning (Sept. 2023):** Tether kündigte USDT via Taproot Assets auf LN an — USD-Stablecoin-Zahlungen in < 500 ms, < $0,001 Gebühr, ohne BTC-Volatilität für Endnutzer.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Issuer as Emittent (Tether)
    participant Universe as Universe-Server
    participant Alice as Alice (Wallet)
    participant Lightning as Lightning Network
    participant Bob as Bob (Empfänger)

    Issuer->>Bitcoin: Asset-Genesis-Tx (USDT-Commitment)
    Issuer->>Universe: Ausstellungsbeweis registrieren
    Alice->>Lightning: Taproot-Assets-Kanal öffnen (USDT)
    Alice->>Lightning: USDT-Zahlung via HTLC
    Lightning->>Bob: USDT empfangen (ms, <$0,001)
    Bob->>Universe: Empfangsbeweis verifizieren
```

## Häufige Missverständnisse

**„Taproot und Taproot Assets sind dasselbe."** Taproot ist ein Bitcoin-Konsens-Upgrade (Soft Fork). Taproot Assets ist ein separates Protokoll von Lightning Labs — kein Teil des Bitcoin-Konsenses.

**„Nur Stablecoins können als Taproot Assets ausgegeben werden."** Das Protokoll unterstützt beliebige Fungible und Non-Fungible Assets: Aktien, Anleihen (RWA), Edelmetalle, NFTs.

## Querverweise

- Voraussetzung: [Bitcoin als Zahlungsnetz](./bitcoin-zahlungsnetz.md)
- Voraussetzung: [Lightning Network](./lightning-network.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIP 341 – Taproot](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki) | Bitcoin BIP | ⭐⭐⭐⭐⭐ |
| [Taproot Assets Protocol (GitHub)](https://github.com/lightninglabs/taproot-assets) | Protokollspezifikation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre BIPs 340/341/342: Was verbessert Schnorr gegenüber ECDSA, und was ist MAST?
2. Wie werden Assets im Taproot-Assets-Protokoll auf Bitcoin repräsentiert, und welche Rolle spielt der Universe-Server?
3. Wie ermöglicht Taproot Assets USD-Stablecoin-Zahlungen über Lightning ohne BTC-Volatilität für den Endnutzer?
