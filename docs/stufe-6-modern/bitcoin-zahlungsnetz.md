---
title: "Bitcoin als Zahlungsnetz"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Nakamoto, S. (2008): Bitcoin: A Peer-to-Peer Electronic Cash System"
  - "BaFin – Kryptowerte im Sinne des KWG und MiCA"
verwandte_themen:
  - "./lightning-network.md"
  - "./taproot-taproot-assets.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Bitcoin als Zahlungsnetz

## Lernziel

> - UTXO-Modell und Proof-of-Work als technische Grundlagen erklären.
> - Bitcoin-Base-Layer-Limitierungen für Massenzahlungen quantifizieren (TPS, Kosten, Finalität).
> - Regulatorische Einordnung unter MiCA und reale Zahlungsanwendungsfälle beschreiben.

## Einordnung

Bitcoin (2009, Satoshi Nakamoto) ist das erste dezentrale Peer-to-Peer-Zahlungsnetz. In der Praxis hat sich Bitcoin primär als Store of Value etabliert — Zahlungsfunktionen wachsen via Layer 2 (Lightning Network).

## Inhalt

### Base Layer: Skalierungslimitierungen

| Kennzahl | Bitcoin (Base) | Visa | SEPA Instant |
|---|---|---|---|
| Max. TPS | ~7 | ~24.000 | ~2.000 |
| Bestätigungszeit | 10–60 Minuten | Sofort | < 10 Sekunden |
| Kosten (Ø 2024) | $1–30 USD | ~$0,05–0,20 | €0,00–0,20 |
| Finalität | Nach 6 Bestätigungen (~60 Min.) | Nach Clearing | Nach Settlement |

**Halving:** Alle 210.000 Blöcke (~4 Jahre) halbiert sich die Block-Belohnung. Nach dem 4. Halving (April 2024): 3,125 BTC/Block. Max. Angebot: 21 Mio. BTC (~2140).

**Remittance-Use-Case:** Bitcoin/Lightning ermöglicht Transfers zu < 1 % Kosten vs. 6–10 % bei Western Union. Strike (USA) nutzt Lightning als Fiat-to-Fiat-Schiene (USA → El Salvador). Problem: Empfänger benötigen BTC→Fiat-Infrastruktur.

**El Salvador (2021):** Erstes Land mit Bitcoin als gesetzlichem Zahlungsmittel (Ley Bitcoin). Ergebnis nach 3 Jahren: begrenzte Alltagsnutzung, messbar gestiegene Remittance-Nutzung; IWF forderte 2024 Exposition zu reduzieren.

### Regulatorische Einordnung

**MiCA:** Bitcoin = sonstiger Kryptowert (Residualkategorie, kein EMT/ART). CASP-Lizenz für Verwahrung/Handel erforderlich.

**Deutschland/Steuer:** Private Veräußerungsgewinne nach > 1 Jahr Haltedauer steuerfrei (§ 23 EStG, BMF-Schreiben 2022).

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Sender as Sender (Wallet)
    participant Mempool as Mempool (P2P-Netz)
    participant Miner as Miner
    participant Receiver as Empfänger

    Sender->>Mempool: Transaktion broadcasten (UTXO signiert)
    Note over Mempool: Wartezeit je nach Fee-Priorität
    Miner->>Mempool: Transaktionen mit höchsten Fees wählen
    Miner->>Miner: PoW lösen (~10 Min.)
    Miner->>Receiver: Block broadcast (1. Bestätigung)
    Note over Receiver: 6 Bestätigungen (~60 Min.) = hohe Sicherheit
```

## Häufige Missverständnisse

**„Bitcoin ist anonym."** Bitcoin ist **pseudonym** — alle Transaktionen sind auf der Blockchain öffentlich einsehbar. UTXO-Cluster-Analyse und Exchange-KYC ermöglichen Identifikation.

**„Bitcoin ist zu langsam und zu teuer für Payments."** Auf dem Base Layer stimmt das für Micropayments. Das **Lightning Network** löst dieses Problem: Zahlungen in Millisekunden zu Bruchteilen eines Cents.

## Querverweise

- Vertiefung: [Lightning Network](./lightning-network.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Nakamoto (2008): Bitcoin Whitepaper](https://bitcoin.org/bitcoin.pdf) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [BaFin – Kryptowerte unter MiCA](https://www.bafin.de/DE/Aufsicht/FinTech/Kryptowerte/kryptowerte_node.html) | Regulierung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das UTXO-Modell: Wie unterscheidet es sich vom Account-Modell, und was bedeutet das für die Zahlungsabwicklung?
2. Warum ist Bitcoin Base Layer für Micropayments ungeeignet? Nenne konkrete Zahlen zu TPS, Kosten und Bestätigungszeiten.
3. Wie klassifiziert MiCA Bitcoin, und welche Lizenzpflichten entstehen für Bitcoin-Dienstleister?
