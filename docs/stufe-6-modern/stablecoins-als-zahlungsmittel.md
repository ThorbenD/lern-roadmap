---
title: "Stablecoins als Zahlungsmittel"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "BIS Working Paper No. 905 – Stablecoins: Risks, Potential and Regulation"
  - "MiCA – Markets in Crypto-Assets Regulation (EU 2023/1114)"
  - "FSB – Regulation, Supervision and Oversight of Global Stablecoin Arrangements (2020)"
verwandte_themen:
  - "./digitaler-euro-cbdc.md"
  - "./blockchain-settlement.md"
  - "./iso20022-vollmigration.md"
---

# Stablecoins als Zahlungsmittel

## Lernziel

> - Die drei Stablecoin-Typen (fiat-besichert, krypto-besichert, algorithmisch) technisch und
>   regulatorisch beschreiben und deren Stabilitätsmechanismen vergleichen.
> - Die MiCA-Klassifikation in E-Money Tokens (EMT) und Asset-Referenced Tokens (ART) erläutern
>   und auf bekannte Stablecoins anwenden.
> - Reale Zahlungsverkehrs-Use-Cases für Stablecoins (Cross-Border, DeFi, B2B) erklären und mit
>   klassischen SWIFT-Überweisungen vergleichen.
> - Wesentliche Risiken (Depegging, Emittentenrisiko, Regulierungsrisiko) anhand konkreter Beispiele
>   (Terra/LUNA-Kollaps) darlegen.

## Einordnung

Stablecoins sind Krypto-Assets, deren Wert an einen stabilen Referenzwert – typischerweise eine Fiat-
währung wie den US-Dollar – gebunden ist. Im Unterschied zu Bitcoin oder Ether sollen Stablecoins
Kursstabilität bieten und damit als digitales Zahlungsmittel oder Wertspeicher nutzbar sein.
Mit einem Gesamtmarktwert von über 150 Milliarden USD (Stand 2024) und täglichen Transaktionsvolumina,
die zeitweise die von Visa überstiegen, sind Stablecoins zu einem systemrelevanten Element des
Krypto-Ökosystems und zunehmend des Mainstream-Zahlungsverkehrs geworden. Die EU-Verordnung MiCA
(2023) hat erstmals einen umfassenden Regulierungsrahmen geschaffen.

## Inhalt

### Stablecoin-Typen und Stabilitätsmechanismen

**Typ 1: Fiat-besicherter Stablecoin (Off-Chain-Besicherung)**
Der Emittent hält für jeden ausgegebenen Stablecoin einen gleichwertigen Betrag in Fiat-Währung
oder liquiden Äquivalenten (Staatsanleihen, Commercial Paper) als Reserve.

Beispiele:
- **USDC (USD Coin):** Emittiert von Circle. Monatliche Reservenachweise durch Big-4-Wirtschaftsprüfer.
  Reserven: US-Staatsanleihen und Bankguthaben. Reguliert unter dem US Electronic Fund Transfer Act.
- **USDT (Tether):** Größter Stablecoin nach Marktkapitalisierung. Historisch intransparente Reserven –
  Tether wurde von der CFTC mit 41 Mio. USD wegen irreführender Reserveaussagen bestraft (2021).
  Reserven: Mix aus US-Treasuries, Commercial Paper und anderen Assets.
- **EURC (Euro Coin):** Euro-denominierter Stablecoin von Circle, wächst mit MiCA-Konformität.

**Typ 2: Krypto-besicherter Stablecoin (On-Chain-Besicherung)**
Besicherung durch andere Kryptowährungen (meist überbesichert, da Volatilität der Sicherheiten).
Beispiel: **DAI** (MakerDAO) – besichert durch ETH, USDC u. a. Über-Besicherungsquote: 150 %.
Vollständig dezentral, keine Emittentin-Firma.

**Typ 3: Algorithmischer Stablecoin (keine direkte Besicherung)**
Stabilität durch algorithmische Mechanismen (Seigniorage Shares, Burn-Mint-Mechanismus). Extremes
Risiko wie der Terra/LUNA-Kollaps (Mai 2022) demonstriert: Binnen 72 Stunden von 18 Mrd. USD
Marktkapitalisierung auf nahezu null – ein systemischer Kollaps durch Vertrauensverlust im
Mechanismus.

### Regulatorische Einordnung unter MiCA

Die EU-Verordnung MiCA (Markets in Crypto-Assets, EU 2023/1114) unterscheidet:

**E-Money Tokens (EMT):**
Stablecoins, die auf eine einzelne Fiatwährung referenzieren (z. B. USDC, EURC). Behandlung wie
E-Geld: Emittent muss E-Geld-Institut-Lizenz oder Banklizenz haben, 1:1-Reservepflicht in sicheren
liquiden Assets, sofortiges Rücktauschrecht zum Nominalwert. USDT und USDC sind als EMT zu
klassifizieren, wenn sie in der EU ausgegeben werden.

**Asset-Referenced Tokens (ART):**
Stablecoins, die auf mehrere Assets, Währungen oder Indizes referenzieren (z. B. Facebooks
geplanter Libra/Diem). Strengere Anforderungen: Aufsichtsgenehmigung, Eigenkapitalanforderungen,
Governance-Regeln, Limits für "significant" ARTs (> 1 Mio. Transaktionen/Tag oder
> 5 Mrd. EUR Gesamtvolumen).

**Auswirkungen von MiCA auf bestehende Stablecoins:**
Nicht-EU-Stablecoins wie USDT können in der EU weiterhin gehandelt werden, aber nicht mehr von
regulated CASPs (Crypto-Asset Service Providers) als Zahlungsmittel angeboten werden (ab Juli 2024
für EMT ohne Zulassung).

### Zahlungsverkehrs-Anwendungsfälle

**Grenzüberschreitende Zahlungen (Cross-Border Payments):**
Klassische SWIFT-Überweisung: 2–5 Werktage, Kosten 25–40 USD, mehrere Korrespondenzbanken.
Stablecoin-Settlement (On-Chain, Ethereum oder Stellar): Sekunden bis Minuten, Kosten < 1 USD,
keine Korrespondenzbanken. Für Remittances in Entwicklungsländer praktisch relevant (Mexiko,
Philippinen, Nigeria).

**DeFi (Decentralized Finance):**
Stablecoins sind das primäre Tauschmittel im DeFi-Ökosystem: Lending, Borrowing, Yield Farming.
USDC und DAI dominieren. Regulatorisch bisher weitgehend ungeklärt.

**B2B-Zahlungen und Treasury Management:**
Großunternehmen nutzen Stablecoins für interne Liquidiätsverschiebungen zwischen Tochtergesellschaften
in verschiedenen Ländern (z. B. via Circle's Cross-Border Payment Network). Vermeidung von
Wechselkurskosten und Correspondent-Banking-Verzögerungen.

### Vergleich Stablecoin-Settlement vs. SWIFT-Settlement

| Merkmal | SWIFT MT/MX (Klassisch) | Stablecoin On-Chain |
|---|---|---|
| Settlement-Zeit | T+1 bis T+3 | Sekunden bis Minuten |
| Kosten (international) | 25–50 USD | < 1 USD (Layer-2) bis 5 USD (Ethereum) |
| Transparenz | Niedrig (Blackbox) | Hoch (Blockchain-Explorer) |
| Finalität | Nach RTGS | Nach Block-Confirmation |
| Regulierung | Vollständig (FATF, AML) | Im Aufbau (MiCA, FATF Travel Rule) |
| KYC/AML | Vollständig | Adress-basiert, Travel Rule in Einführung |
| Verfügbarkeit | Bankgeschäftszeiten | 24/7/365 |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant SenderCo as Unternehmen A (Deutschland)
    participant CircleA as Circle API (Sender)
    participant Blockchain as Ethereum Blockchain
    participant CircleB as Circle API (Empfänger)
    participant ReceiverCo as Unternehmen B (Singapur)

    SenderCo->>CircleA: Mint-Request: 100.000 USDC gegen EUR-Überweisung
    CircleA->>CircleA: EUR-Reserve prüfen, USDC minten
    CircleA->>Blockchain: On-Chain Transfer: 100.000 USDC → Wallet B
    Blockchain->>Blockchain: Block-Confirmation (12-60 Sekunden auf ETH)
    Blockchain-->>CircleB: Transaktion bestätigt (tx-Hash)
    CircleB->>ReceiverCo: Burn 100.000 USDC → USD-Auszahlung auf Bankkonto
    ReceiverCo-->>SenderCo: Zahlungsbestätigung (Minuten statt Tage)
```

## Häufige Missverständnisse

**Missverständnis 1: „Alle Stablecoins sind gleich sicher, weil sie immer 1 USD wert sind."**
Richtigstellung: Die Stabilität hängt vollständig vom Stabilitätsmechanismus und der Qualität der
Reserven ab. Algorithmische Stablecoins (Terra/LUNA) haben bewiesen, dass das Depegging-Risiko
existenziell ist. Auch bei fiat-besicherten Stablecoins hängt die Sicherheit von der
Reservetransparenz und -qualität des Emittenten ab – Tether's Reservenzusammensetzung war
jahrelang intransparent.

**Missverständnis 2: „Stablecoins umgehen alle AML/KYC-Anforderungen."**
Richtigstellung: Die FATF Travel Rule gilt auch für Stablecoin-Transfers: Für Transaktionen
über 1.000 USD müssen Originator- und Beneficiary-Informationen zwischen VASPs (Virtual Asset
Service Providers) übermittelt werden. MiCA verpflichtet CASPs in der EU zur Travel-Rule-
Compliance. On-Chain-Transaktionen sind zudem pseudonym, nicht anonym – Blockchain-Forensik-
Tools (Chainalysis, Elliptic) ermöglichen die Rückverfolgung.

**Missverständnis 3: „Der Digitale Euro wird Stablecoins überflüssig machen."**
Richtigstellung: Der Digitale Euro ist auf Euro-Zahlungen im Retail-Bereich innerhalb der
Eurozone fokussiert. Stablecoins haben unterschiedliche Anwendungsfälle: globale DeFi-Protokolle,
Dollar-denominierten grenzüberschreitenden Zahlungen, programmierbare Smart-Contract-Integration.
Beide können koexistieren mit unterschiedlichen Zielgruppen.

## Querverweise

- Voraussetzung: [Blockchain-Grundlagen und Kryptowährungen](../stufe-5-digital/blockchain-grundlagen.md)
- Vertiefung: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)
- Verwandte Themen: [Blockchain Settlement](./blockchain-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS Working Paper No. 905 – Stablecoins](https://www.bis.org/publ/work905.htm) | BIS-Arbeitspapier | ⭐⭐⭐⭐⭐ |
| [MiCA – EU 2023/1114](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023R1114) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [FSB – Global Stablecoin Report (2020)](https://www.fsb.org/2020/10/regulation-supervision-and-oversight-of-global-stablecoin-arrangements/) | FSB-Bericht | ⭐⭐⭐⭐⭐ |
| [Circle – USDC Reserve Reports](https://www.circle.com/en/usdc-multichain) | Unternehmensberichte | ⭐⭐⭐⭐ |
| [FATF – Updated Guidance on VASPs (2021)](https://www.fatf-gafi.org/publications/fatfrecommendations/documents/guidance-rba-virtual-assets-2021.html) | FATF-Leitlinie | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre die drei Stablecoin-Typen und ihre Stabilitätsmechanismen. Warum sind algorithmische
   Stablecoins risikobehaftet, und was hat das Terra/LUNA-Kollaps-Ereignis gezeigt?
2. Wie klassifiziert MiCA Stablecoins, und welche regulatorischen Anforderungen gelten für
   E-Money Tokens (EMT) im Vergleich zu Asset-Referenced Tokens (ART)?
3. Vergleiche einen Stablecoin-Transfer (USDC on Ethereum) mit einer klassischen SWIFT-Überweisung
   hinsichtlich Kosten, Geschwindigkeit und Regulierungsgrad.
4. Gilt die FATF Travel Rule auch für Stablecoin-Transaktionen, und was bedeutet das für
   Crypto-Asset Service Provider (CASP) in der EU?
5. Warum könnte Circle's EURC (Euro-Stablecoin) durch MiCA einen Vorteil gegenüber USDT im
   europäischen Markt gewinnen?
