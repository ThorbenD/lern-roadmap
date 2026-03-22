---
title: "Bitcoin als Zahlungsnetz"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "Nakamoto, S. (2008): Bitcoin: A Peer-to-Peer Electronic Cash System"
  - "BIS Working Paper No. 765 – Beyond the doomsday economics of 'proof-of-work' in cryptocurrencies"
  - "ECB Crypto-Assets Task Force (2020): Stablecoins: Implications for Monetary Policy"
  - "El Salvador Bitcoin Law (2021) – Ley Bitcoin, Decreto 57"
  - "BaFin – Kryptowerte im Sinne des KWG und MiCA"
verwandte_themen:
  - "./lightning-network.md"
  - "./taproot-taproot-assets.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Bitcoin als Zahlungsnetz

## Lernziel

> - Die technischen Grundlagen von Bitcoin (UTXO-Modell, Proof-of-Work, Blockzeit) und ihre
>   Auswirkungen auf die Nutzbarkeit als Zahlungsnetz erklären.
> - Die Grenzen des Bitcoin-Basisprotokolls für Massenzahlungen (Throughput, Kosten, Finalität)
>   quantifizieren und mit klassischen Zahlungsinfrastrukturen vergleichen.
> - Reale Zahlungsverkehrs-Anwendungsfälle von Bitcoin (El Salvador, BTCPay, Remittances) beschreiben
>   und deren ökonomische Logik bewerten.
> - Die regulatorische Einordnung von Bitcoin als Kryptowert unter MiCA und im deutschen KWG darlegen.

## Einordnung

Bitcoin (BTC) wurde 2009 von der pseudonymen Person oder Gruppe „Satoshi Nakamoto" eingeführt und
ist das erste dezentrale, permissionless Peer-to-Peer-Zahlungsnetz ohne Zentralinstanz. Das
Whitepaper (Oktober 2008) beschreibt Bitcoin explizit als „electronic cash system for peer-to-peer
transactions" — also als Zahlungssystem. In der Praxis hat sich Bitcoin primär als „digitales Gold"
(Store of Value) etabliert, während Zahlungsfunktionen durch Layer-2-Protokolle (insbesondere das
Lightning Network) zunehmend an Bedeutung gewinnen.

Mit einer Marktkapitalisierung von über 1 Billion USD (Stand 2024) und der Zulassung von
Bitcoin-Spot-ETFs in den USA (Januar 2024, BlackRock iShares Bitcoin Trust mit >$20 Mrd. AUM
innerhalb weniger Monate) ist Bitcoin in der institutionellen Finanzwelt angekommen.

## Inhalt

### Technische Grundlagen des Bitcoin-Protokolls

**UTXO-Modell (Unspent Transaction Outputs):**
Bitcoin verwaltet kein Kontensaldo, sondern unverbrauchte Transaktionsausgaben (UTXOs). Jede
Transaktion verbraucht UTXOs als Inputs und erzeugt neue UTXOs als Outputs. Eine Zahlung ist
eine Kette kryptographisch signierter UTXO-Transfers. Dieses Modell unterscheidet sich
grundlegend vom Account-Modell (Ethereum, klassische Banken).

**Proof-of-Work (PoW) Konsens:**
Miner lösen rechenintensive SHA-256-Hashing-Probleme, um das Recht zu erhalten, den nächsten
Block zu schreiben. Die Schwierigkeit wird alle 2.016 Blöcke (~2 Wochen) angepasst, um eine
konstante Blockzeit von ~10 Minuten zu halten. Der 51%-Angriff ist theoretisch möglich, aber
ökonomisch prohibitiv teuer bei Bitcoins aktueller Hashrate (>700 EH/s, 2024).

**Halving-Zyklus:**
Alle 210.000 Blöcke (~4 Jahre) halbiert sich die Block-Belohnung. Nach dem 4. Halving (April
2024) beträgt die Reward 3,125 BTC/Block. Maximales Angebot: 21 Millionen BTC (erreicht ~2140).

**Transaktions-Throughput — die Skalierungsproblematik:**

| Kennzahl | Bitcoin (Base Layer) | Visa | SEPA Instant |
|---|---|---|---|
| Max. TPS | ~7 | ~24.000 | ~2.000 |
| Bestätigungszeit | 10–60 Minuten | Sofort | <10 Sekunden |
| Kosten (2024 Durchschnitt) | $1–30 USD | ~$0,05–0,20 | €0,00–0,20 |
| Finalität | Nach 6 Bestätigungen (~60 Min.) | Nach Clearing | Nach Settlement |
| Verfügbarkeit | 24/7/365 | 24/7/365 | 24/7/365 |

Bitcoin ist für Micropayments und Hochfrequenz-Retail-Transaktionen auf dem Base Layer **nicht
geeignet**. Layer-2-Lösungen (Lightning Network) adressieren diese Limitierung.

### Bitcoin-Zahlungsinfrastruktur in der Praxis

**BTCPay Server:**
Open-Source, selbst-gehostete Bitcoin-Zahlungsabwicklung für Händler. Keine Gebühren an
Drittanbieter, direkte Custody. Integration mit WooCommerce, Shopify, Magento. Unterstützt
Lightning Network. Genutzt von zehntausenden Händlern weltweit.

**Strike (Jack Mallers, gegründet 2019):**
US-amerikanischer Payment-Service-Provider, der Bitcoin/Lightning als Schiene für günstige
internationale Überweisungen nutzt. Sendet Fiat-to-Fiat mit Bitcoin/Lightning als intermediäre
Schicht. Partnerschaft mit US Postal Service für Remittance-Services.

**El Salvador — Bitcoin als gesetzliches Zahlungsmittel:**
El Salvador erklärte Bitcoin im September 2021 per „Ley Bitcoin" (Decreto 57) zum gesetzlichen
Zahlungsmittel — weltweit einmalig. Staatliche Chivo-Wallet-App mit $30-Bonusanreiz für
Registrierung. Ergebnis nach 3 Jahren: begrenzte alltägliche Nutzung (hauptsächlich Remittances
von USA), aber Touristenzahlen und Investitionen stiegen. IWF mahnte zur Vorsicht bezüglich
Stabilitätsrisiken, El Salvador reduzierte Bitcoin-Exposition 2024 im Rahmen von IWF-Kreditverhandlungen.

**Remittance-Use-Case:**
Bitcoin/Lightning ermöglicht Geldtransfers in Entwicklungsländer zu Kosten von <1% vs. 6–10% bei
klassischen Anbietern (Western Union, MoneyGram). Relevante Korridore: USA→Mexiko, USA→El Salvador,
UK→Nigeria. Problem: Empfänger müssen BTC in Fiat konvertieren können (Liquiditätsinfrastruktur).

### Bitcoin als institutionelles Reserve-Asset

**Bitcoin Treasury Companies:**
MicroStrategy (jetzt Strategy Inc.) hält >250.000 BTC (~$17 Mrd., Stand Feb. 2025) und hat Bitcoin
als primäres Reserve-Asset erklärt. Vorbild für andere börsennotierte Unternehmen.

**Bitcoin-ETFs (USA, Januar 2024):**
SEC genehmigte 11 Spot-Bitcoin-ETFs gleichzeitig (10. Januar 2024). Größte:
- BlackRock iShares Bitcoin Trust (IBIT): >$50 Mrd. AUM (2025)
- Fidelity Wise Origin Bitcoin Fund (FBTC): >$20 Mrd. AUM
Dies ermöglicht institutionellen Anlegern Bitcoin-Exposure ohne direkte Custody.

### Regulatorische Einordnung

**Deutschland / EU:**
Unter MiCA (EU 2023/1114) ist Bitcoin als „Crypto-Asset" der Residualkategorie eingeordnet —
nicht als E-Money Token (EMT) oder Asset-Referenced Token (ART). Für Bitcoin-Dienstleistungen
(Verwahrung, Handel) ist eine CASP-Lizenz erforderlich.

In Deutschland galt Bitcoin seit 2013 (BaFin-Schreiben) als „Rechnungseinheit" gemäß §1 KWG —
eine weltweit beachtete Einordnung. Unter MiCA supersediert die EU-Klassifikation nationale
Einordnungen schrittweise (vollständige Anwendbarkeit ab Dezember 2024).

**Steuerlich (Deutschland):**
Private Veräußerungsgewinne auf Bitcoin nach >1 Jahr Haltedauer sind steuerfrei (§23 EStG,
Bestätigung durch BMF-Schreiben 2022). Bei <1 Jahr Haltedauer gilt der persönliche Einkommensteuersatz.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Sender as Sender (Wallet)
    participant Node as Bitcoin Node
    participant Mempool as Mempool (Netzwerk)
    participant Miner as Miner
    participant Receiver as Empfänger

    Sender->>Sender: UTXO auswählen, Transaktion signieren (ECDSA/Schnorr)
    Sender->>Node: Transaktion broadcasten
    Node->>Mempool: Transaktion propagieren (P2P-Netz)
    Note over Mempool: Wartezeit je nach Gebührenpriorität (RBF möglich)
    Miner->>Mempool: Transaktionen mit höchsten Fees auswählen
    Miner->>Miner: PoW-Puzzle lösen (~10 Min. Erwartungswert)
    Miner->>Node: Block broadcasten (inkl. Transaktion)
    Node->>Node: Block verifizieren, Kette verlängern
    Node-->>Receiver: 1. Bestätigung (probabilistische Finalität)
    Note over Receiver: 6 Bestätigungen (~60 Min.) = hohe Sicherheit für große Beträge
```

## Häufige Missverständnisse

**Missverständnis 1: „Bitcoin ist anonym."**
Richtigstellung: Bitcoin ist **pseudonym**. Alle Transaktionen sind öffentlich auf der Blockchain
einsehbar. UTXO-Cluster-Analyse, Exchange-KYC und Chain-Analytics-Firmen (Chainalysis, Elliptic)
ermöglichen die Identifikation von Transaktionsparteien in vielen Fällen. Nur fortgeschrittene
Techniken (CoinJoin, Wasabi Wallet) erhöhen die Privatsphäre marginal.

**Missverständnis 2: „Bitcoin ist zu langsam und zu teuer für Payments."**
Richtigstellung: Auf dem **Base Layer** stimmt dies für Micropayments und Hochfrequenz-Use-Cases.
Das **Lightning Network** löst dieses Problem: Zahlungen in Millisekunden, Kosten im Bruchteil
eines Cents. Die Kombination Base Layer + Lightning ist für viele Payment-Use-Cases konkurrenzfähig.

**Missverständnis 3: „El Salvador beweist, dass Bitcoin als Zahlungsmittel gescheitert ist."**
Richtigstellung: El Salvadors Adoption war unvollständig und politisch getrieben. Remittance-
Nutzung stieg jedoch messbar. Das Experiment zeigt echte Herausforderungen (UX, Volatilität,
Infrastruktur) — aber auch reale Nachfrage für günstige Überweisungen in Entwicklungsländern.

## Querverweise

- Vertiefung: [Lightning Network](./lightning-network.md)
- Vertiefung: [Taproot & Taproot Assets](./taproot-taproot-assets.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Blockchain-Settlement (Stellar, Ripple/XRP)](./blockchain-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Nakamoto (2008): Bitcoin Whitepaper](https://bitcoin.org/bitcoin.pdf) | Primärquelle | ⭐⭐⭐⭐⭐ |
| [BIS WP 765 – Proof-of-Work Economics](https://www.bis.org/publ/work765.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [BaFin – Kryptowerte unter MiCA](https://www.bafin.de/DE/Aufsicht/FinTech/Kryptowerte/kryptowerte_node.html) | Regulierung | ⭐⭐⭐⭐⭐ |
| [BlackRock IBIT ETF – SEC Filing](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=ibit) | SEC | ⭐⭐⭐⭐ |
| [Strike – Cross-Border Payments](https://strike.me) | Praxisbeispiel | ⭐⭐⭐ |

## Verständnisfragen

1. Erkläre das UTXO-Modell von Bitcoin und wie es sich vom Account-Modell (Ethereum, Bankkonten)
   unterscheidet. Was sind die Implikationen für die Zahlungsabwicklung?
2. Warum ist Bitcoin auf dem Base Layer für Micropayments ungeeignet? Nenne konkrete Zahlen zu
   Throughput, Kosten und Bestätigungszeiten im Vergleich zu Visa und SEPA Instant.
3. Beschreibe das El-Salvador-Experiment: Was war die gesetzliche Grundlage, welche Ziele wurden
   verfolgt, und was zeigen die Ergebnisse nach 3 Jahren?
4. Wie klassifiziert MiCA Bitcoin, und welche Lizenzpflichten ergeben sich für Unternehmen, die
   Bitcoin-Verwahrung oder -Handel anbieten wollen?
5. Welche Rolle spielen Bitcoin-Spot-ETFs (Genehmigung Januar 2024 in den USA) für die
   institutionelle Adoption, und inwiefern unterscheidet sich dies von direkter Bitcoin-Nutzung
   als Zahlungsmittel?
