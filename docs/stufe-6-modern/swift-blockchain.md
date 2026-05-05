---
title: "SWIFT & Blockchain — Interoperabilität und digitale Assets"
stufe: 6
kategorie: "Institutionelle DLT & Tokenisierung"
status: "neu"
letzte_pruefung: "2026-05-05"
quellen:
  - "SWIFT — Connecting Digital Islands: CBDC (2022)"
  - "SWIFT — Tokenised Asset Settlement Experiments (2023)"
  - "SWIFT — Digital Assets Sandbox Results (2024)"
verwandte_themen:
  - "./wholesale-cbdc-dlt.md"
  - "./tokenisierte-bankeinlagen.md"
  - "../stufe-4-international/swift-netzwerk-governance.md"
---

# SWIFT & Blockchain — Interoperabilität und digitale Assets

## Lernziel

> - SWIFTs strategische Rolle als Interoperabilitätsschicht zwischen Blockchain-Netzwerken beschreiben.
> - Das CBDC-Connector-Experiment und den Digital Assets Sandbox-Ansatz erklären.
> - Einschätzen, warum SWIFT trotz Blockchain-Boom relevant bleibt.

## Einordnung

SWIFT selbst ist kein Blockchain-Netzwerk, positioniert sich aber als **universelle Verbindungsschicht** zwischen heterogenen Netzwerken — egal ob klassisches Korrespondenzbanksystem, CBDC-Plattform oder tokenisierte Asset-Infrastruktur. Die Strategie: **„Connecting Digital Islands"**.

## Inhalt

### CBDC-Connector-Experiment (2022)

In einer Pilotphase mit über 18 Zentralbanken und Geschäftsbanken testete SWIFT einen **Connector**, der verschiedene CBDC-Plattformen (Corda, Quorum, öffentliche Chains) miteinander verbindet, ohne dass jedes Netzwerk bilaterale Integrationen aufbauen muss.

**Ergebnis:** Transaktionen zwischen unterschiedlichen CBDC-Plattformen innerhalb von Sekunden, vollständige Nachrichtenkompatibilität über vorhandene SWIFT-Infrastruktur.

### Digital Assets Sandbox (2023–2024)

| Pilotbereich | Partner | Ergebnis |
|---|---|---|
| Tokenisierte Anleihen (Settlement) | HSBC, Citi, BNP, Deutsche Bank | DVP-Settlement in < 90 s |
| FX on-chain (PvP) | 6 globale Banken | Eliminierung des Herstatt-Risikos |
| Repo-Tokenisierung | Goldman Sachs, JP Morgan | Intraday-Liquidität optimiert |

### Chainlink-Integration (CCIP)

SWIFT nutzt Chainlinks **Cross-Chain Interoperability Protocol (CCIP)** als technische Brücke zu öffentlichen Blockchains. Ein SWIFT-Nachrichtensender kann damit on-chain Transfers auslösen, ohne die eigene SWIFT-Infrastruktur zu verlassen.

### Warum SWIFT und nicht „native Blockchain"?

- **Vertrauen:** SWIFT-Netz = reguliertes, KYC/AML-geprüftes Teilnehmerverzeichnis
- **Reichweite:** 11 500+ Institutionen in 200+ Ländern bereits angebunden
- **Governance:** EZB, Fed, BIS vertrauen SWIFT als neutraler Infrastrukturanbieter
- **Compliance:** On-chain-Transaktionen ohne SWIFT-Integration erfüllen Sanktionsprüfpflichten schwerer

## Ablauf / Prozess

```mermaid
flowchart LR
    subgraph Netz A
        BankA[Bank A\nCBDC-Plattform X]
    end
    subgraph SWIFT-Connector
        Connector[SWIFT\nInteroperabilitäts-\nConnector]
    end
    subgraph Netz B
        BankB[Bank B\nCBDC-Plattform Y]
    end
    subgraph Netz C
        BankC[Bank C\nTokenisierte\nEinlage / RWA]
    end
    BankA -->|ISO 20022 / API| Connector
    Connector -->|Übersetzung + Settlement| BankB
    Connector -->|CCIP / On-chain| BankC
```

## Häufige Missverständnisse

**„SWIFT wird durch Blockchain ersetzt."** SWIFT wandelt sich zur Orchestrierungsschicht — genau wie das Internet Telefon und Post nicht ersetzte, sondern überlagerte.

**„Blockchain-Zahlungen brauchen kein SWIFT mehr."** Ohne SWIFT fehlt die regulierte Identitäts- und Sanktionsprüfschicht; reine On-Chain-Transfers genügen institutionellen Compliance-Anforderungen meist nicht.

## Querverweise

- Voraussetzung: [SWIFT Netzwerk & Governance](../stufe-4-international/swift-netzwerk-governance.md)
- Vertiefung: [Wholesale CBDC & DLT](./wholesale-cbdc-dlt.md)
- Kontext: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT CBDC Sandbox Report](https://www.swift.com/swift-resource/251776/download) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [SWIFT Digital Assets Sandbox 2024](https://www.swift.com/news-events/news/swift-advances-digital-asset-interoperability) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [Chainlink CCIP × SWIFT](https://chain.link/cross-chain) | Technische Doku | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was bedeutet „Connecting Digital Islands" konkret — welches Problem löst SWIFTs Connector-Ansatz?
2. Warum ist die SWIFT-Compliance-Schicht bei institutionellem DLT-Settlement unverzichtbar?
3. Welche Vorteile hat tokenisiertes DVP-Settlement gegenüber klassischem CLS-FX-Settlement?
