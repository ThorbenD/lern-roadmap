---
title: "MiCA und Schnittstelle zum Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Verordnung (EU) 2023/1114 — Markets in Crypto-Assets (MiCA)"
  - "BaFin — Leitfaden zur Anwendung von MiCA in Deutschland, 2024"
  - "EBA Guidelines on Crypto-Asset Service Providers (CASP) under MiCA, 2024"
verwandte_themen:
  - "./zag-bafin-lizenztypen.md"
  - "./dora-dsgvo-zahlungsverkehr.md"
  - "./sanktionslisten-screening.md"
---

# MiCA und Schnittstelle zum Zahlungsverkehr

## Lernziel

> - Den Anwendungsbereich der MiCA-Verordnung beschreiben und die drei Kryptowert-Kategorien
>   (EMT, ART, sonstige Kryptowerte) voneinander abgrenzen.
> - E-Money Tokens unter MiCA mit klassischem E-Geld nach ZAG vergleichen und die regulatorische
>   Überschneidung erklären.
> - Die Auswirkungen der erweiterten Transfer of Funds Regulation (TFR) auf Kryptowerte-Transfers
>   und deren Compliance-Anforderungen beschreiben.
> - Die Zulassungsanforderungen für Crypto-Asset Service Provider (CASPs) unter MiCA benennen und
>   mit ZAG-Lizenzanforderungen vergleichen.

## Einordnung

Die Verordnung (EU) 2023/1114 (Markets in Crypto-Assets, MiCA) ist das erste umfassende EU-weite
Regulierungsframework für Kryptowerte und trat ab Dezember 2024 vollständig in Kraft. MiCA schließt
eine regulatorische Lücke, da Kryptowerte — insbesondere Stablecoins — zunehmend Zahlungsfunktionen
übernehmen, ohne bislang unter das bewährte Zahlungsdienstrecht (ZAG, PSD2) oder das Einlagenrecht (KWG)
zu fallen. Die Schnittstelle zwischen MiCA und dem klassischen Zahlungsverkehrsrecht ist von hoher
praktischer Relevanz für Banken, Zahlungsinstitute und Fintech-Unternehmen.

## Inhalt

### MiCA — Anwendungsbereich

MiCA gilt unmittelbar in allen EU-Mitgliedstaaten als EU-Verordnung (keine nationale Umsetzung
erforderlich). Sie erfasst:

- **Emittenten** von Kryptowerten (insb. EMT und ART).
- **Crypto-Asset Service Provider (CASPs)**: Unternehmen, die Dienstleistungen in Bezug auf
  Kryptowerte erbringen (Verwahrung, Handel, Austausch, Portfolioverwaltung, Beratung etc.).

**Nicht erfasst durch MiCA:**
- Kryptowerte, die als Finanzinstrumente nach MiFID II qualifizieren (Security Tokens → unter MAR/MiFID).
- NFTs (grundsätzlich), sofern sie keine Finanzinstrument-Eigenschaften haben.
- Central Bank Digital Currencies (CBDCs).
- DeFi (soweit vollständig dezentralisiert und kein Emittent identifizierbar).

### Drei Kategorien von Kryptowerten unter MiCA

```
MiCA Kryptowert-Kategorien
├── E-Money Token (EMT)         — Art. 48–58 MiCA
│   Wertbezug: Einzelne FIAT-Währung (z.B. EUR)
│   Beispiel: Euro-Stablecoin, EURC
│
├── Asset-Referenced Token (ART) — Art. 16–47 MiCA
│   Wertbezug: Korb aus FIAT, Waren oder anderen Kryptowerten
│   Beispiel: Libra (historisch), hypothetischer Multi-Asset-Token
│
└── Sonstige Kryptowerte         — Art. 4–15 MiCA
    Kein stabiler Wertbezug, Utility Tokens
    Beispiel: Bitcoin, Ether (sofern unter MiCA), Utility Token
```

| Merkmal | EMT | ART | Sonstige |
|---|---|---|---|
| Emittenten-Zulassung | E-Geld-Institut oder Kreditinstitut | CASPs-Zulassung + BaFin | Whitepaper genügt (Art. 9 MiCA) |
| Wertbindung | 1:1 FIAT | Korb | Keine zwingend |
| Rückerstattungspflicht | Ja, jederzeit (Art. 54 MiCA) | Ja (begrenzt) | Nein |
| Eigenkapitalanforderung | 2 % Umlauf (Art. 55 MiCA) | Komplex, nach EBA | Gering |
| Marketingbeschränkungen | Erheblich (Art. 57 MiCA) | Erheblich | Gering |

### E-Money Tokens vs. klassisches E-Geld

EMTs sind nach MiCA Art. 3 Abs. 1 Nr. 7 Kryptowerte, die auf die Stabilisierung des Wertes durch
Bezug auf eine einzige offizielle Währung abzielen. Die regulatorische Überschneidung mit E-Geld
nach § 1 Abs. 2 ZAG ist erheblich:

| Vergleichsmerkmal | Klassisches E-Geld (ZAG) | E-Money Token (MiCA) |
|---|---|---|
| Rechtsgrundlage | § 1 Abs. 2 ZAG / 2. E-Geld-RL | Art. 48 ff. MiCA / EU 2023/1114 |
| Technologie | Zentralisiert (Server-basiert) | Blockchain / DLT |
| Emittent | E-Geld-Institut (ZAG-Lizenz) | E-Geld-Institut oder Kreditinstitut |
| Rückerstattung | Nennwert jederzeit (§ 33 ZAG) | Nennwert jederzeit (Art. 54 MiCA) |
| Übertragbarkeit | Eingeschränkt | Unkontrolliert (On-Chain) |
| Zinszahlungsverbot | Ja (§ 33 Abs. 2 ZAG) | Ja (Art. 50 Abs. 3 MiCA) |

**Konsequenz:** Ein Unternehmen, das einen EUR-Stablecoin (EMT) ausgeben möchte, benötigt eine
E-Geld-Institut-Zulassung nach ZAG (national) oder nach MiCA (EU-weit). Die ZAG-Lizenz wird
für das MiCA-Regime als gleichwertig anerkannt (Art. 48 Abs. 4 MiCA — kein Doppellizenzerfordernis).

### Stablecoin-Regulierung unter MiCA — EU-Perspektive auf USDT/USDC

**Tether (USDT):** USDT ist ein USD-gebundener Stablecoin (EMT-Kategorie). Da Tether Ltd. keine
EU-Zulassung als E-Geld-Institut besitzt, durfte USDT ab dem 30. Juni 2024 auf regulierten
EU-Kryptobörsen nicht mehr gehandelt werden. Mehrere große Börsen (Bitstamp, Kraken EU) delisteten
USDT für EU-Nutzer.

**USDC (Circle):** Circle hat für den EU-Markt eine E-Geld-Institut-Lizenz in Frankreich (AMF)
beantragt und den EURC-Token (Euro-Coin) als MiCA-konformen EMT positioniert. USD Coin (USDC) gilt
als USD-EMT und fällt unter die MiCA-Mengenbeschränkungen für Nicht-EUR-EMTs (Art. 58 MiCA:
max. 200 Mio. EUR Transaktionsvolumen täglich).

### Transfer of Funds Regulation (TFR) — Erweiterung auf Kryptowerte

Die aktualisierte TFR (Verordnung (EU) 2023/1113) erweiterte die Travel-Rule-Anforderungen ab
Dezember 2024 auf Kryptowert-Transfers:

- **Travel Rule:** Bei Kryptowert-Transfers müssen CASPs Informationen über Auftraggeber und
  Begünstigten (Name, Adresse, Kontonummer/Wallet-Adresse) mitführen — analog zur SWIFT-Travel-Rule
  für Bankzahlungen.
- **Schwellenwert:** Keine Mindestschwelle (im Gegensatz zur alten Regel mit 1.000 EUR für
  klassische Zahlungen — Kryptowerte: ab dem ersten Euro).
- **Unhosted Wallets:** Transfers an selbstverwaltete Wallets (unhosted/non-custodial wallets)
  erfordern spezifische Maßnahmen zur Risikobewertung (Art. 17 TFR).
- **Compliance-Herausforderung:** On-Chain-Transparenz ermöglicht Blockchain-Analyse
  (z. B. Chainalysis), schafft aber neue Datenschutz-Fragen (→ DSGVO-Spannungsfeld).

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Kryptowert-Projekt\nbzw. Token]) --> B{Ist es ein\nFinanzinstrument\nnach MiFID II?}
    B -->|Ja| C[Außerhalb MiCA\nMiFID-II / MAR anwendbar]
    B -->|Nein| D{Ist es eine\nCBDC?}
    D -->|Ja| E[Außerhalb MiCA\nZentralbank-Regulierung]
    D -->|Nein| F{Wertbezug auf\neinzelne FIAT-Währung?}
    F -->|Ja| G[E-Money Token\nEMT — Art. 48 MiCA\nZulassung als E-Geld-Institut\noder Kreditinstitut]
    F -->|Nein| H{Wertbezug auf\nKorb von Werten?}
    H -->|Ja| I[Asset-Referenced Token\nART — Art. 16 MiCA\nCASP-Zulassung + ART-Genehmigung\nbei BaFin / NCA]
    H -->|Nein| J[Sonstiger Kryptowert\nUtility / andere\nArt. 4 MiCA\nWhitepaper-Pflicht]
    G --> K{Signifikanz-\nprüfung?}
    I --> K
    K -->|Signifikant\n> 10 Mio. Nutzer\noder > 5 Mrd. EUR Umlauf| L[Erhöhte Anforderungen\nEBA-Aufsicht direkt\nArt. 39-43 MiCA]
    K -->|Nicht signifikant| M[Nationale Aufsicht\nBaFin für DE]
    J --> N[Nationale Aufsicht\nBaFin für DE\nWhitepaper-Notifikation]
```

## Häufige Missverständnisse

**1. „Bitcoin und Ether fallen vollständig unter MiCA."**
Teilweise falsch. Bitcoin fällt als Utility-/sonstiger Kryptowert grundsätzlich unter MiCA (sofern
er nicht anderweitig qualifiziert). Für Ether hatte die EU-Kommission im Gesetzgebungsverfahren
diskutiert, ob Proof-of-Stake-Staking als Wertpapier qualifiziert. MiCA stellt keine klare
Ausnahme für Ether auf — die endgültige Qualifikation obliegt den nationalen Behörden und EBA.
Zudem gibt es für bereits etablierte Kryptowerte mit dezentraler Governance Übergangslösungen.

**2. „MiCA ersetzt das ZAG für alle Kryptowerte-Aktivitäten."**
Falsch. MiCA und ZAG koexistieren. Emittenten von EMTs benötigen eine ZAG-E-Geld-Institut-Lizenz.
CASPs, die auch klassische Zahlungsdienste erbringen (z. B. Fiat-Einzahlungen/-Auszahlungen),
unterliegen zusätzlich dem ZAG. Es gibt keinen vollständigen Regimewechsel, sondern eine
Schichtung der Anforderungen.

**3. „Die Travel Rule für Kryptowerte gilt erst ab 1.000 EUR."**
Falsch. Die aktualisierte TFR (EU 2023/1113) sieht für Kryptowert-Transfers keine
Mindestschwelle vor. Ab dem ersten Euro einer Kryptowert-Übertragung zwischen CASPs müssen
Auftraggeber- und Begünstigtendaten mitgeführt werden — eine wesentliche Verschärfung
gegenüber klassischen Zahlungen.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Vertiefung: [DORA und DSGVO im Zahlungsverkehr](./dora-dsgvo-zahlungsverkehr.md)
- Verwandte Themen: [Sanktionslisten-Screening](./sanktionslisten-screening.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Verordnung (EU) 2023/1114 — MiCA](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [BaFin — Kryptowerte und MiCA-Überblick](https://www.bafin.de/DE/Aufsicht/FinTech/Kryptowerte/kryptowerte_node.html) | Behördeninformation | ⭐⭐⭐⭐⭐ |
| [EBA Guidelines on CASPs under MiCA](https://www.eba.europa.eu/regulation-and-policy/crypto-assets) | EBA-Leitlinie | ⭐⭐⭐⭐⭐ |
| [Verordnung (EU) 2023/1113 — TFR (Travel Rule Krypto)](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1113) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [ESMA — Final Report on MiCA Technical Standards](https://www.esma.europa.eu/policy-activities/crypto-assets) | ESMA-Bericht | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein europäisches Fintech möchte einen Euro-Stablecoin ausgeben, der 1:1 mit EUR hinterlegt ist
   und auf Ethereum basiert. Welche MiCA-Kategorie trifft zu? Welche Lizenz ist erforderlich,
   und welches Verhältnis besteht zur ZAG-E-Geld-Lizenz?

2. Warum wurde Tether (USDT) von mehreren EU-Kryptobörsen im Jahr 2024 delistet? Erklären Sie den
   regulatorischen Hintergrund anhand von MiCA und nennen Sie die konkrete Artikel-Grundlage.

3. Was ist die Travel Rule, und warum gilt sie für Kryptowert-Transfers zwischen CASPs ab dem
   ersten Euro? Welche besonderen Herausforderungen entstehen bei Transfers an unhosted Wallets?

4. Erläutern Sie den Unterschied zwischen EMT und ART. Warum ist ein Multi-Asset-Stablecoin
   (gebunden an EUR + USD + Gold) als ART und nicht als EMT einzustufen?

5. Ab welchen Schwellenwerten wird ein EMT oder ART als „signifikant" eingestuft, und welche
   regulatorischen Konsequenzen ergeben sich daraus hinsichtlich Aufsichtsbehörde und Anforderungen?
