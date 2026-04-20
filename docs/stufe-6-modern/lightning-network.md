---
title: "Lightning Network (Layer-2 Zahlungskanäle)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Poon, J. & Dryja, T. (2016): The Bitcoin Lightning Network"
  - "Lightning Labs – Lightning Network Specifications (BOLTs)"
verwandte_themen:
  - "./bitcoin-zahlungsnetz.md"
  - "./taproot-taproot-assets.md"
---

# Lightning Network (Layer-2 Zahlungskanäle)

## Lernziel

> - Payment Channels, HTLCs und Onion Routing erklären und von Bitcoin-Basistransaktionen abgrenzen.
> - Liquiditätsproblem und Routing-Fehlschläge als Limitierungen benennen.
> - Reale Anwendungsfälle (Micropayments, Remittances) und wichtige Implementierungen beschreiben.

## Einordnung

Lightning Network (LN, 2018 Mainnet, Poon/Dryja 2016) ermöglicht Off-Chain-Zahlungen in Millisekunden zu Bruchteil-Cent-Kosten. Kapazität 2024: > 5.000 BTC (~$300 Mio.) in ~50.000–65.000 Kanälen.

## Inhalt

### Kanalstruktur und HTLC

**Kanallebenszyklus:** 1) On-Chain Funding (2-of-2-Multisig); 2) beliebig viele Off-Chain-Zahlungen (signierte Commitment-Transaktionen, nicht auf Blockchain); 3) On-Chain Closing. **Revocation Keys** verhindern Betrug durch ältere Kanalzustände.

**HTLC (Hash Time-Locked Contract):** Atomares Routing über mehrere Kanäle — Zahlung wird nur freigegeben, wenn Empfänger geheimen Wert R zum Hash H vorlegt. Kein Betrugsrisiko: Entweder alle Hops erfolgreich oder keiner.

**Onion Routing (Sphinx):** Jeder Routing-Knoten kennt nur Vor- und Nachfolger — vollständige Route bleibt privat.

### Netzwerk-Kennzahlen (2024)

| Kennzahl | Wert |
|---|---|
| Aktive Kanäle | ~50.000–65.000 |
| Netzwerkkapazität | ~5.000 BTC |
| Routing-Gebühren | 1–50 ppm (parts per million) |
| Zahlungszeit | 100–500 Millisekunden |

### Implementierungen

| Impl. | Entwickler | Sprache | Besonderheit |
|---|---|---|---|
| LND | Lightning Labs | Go | Marktführer, Taproot-Assets-Integration |
| CLN | Blockstream | C | Schlanker, plug-in-basiert |
| Eclair | ACINQ | Scala | Basis für Phoenix Wallet (mobil) |
| LDK | Spiral (Block) | Rust | SDK für Wallet-Entwickler |

**Remittance:** Strike (USA) nutzt Lightning als Schiene — USD → BTC (LN) → lokale Währung. Kosten < 0,1 % vs. 5–8 % bei Western Union. **Taproot Assets** ermöglicht USDT-Zahlungen über LN — ohne BTC-Volatilität für Endnutzer.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Alice as Alice (Zahler)
    participant Carol as Carol (Routing-Knoten)
    participant Bob as Bob (Empfänger)

    Bob->>Alice: Invoice (Betrag + Hash H)
    Alice->>Carol: HTLC: 10.000 sat, wenn R (Timeout: 40 Blöcke)
    Carol->>Bob: HTLC: 10.000 sat, wenn R (Timeout: 20 Blöcke)
    Bob->>Carol: R vorlegen → einlösen
    Carol->>Alice: R vorlegen → einlösen
    Note over Alice,Bob: Atomar, ~200ms, keine On-Chain-Tx
```

## Häufige Missverständnisse

**„Lightning-Zahlungen sind nicht sicher, weil off-chain."** Sicherheit basiert auf kryptographischen HTLCs und ökonomischen Anreizen (Revocation Keys). Das Sicherheitsmodell ist gut analysiert, unterscheidet sich aber von On-Chain.

**„Lightning funktioniert nicht für große Beträge."** Multi-Path Payments (MPP) teilen Zahlungen auf mehrere Routen auf und verbessern die Erfolgsrate erheblich.

## Querverweise

- Voraussetzung: [Bitcoin als Zahlungsnetz](./bitcoin-zahlungsnetz.md)
- Vertiefung: [Taproot & Taproot Assets](./taproot-taproot-assets.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Poon & Dryja (2016): Lightning Whitepaper](https://lightning.network/lightning-network-paper.pdf) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [BOLT Specifications (GitHub)](https://github.com/lightning/bolts) | Technische Spezifikation | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre Payment Channels: Wie werden Kanäle geöffnet, wie finden Off-Chain-Zahlungen statt, wie wird geschlossen?
2. Was ist ein HTLC, und wie ermöglicht es atomare Zahlungen über mehrere Kanäle ohne Betrugsrisiko?
3. Welche Limitierungen hat Lightning in der Praxis, und wie adressieren MPP das Routing-Problem?
