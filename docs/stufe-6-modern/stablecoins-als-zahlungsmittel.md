---
title: "Stablecoins als Zahlungsmittel"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS Working Paper No. 905 – Stablecoins: Risks, Potential and Regulation"
  - "MiCA – Markets in Crypto-Assets Regulation (EU 2023/1114)"
verwandte_themen:
  - "./digitaler-euro-cbdc.md"
  - "./blockchain-settlement.md"
  - "./iso20022-vollmigration.md"
---

# Stablecoins als Zahlungsmittel

## Lernziel

> - Drei Stablecoin-Typen (fiat-besichert, krypto-besichert, algorithmisch) und deren Stabilitätsmechanismen unterscheiden.
> - MiCA-Klassifikation (EMT vs. ART) auf bekannte Stablecoins anwenden.
> - Stablecoin-Settlement mit SWIFT-Überweisung vergleichen.

## Einordnung

Stablecoins binden Krypto-Assets an einen stabilen Referenzwert (typisch USD/EUR). Gesamtmarktwert > 150 Mrd. USD (2024). MiCA (EU 2023/1114) schafft erstmals umfassenden Regulierungsrahmen.

## Inhalt

### Drei Stablecoin-Typen

| Typ | Mechanismus | Beispiel | Risiko |
|---|---|---|---|
| Fiat-besichert | Reserven in Fiat/Staatsanleihen | USDC (Circle), USDT (Tether) | Reserventransparenz |
| Krypto-besichert | Überbesicherung durch ETH/andere | DAI (MakerDAO, 150 % Ratio) | Liquidationsrisiko |
| Algorithmisch | Seigniorage / Burn-Mint | Terra/LUNA (kollabiert 2022) | **Depegging-Risiko** |

**Terra/LUNA-Kollaps (Mai 2022):** Binnen 72 Stunden von 18 Mrd. USD → nahezu null. Vertrauensverlust in den Mechanismus löste Todesspirale aus.

### SWIFT vs. Stablecoin-Settlement

| Merkmal | SWIFT MT/MX | Stablecoin On-Chain |
|---|---|---|
| Settlement-Zeit | T+1 bis T+3 | Sekunden bis Minuten |
| Kosten (international) | 25–50 USD | < 1 USD (L2) bis 5 USD (Ethereum) |
| Verfügbarkeit | Bankgeschäftszeiten | 24/7/365 |
| Regulierung | Vollständig | Im Aufbau (MiCA, FATF Travel Rule) |

**MiCA-Klassifikation:** USDC/EURC als **EMT** (E-Money Token, einzelne FIAT-Währung) → E-Geld-Institut-Lizenz erforderlich. USDT ohne EU-Zulassung ab Juli 2024 nicht mehr auf regulierten EU-Börsen handelbar.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant SenderCo as Unternehmen A (DE)
    participant CircleA as Circle API (Sender)
    participant Blockchain as Ethereum
    participant CircleB as Circle API (Empfänger)
    participant ReceiverCo as Unternehmen B (SG)

    SenderCo->>CircleA: Mint 100.000 USDC gegen EUR
    CircleA->>Blockchain: On-Chain Transfer → Wallet B
    Blockchain->>Blockchain: Block-Confirmation (~12–60 Sek.)
    CircleB->>ReceiverCo: Burn USDC → USD-Auszahlung
```

## Häufige Missverständnisse

**„Alle Stablecoins sind gleich sicher."** Die Stabilität hängt vom Mechanismus und Reservenqualität ab. Algorithmische Stablecoins (Terra/LUNA) zeigen existenzielles Depegging-Risiko; bei fiat-besicherten ist Reserventransparenz entscheidend.

**„Stablecoins umgehen AML/KYC."** FATF Travel Rule gilt auch für Stablecoin-Transfers zwischen VASPs. Blockchain-Forensik (Chainalysis, Elliptic) ermöglicht Rückverfolgung.

## Querverweise

- Vertiefung: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)
- Verwandte Themen: [Blockchain Settlement](./blockchain-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS WP 905 – Stablecoins](https://www.bis.org/publ/work905.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [MiCA – EU 2023/1114](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023R1114) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre die drei Stablecoin-Typen und ihre Stabilitätsmechanismen. Was zeigte der Terra/LUNA-Kollaps?
2. Wie klassifiziert MiCA Stablecoins, und welche Anforderungen gelten für EMT vs. ART?
3. Vergleiche einen USDC-Transfer mit einer SWIFT-Überweisung hinsichtlich Kosten, Geschwindigkeit und Regulierungsgrad.
