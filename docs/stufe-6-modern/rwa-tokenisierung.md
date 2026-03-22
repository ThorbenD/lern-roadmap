---
title: "RWA-Tokenisierung im Zahlungsverkehr"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "BlackRock – BUIDL Fund (USD Institutional Digital Liquidity Fund) SEC Filing (2024)"
  - "Franklin Templeton – BENJI Tokenized Money Market Fund (2021)"
  - "BIS – Blueprint for the future monetary system: improving the old, enabling the new (2023)"
  - "EU Pilot Regime – DLT Financial Instruments (Verordnung 2022/858)"
  - "BaFin – Elektronisches Wertpapier (eWpG), Juli 2021"
verwandte_themen:
  - "./evm-smart-contract-payments.md"
  - "./tokenisierte-bankeinlagen.md"
  - "./stablecoins-als-zahlungsmittel.md"
---

# RWA-Tokenisierung im Zahlungsverkehr

## Lernziel

> - Den Begriff „Real World Asset (RWA) Tokenisierung" präzise definieren und die wichtigsten
>   Asset-Klassen (Staatsanleihen, Trade Finance, Immobilien) beschreiben.
> - Die regulatorischen Rahmenbedingungen in der EU (Pilot Regime, eWpG) und den USA kennen und
>   auf konkrete Emissionen (BlackRock BUIDL, Franklin BENJI) anwenden.
> - Die technischen Standards für Security Tokens (ERC-3643/T-REX, ERC-1400) und ihre Funktion
>   als Compliance-Mechanismus erklären.
> - Die Schnittstelle zwischen RWA-Tokenisierung und Zahlungsverkehr verstehen: Wie verändert
>   programmierbare Abwicklung den Zahlungsfluss in Finanzinstrumenten?

## Einordnung

Real World Asset (RWA) Tokenisierung bezeichnet die Repräsentation physischer oder traditioneller
Finanzinstrumente als digitale Tokens auf einer Blockchain. Im Gegensatz zu Krypto-nativen Assets
(Bitcoin, Ether) haben RWA-Tokens einen direkten Anspruch oder eine Verbindung zu einem
außerkettigen Vermögenswert: Staatsanleihen, Unternehmenskredite, Immobilien, Rohstoffe,
Handelsfinanzierungen.

RWA sind das am schnellsten wachsende Segment in der institutionellen Blockchain-Nutzung. Das
Gesamtvolumen tokenisierter RWA (ohne Stablecoins) überschritt 2024 die Marke von $10 Mrd.,
mit Prognosen von BlackRock und Boston Consulting Group (BCG) für $16 Billionen bis 2030.
Larry Fink (BlackRock CEO): „The next generation for markets, the next generation for securities,
will be the tokenization of securities." (2024 Davos WEF)

## Inhalt

### Asset-Klassen und führende Emissionen

**Tokenisierte Geldmarktfonds & Staatsanleihen:**

| Fund | Emittent | Chain | AUM (2024) | Besonderheit |
|---|---|---|---|---|
| BUIDL | BlackRock | Ethereum | >$500 Mio. | Größter tokenisierter US-Geldmarktfonds |
| BENJI | Franklin Templeton | Stellar + Polygon | >$400 Mio. | Erster US-regulierter tokenisierter Fonds |
| FOBXX | WisdomTree | Ethereum | >$50 Mio. | SEC-registriert |
| Ondo OUSG | Ondo Finance | Ethereum | >$200 Mio. | On-Chain-US-Treasury-Exposure |

Relevanz für ZV: DeFi-Protokolle nutzen BUIDL und OUSG als Collateral für On-Chain-Kredite.
Ondo ermöglicht institutionellen DeFi-Nutzern T-Bill-Rendite ohne Off-Chain-Vermittler.

**Trade Finance Tokenisierung:**
Traditionelle Handelsfinanzierung (Akkreditive, Factoring, Supply-Chain-Finance) ist papierbasiert,
langsam (5–10 Tage) und fragmentiert. Tokenisierung adressiert diese Probleme:

- **Contour Network (BoA, HSBC, ING, Citigroup, Standard Chartered):** Blockchain-basiertes
  Akkreditiv-Netzwerk auf Corda (R3). Reduziert Akkreditiv-Verarbeitungszeit von 5–10 Tage auf
  <24 Stunden. Pilotiert seit 2020, produktiv in ausgewählten Korridoren.
- **HSBC Orion:** Plattform für digitale Bond-Issuance und Trade-Finance-Tokenisierung.
  HSBC emittierte 2023 digitale Goldanleihen ($30 Mio.) auf eigenem DLT-System.
- **Tradeteq + Citi:** USD-denominierte Trade-Finance-Assets als Token auf Ethereum, zugänglich
  für institutionelle Käufer weltweit.

**Immobilien-Tokenisierung:**
- **RealT (US):** Tokenisierte Mietimmobilien in Detroit auf Ethereum/Gnosis Chain. Investitionen
  ab $50, Mieteinnahmen in USDC täglich ausgezahlt. >$100 Mio. tokenisierte Immobilien (2024).
- **ADDX (Singapore):** Regulierte Plattform für Immobilien-/Private-Equity-Tokens für
  akkreditierte Investoren.
- **Lofty AI:** US-Mietimmobilien als Algo-Tokens, tägliche Renditeausschüttung.

**Unternehmenskredite & Private Credit:**
- **Maple Finance:** Institutionelle On-Chain-Kreditvergabe. USDC-Pools, die Unternehmenskredite
  finanzieren. Restrukturierung nach Kreditausfällen 2022–2023, 2024 Erholung.
- **Centrifuge:** DeFi-Protokoll für Kreditverbriefung. Verbindet traditionelle Kreditportfolien
  (Auto-Darlehen, Handelsfinanzierungen) mit DeFi-Liquidität. Integration mit MakerDAO (DAI).

### Regulatorische Rahmenbedingungen

**Deutschland: Elektronisches Wertpapier-Gesetz (eWpG, Juli 2021):**
Das eWpG ermöglicht die Ausgabe von Inhaber-Schuldverschreibungen als elektronische Wertpapiere
auf einer Blockchain, ohne physische Urkunde. Zwei Varianten:
- **Zentralregisterwertpapier:** Eingetragen beim zugelassenen Zentralregisterwertpapier-Führer
  (z. B. Clearstream, Bundesbank)
- **Kryptowertpapier:** Eingetragen in dezentralem Kryptowertpapierregister (z. B. Blockchain)

Erste Emissionen: European Investment Bank (EIB) emittierte 2021 digital native Bonds über Goldman
Sachs, Santander, Société Générale auf privater Ethereum-Chain. DekaBank, Siemens, KfW folgten.
Siemens emittierte 2023 erste Kryptowertpapier-Anleihe (€60 Mio.) ohne Papierdokument direkt auf
öffentlicher Blockchain (Polygon).

**EU: DLT Pilot Regime (Verordnung 2022/858, seit März 2023):**
Ermöglicht Wertpapierfirmen und Marktinfrastrukturen, DLT-basierte Handels- und
Abwicklungssysteme unter regulatorischen Ausnahmen zu betreiben. Bis zu:
- €6 Mrd. Marktkapitalisierung für Aktien
- €1 Mrd. Emissionsvolumen für Anleihen/strukturierte Produkte

Ziel: Erfahrungen sammeln für permanente Regulierung. BaFin, ECB, ESMA begleiten die Piloten.

**USA: SEC-Regulierung:**
Tokenisierte Fonds (BUIDL, BENJI) sind als „SEC-registrierte Investment Companies" aufgelegt.
Nur akkreditierte Investoren ($5 Mio. Mindestanlage bei BUIDL) haben direkt Zugang.
Sekundärmarkt via On-Chain-Transfer nur zwischen zugelassenen Whitelist-Adressen.

### Technische Standards für Security Tokens

**ERC-3643 (T-REX — Token for Regulated Exchanges):**
Industriestandard für permissioned Security Tokens. Eingebettete Compliance:
- Transferbeschränkungen: Nur KYC-verifizierte Adressen (On-Chain-Identity-Registry)
- Automatische Prüfung bei Transfer: Erlaubnis, Limits, Länderrestriktionen
- Verwaltung durch „Agents" (Issuer, Compliance-Officer, Transfer Agent)
Genutzt von: Société Générale (Forge), Tokeny Solutions, CACEIS.

**ERC-1400:**
Älterer Standard für Security Tokens mit Partitions (verschiedene Tranchen/Klassen einer
Emission in einem Contract). Weniger verbreitet als T-REX, aber noch in Nutzung.

### Schnittstelle zum Zahlungsverkehr

**Atomic Delivery vs. Payment (DvP):**
Tokenisierte Securities ermöglichen echtes atomares DvP (Delivery versus Payment) ohne
Abwicklungsrisiko: Smart Contract übergibt Token nur, wenn Zahlung (Stablecoin/CBDC) gleichzeitig
eingeht — in einem einzigen Blockchain-Schritt. Kein Herstatt-Risiko, kein Counterparty-Risiko.

**Coupon- und Dividendenzahlungen:**
Smart Contracts zahlen Zinsen/Dividenden automatisch am definierten Datum an alle Token-Inhaber
(via Snapshots). Eliminiert manuelles Settlement, Reconciliation und Zahlungsverkehr-Intermediäre.

**Yield-tragende Stablecoin-Äquivalente:**
BUIDL und OUSG fungieren als „yield-bearing stablecoin" — sie halten ihren Wert stabil (Fonds-NAV)
und zahlen täglich T-Bill-Rendite. Ondo USDY tokenisiert diesen Yield als transferierbaren ERC-20.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Issuer as Emittent (Siemens AG)
    participant Tokeny as Tokeny (T-REX Platform)
    participant Investor1 as Investor A (KYC-verifiziert)
    participant SmartContract as Bond Smart Contract (ERC-3643)
    participant Investor2 as Investor B (KYC-verifiziert)

    Issuer->>Tokeny: Anleihe-Parameter definieren (Laufzeit, Kupon, Volumen)
    Tokeny->>SmartContract: Token deployen mit Compliance-Regeln
    Issuer->>SmartContract: Token minten → Investor A (primärer Kauf)
    Note over SmartContract: Kupon-Zahlung automatisch via Smart Contract
    SmartContract->>Investor1: USDC-Kuponzahlung (automatisch am Zinstermin)
    Investor1->>SmartContract: Transfer-Request: 50% an Investor B
    SmartContract->>SmartContract: KYC-Check Investor B (On-Chain-Registry)
    SmartContract->>Investor2: Transfer genehmigt → Token übertragen
    Note over SmartContract: Atomic DvP: Token ↔ USDC gleichzeitig
```

## Häufige Missverständnisse

**Missverständnis 1: „RWA-Tokenisierung macht Blockchain-Assets sofort global handelbar."**
Richtigstellung: Regulatorische Beschränkungen (KYC, Investorenqualifikation, Länderbeschränkungen)
bleiben bestehen und werden durch Smart Contracts (T-REX) durchgesetzt. Tokenisierung verbessert
Effizienz und Transparenz — sie hebt keine Kapitalmarktregulierung auf.

**Missverständnis 2: „Der tokenisierte Asset ist so sicher wie der Blockchain-Token."**
Richtigstellung: Die Sicherheit des Tokens hängt von der Sicherheit des zugrundeliegenden Assets
und dem Smart-Contract-Code ab. Ein tokenisierter Fond hat Smart-Contract-Risiko zusätzlich zum
Fund-Management-Risiko. Der „Wrapped" Charakter bedeutet: Token-Inhaberschaft gibt Anspruch auf
den Asset — aber dieser Anspruch muss off-chain rechtlich durchsetzbar sein.

**Missverständnis 3: „$16 Billionen tokenisierte RWA bis 2030 ist sicher."**
Richtigstellung: Diese Prognosen (BlackRock, BCG) sind Marktpotenzial-Schätzungen, keine
Vorhersagen. Sie setzen regulatorische Klarheit, institutionelle Adoption und funktionierende
On-Chain-Liquidität voraus — alles noch im Aufbau.

## Querverweise

- Verwandte Themen: [EVM & Smart Contract Payments](./evm-smart-contract-payments.md)
- Verwandte Themen: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)
- Verwandte Themen: [Wholesale CBDC & DLT-Interbanken-Settlement](./wholesale-cbdc-dlt.md)
- Verwandte Themen: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BlackRock BUIDL – SEC N-1A Filing](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=buidl) | SEC-Regulierungsdokument | ⭐⭐⭐⭐⭐ |
| [BIS 2023 – Blueprint for Future Monetary System](https://www.bis.org/publ/arpdf/ar2023e3.htm) | BIS Annual Economic Report | ⭐⭐⭐⭐⭐ |
| [EU Pilot Regime – Verordnung 2022/858](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32022R0858) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [eWpG – Elektronisches Wertpapiergesetz (2021)](https://www.gesetze-im-internet.de/ewpg/) | Deutsches Gesetz | ⭐⭐⭐⭐⭐ |
| [L2Beat – RWA Tracker](https://l2beat.com) | Datenplattform | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist RWA-Tokenisierung, und welche Asset-Klassen werden am häufigsten tokenisiert?
   Nenne drei konkrete Emissionen mit Emittent, Chain und Volumen.
2. Erkläre den ERC-3643 (T-REX) Standard: Wie setzt er Compliance-Regeln on-chain durch, und
   warum ist dies für regulierte Security-Token-Emissionen notwendig?
3. Was ermöglicht das deutsche eWpG, und welche zwei Varianten von elektronischen Wertpapieren
   unterscheidet es? Nenne ein konkretes Beispiel einer deutschen Emission.
4. Wie verändert atomares Delivery-vs-Payment (DvP) via Smart Contract den traditionellen
   Wertpapier-Abwicklungsprozess? Welche Risiken eliminiert es konkret?
5. Erkläre den Unterschied zwischen einem tokenisierten Geldmarktfonds (BUIDL) und einem
   Stablecoin (USDC) — technisch, regulatorisch und aus Zahlungsverkehrsperspektive.
