---
title: "Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "JPMorgan – Onyx by J.P. Morgan: Digital Assets and Blockchain Solutions"
  - "New York Innovation Center (NYIC) – Project Cedar Phase II × Ubin+ (2023)"
  - "BIS – Project Agora: Enhancing cross-border payments using tokenised central bank money and deposits (2024)"
  - "Regulated Liability Network (RLN) – Proof of Concept Report (NYIC, 2022)"
  - "Deutsche Bundesbank – Eurosystem Exploratory Work on DLT Settlement (2024)"
verwandte_themen:
  - "./wholesale-cbdc-dlt.md"
  - "./rwa-tokenisierung.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# Tokenisierte Bankeinlagen (JPMorgan Onyx, RLN)

## Lernziel

> - Den Unterschied zwischen tokenisierten Bankeinlagen, Stablecoins und CBDCs präzise erklären
>   und die unterschiedlichen Emittenten und rechtlichen Strukturen vergleichen.
> - JPMorgan Onyx als führendes Praxisbeispiel beschreiben: JPM Coin, Onyx Digital Assets,
>   Repo-Settlement und Collateral-Management auf Blockchain.
> - Das Konzept des Regulated Liability Network (RLN) und Project Agora erklären: Wie können
>   tokenisierte Bankeinlagen und Zentralbankgeld auf einem gemeinsamen Ledger koexistieren?
> - Die Implikationen tokenisierter Einlagen für Liquiditätsmanagement und Zahlungsverkehr in
>   der Bankenwelt analysieren.

## Einordnung

Tokenisierte Bankeinlagen sind digitale Repräsentationen von Geschäftsbankeinlagen auf einer
Distributed Ledger Technology (DLT) Infrastruktur. Sie unterscheiden sich fundamental von
Stablecoins: Während ein Stablecoin eine Verbindlichkeit des Stablecoin-Emittenten (z. B. Circle
für USDC) darstellt, ist eine tokenisierte Bankeinlage eine Verbindlichkeit der Emissionsbank
(z. B. JPMorgan) — identisch wie ein klassisches Bankguthaben, nur in tokenisierter Form.

Diese Unterscheidung ist rechtlich und regulatorisch fundamental: Tokenisierte Einlagen unterliegen
der Einlagensicherung (bis €100.000 in der EU), Bank-Kapitalanforderungen und Bankenregulierung —
sie sind reguliertes Bankgeld, kein Krypto-Asset. Dies macht sie für institutionelle Banken
erheblich attraktiver als nicht-regulierte Stablecoins.

## Inhalt

### Drei-Typen-Vergleich: Stablecoin vs. Tokenisierte Einlage vs. CBDC

| Merkmal | Stablecoin (USDC) | Tokenisierte Bankeinlage (JPM Coin) | Wholesale CBDC |
|---|---|---|---|
| Emittent | Circle (non-bank) | JPMorgan (Geschäftsbank) | Zentralbank (Fed, EZB) |
| Rechtliche Natur | E-Money (MiCA) | Bankeinlage (Bankrecht) | Zentralbankgeld |
| Einlagensicherung | Nein | Ja (bis €100.000) | Nicht anwendbar |
| Banklizenz erforderlich | Ja (unter MiCA) | Ja (Vollbank) | N/A |
| Kontrahentenrisiko | Circle-Kreditrisiko | Bank-Kreditrisiko | Kein (Zentralbank) |
| Regulierung | MiCA, E-Geld-RL | KWG, CRR, Banken-RL | Zentralbankrecht |
| Aktueller Einsatz | Breit (DeFi, B2B) | Institutionell (intern) | Pilotprojekte |

### JPMorgan Onyx — Marktführer in tokenisierten Bankeinlagen

**JPM Coin (seit 2019):**
JPM Coin ist ein tokenisiertes Dollar-Bankguthaben für institutionelle JPMorgan-Kunden (keine
Privatpersonen). Es ermöglicht die sofortige 24/7-Übertragung von USD zwischen JPMorgan-Konten —
unabhängig von SWIFT-Geschäftszeiten und Nostro-Vostro-Konten-Logistik.

Prozess: Institutional Client hinterlegt USD → erhält äquivalente JPM Coins → Transfer zu anderem
JPM-Kunden → JPM Coins werden zurückgetauscht in USD. Die Abwicklung erfolgt intern auf JPMorgans
privater Blockchain (Quorum, jetzt Hyperledger Besu-basiert).

Volumen: JPMorgan verarbeitet >$1 Mrd./Tag über JPM Coin (Stand 2024). Kunden: Große
Konzerne (Siemens, andere Fortune-500-Unternehmen) für Treasury-Operationen.

**Onyx Digital Assets — Repo & Collateral:**
Über JPM Coin hinaus hat JPMorgan die Onyx-Plattform für DLT-basiertes:
- **Intraday Repo:** Kurzfristige besicherte Kreditvergabe (Minuten statt Stunden/Tage).
  JPMorgan und Goldman Sachs führten 2020 den ersten Blockchain-Intraday-Repo durch.
- **Collateral Settlement:** Bewegung von Wertpapier-Collateral zwischen Gegenparteien in
  Minuten. Traditionell: Settlement T+1 oder T+2. On-Chain: Minuten, 24/7.
- **Project Guardian (Singapur MAS):** JPMorgan, DBS Bank und SBI Digital Asset Holdings
  führten 2022 institutionelle DeFi-Trades (FX, Staatsanleihen) auf einer modifizierten
  Ethereum-Chain durch. Erste regulatorische genehmigte institutionelle DeFi-Transaktion.

**HSBC Orion:**
HSBC lancierte 2023 die Orion-Plattform für Digital Asset Issuance: Tokenisierte Goldanleihen,
strukturierte Produkte. November 2023: Erste tokenisierte Goldanleihe ($30 Mio.) für Investoren
in Hongkong.

**Citi Token Services (2023):**
Citi lancierte Token Services für grenzüberschreitende Zahlungen und Trade Finance.
Pilotiert mit Maersk (Dänemark): Tokenisierte Trade-Finance-Transaktionen für Seetransporte.
Konzept: Smart Contracts lösen automatisch Zahlungen aus, wenn Lieferbedingungen erfüllt.

**Deutsche Bank, DZ Bank, Commerzbank:**
Mehrere deutsche Großbanken pilotieren tokenisierte Einlagen im Rahmen des Eurosystem DLT-Trials
(Deutsche Bundesbank Trigger-Solution). DZ Bank emittierte 2023 digitale Wertpapiere auf
eigenem DLT-System (Tokenisierung von Fondsanteilen).

### Regulated Liability Network (RLN)

**Konzept (2022, New York):**
Das RLN-Konzept wurde vom New York Innovation Center (NYIC, Fed) gemeinsam mit Citigroup,
BNY Mellon, Wells Fargo, HSBC, MasterCard und anderen entwickelt. Es beschreibt ein Shared Ledger,
auf dem drei Geldtypen koexistieren:
1. **Tokenisierte Zentralbankeinlagen (Wholesale CBDC)** — Federal Reserve
2. **Tokenisierte Geschäftsbankeinlagen** — Commercial Banks
3. **Tokenisierte E-Money** — non-bank payment providers

**Vorteile des gemeinsamen Ledgers:**
- Echtes atomares DvP (Delivery vs. Payment) zwischen Banken
- 24/7-Settlement ohne Nostro-Vostro-Konten
- Reduzierter Liquiditätsbedarf durch Netting auf gemeinsamer Infrastruktur
- Interoperabilität zwischen unterschiedlichen Banken ohne bilaterale Verbindungen

**Proof of Concept (2022, NYIC):**
12-Wochen PoC demonstrierte technische Machbarkeit. Ergebnis: Positive Bewertung, aber
keine unmittelbare Produktivschaltung — regulatorische Fragen (Fed-Mandat, Bankenrecht) offen.

### Project Agora (BIS, 2024)

BIS Innovation Hub startete 2024 Project Agora mit 7 Zentralbanken:
- Bank of England, Bank of Japan, Bank of Korea, Banco de Mexico, Swiss National Bank,
  Federal Reserve Bank of New York, Banque de France (ECB-Vertreter)
- Ziel: Tokenisierte Zentralbankgeld + tokenisierte Geschäftsbankeinlagen auf einer gemeinsamen
  Plattform für grenzüberschreitende Zahlungen
- Industriepartner: >40 private Finanzinstitutionen
- Status (2024): Design-Phase

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant CorpA as Konzern A (JPM-Kunde, DE)
    participant JPM as JPMorgan Onyx
    participant SmartContract as Onyx Smart Contract
    participant CorpB as Konzern B (JPM-Kunde, US)

    CorpA->>JPM: EUR-Überweisung auf Onyx-Konto
    JPM->>SmartContract: JPM Coins minten (EUR-äquivalent)
    CorpA->>SmartContract: Transfer 1 Mio. JPM Coins → CorpB
    SmartContract->>SmartContract: Compliance-Check (KYC, AML)
    SmartContract->>CorpB: JPM Coins gutschreiben (Sekunden)
    CorpB->>JPM: JPM Coins einlösen → USD-Auszahlung
    Note over CorpA,CorpB: 24/7, sofort, kein SWIFT, keine Korrespondenzbank
```

## Häufige Missverständnisse

**Missverständnis 1: „JPM Coin ist eine Kryptowährung wie Bitcoin."**
Richtigstellung: JPM Coin ist ein tokenisiertes Bankguthaben — eine USD-Verbindlichkeit von
JPMorgan. Es ist permissioned (nur JPMorgan-Kunden), zentralisiert (JPMorgan kontrolliert die
Infrastruktur) und reguliert wie ein Bankprodukt. Es hat keinen frei handelbaren Marktwert —
1 JPM Coin = 1 USD, fest.

**Missverständnis 2: „Tokenisierte Einlagen konkurrieren mit Stablecoins um denselben Markt."**
Richtigstellung: Beide adressieren Teils unterschiedliche Märkte. Tokenisierte Einlagen sind
primär für institutionelle Interbank-Zahlungen und Treasury-Operationen. Stablecoins sind für
Retail, DeFi und grenzüberschreitende Consumer-Zahlungen. Overlap existiert bei B2B-Zahlungen,
aber regulatorische Unterschiede machen Banken tokenisierte Einlagen attraktiver.

**Missverständnis 3: „Das RLN ist bereits live."**
Richtigstellung: Das RLN ist bisher als Proof of Concept getestet worden. Eine produktive
Implementierung erfordert gesetzliche Anpassungen (z. B. ob die Fed tokenisierte Einlagen
auf ihrem Ledger halten darf), politische Entscheidungen und breite Industriekoordination.

## Querverweise

- Verwandte Themen: [Wholesale CBDC & DLT-Interbanken-Settlement](./wholesale-cbdc-dlt.md)
- Verwandte Themen: [RWA-Tokenisierung im Zahlungsverkehr](./rwa-tokenisierung.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [JPMorgan Onyx – Official Page](https://www.jpmorgan.com/onyx) | Unternehmen | ⭐⭐⭐⭐ |
| [NYIC – RLN Proof of Concept Report (2022)](https://www.newyorkfed.org/medialibrary/media/nyic/project-cedar-phase-two-report) | Fed-Bericht | ⭐⭐⭐⭐⭐ |
| [BIS – Project Agora (2024)](https://www.bis.org/about/bisih/topics/fmis/agora.htm) | BIS-Projekt | ⭐⭐⭐⭐⭐ |
| [Citi – Citi Token Services Launch](https://www.citigroup.com/global/news/2023/citi-token-services) | Pressemitteilung | ⭐⭐⭐ |
| [Deutsche Bundesbank – DLT Trigger Solution](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/digitales-geld/trigger-loesung) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den fundamentalen Unterschied zwischen einer tokenisierten Bankeinlage (JPM Coin),
   einem Stablecoin (USDC) und einer Wholesale CBDC. Wer ist jeweils Emittent, und welche
   rechtliche Natur hat der Token?
2. Beschreibe JPMorgan Onyx: Was ist JPM Coin, für welche Use Cases wird es genutzt, und
   welches Transaktionsvolumen verarbeitet es täglich?
3. Was ist das Konzept des Regulated Liability Network (RLN)? Welche drei Geldtypen sollen
   auf dem gemeinsamen Ledger koexistieren, und welche Vorteile entstehen?
4. Wie nutzt JPMorgan Onyx Digital Assets die DLT für Intraday-Repo und Collateral-Management?
   Welche Effizienzgewinne entstehen im Vergleich zu klassischer Abwicklung?
5. Warum ist Project Agora (BIS, 2024) bedeutsam für die Zukunft des grenzüberschreitenden
   Zahlungsverkehrs, und welche Zentralbanken sind beteiligt?
