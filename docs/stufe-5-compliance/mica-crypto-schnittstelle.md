---
title: "MiCA und Schnittstelle zum Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Verordnung (EU) 2023/1114 — Markets in Crypto-Assets (MiCA)"
  - "BaFin — Leitfaden zur Anwendung von MiCA in Deutschland, 2024"
  - "Verordnung (EU) 2023/1113 — TFR (Travel Rule Krypto)"
verwandte_themen:
  - "./zag-bafin-lizenztypen.md"
  - "./dora-dsgvo-zahlungsverkehr.md"
  - "./sanktionslisten-screening.md"
---

# MiCA und Schnittstelle zum Zahlungsverkehr

## Lernziel

> - Drei MiCA-Kategorien (EMT, ART, sonstige) abgrenzen.
> - E-Money Tokens mit klassischem E-Geld nach ZAG vergleichen.
> - TFR-Erweiterung auf Kryptowerte (Travel Rule, ab erstem Euro) kennen.

## Einordnung

MiCA (EU 2023/1114) ist seit Dezember 2024 vollständig in Kraft — erstes umfassendes EU-Regulierungsframework für Kryptowerte. Schließt die regulatorische Lücke für Stablecoins mit Zahlungsfunktion.

## Inhalt

### Drei Kategorien unter MiCA

| Kategorie | Wertbezug | Emittent | Rückerstattung |
|---|---|---|---|
| **E-Money Token (EMT)** | Einzelne FIAT-Währung (z.B. EUR) | E-Geld-Institut oder Kreditinstitut | Jederzeit zum Nennwert (Art. 54) |
| **Asset-Referenced Token (ART)** | Korb aus FIAT/Waren/Kryptowerten | CASP-Zulassung + NCA-Genehmigung | Begrenzt |
| **Sonstige Kryptowerte** | Kein stabiler Wertbezug (Utility) | Whitepaper genügt (Art. 9) | Nein |

**Nicht erfasst:** Finanzinstrumente nach MiFID II, CBDCs, NFTs (grundsätzlich), vollständig dezentralisiertes DeFi.

### EMT vs. klassisches E-Geld (ZAG)

| Merkmal | Klassisches E-Geld (ZAG) | E-Money Token (MiCA) |
|---|---|---|
| Technologie | Zentralisiert (Server-basiert) | Blockchain / DLT |
| Emittent | E-Geld-Institut (ZAG) | E-Geld-Institut oder Kreditinstitut |
| Rückerstattung | Nennwert § 33 ZAG | Nennwert Art. 54 MiCA |
| Zinszahlungsverbot | § 33 Abs. 2 ZAG | Art. 50 Abs. 3 MiCA |
| Übertragbarkeit | Eingeschränkt | Unkontrolliert (On-Chain) |

**Konsequenz:** EUR-Stablecoin (EMT) ausgeben → ZAG-E-Geld-Institut-Lizenz erforderlich. Die ZAG-Lizenz wird für MiCA als gleichwertig anerkannt (Art. 48 Abs. 4 — kein Doppellizenzerfordernis).

**Praxisbeispiel:** USDT (Tether) ohne EU-E-Geld-Institut-Zulassung → ab 30.06.2024 auf regulierten EU-Kryptobörsen nicht mehr handelbar. USDC (Circle) hat E-Geld-Institut-Lizenz in Frankreich (AMF) beantragt.

### TFR — Travel Rule für Kryptowerte (EU 2023/1113)

Ab Dezember 2024 gilt die Travel Rule auch für Kryptowert-Transfers zwischen CASPs:
- **Pflicht:** Auftraggeber- und Begünstigtendaten (Name, Adresse, Wallet-Adresse) mitführen
- **Schwellenwert:** **Keine Mindestschwelle** — ab erstem Euro (vs. 1.000 EUR bei klassischen Zahlungen)
- **Unhosted Wallets:** Transfers an selbstverwaltete Wallets → spezifische Risikobewertung erforderlich (Art. 17 TFR)

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Kryptowert-Projekt]) --> B{Finanzinstrument<br/>nach MiFID II?}
    B -->|Ja| C[Außerhalb MiCA<br/>MiFID-II / MAR]
    B -->|Nein| D{CBDC?}
    D -->|Ja| E[Außerhalb MiCA<br/>Zentralbank-Regulierung]
    D -->|Nein| F{Wertbezug auf<br/>einzelne FIAT-Währung?}
    F -->|Ja| G[E-Money Token EMT<br/>Art. 48 MiCA<br/>→ E-Geld-Institut-Lizenz]
    F -->|Nein| H{Wertbezug auf<br/>Korb von Werten?}
    H -->|Ja| I[Asset-Referenced Token ART<br/>Art. 16 MiCA<br/>CASP-Zulassung + NCA-Genehmigung]
    H -->|Nein| J[Sonstiger Kryptowert<br/>Art. 4 MiCA<br/>Whitepaper-Pflicht]
    G --> K{Signifikanz?<br/>>10 Mio. Nutzer<br/>oder >5 Mrd. EUR}
    I --> K
    K -->|Signifikant| L[EBA-Aufsicht direkt]
    K -->|Nicht signifikant| M[Nationale Aufsicht BaFin]
```

## Häufige Missverständnisse

**„MiCA ersetzt das ZAG für alle Kryptowerte-Aktivitäten."** MiCA und ZAG koexistieren. EMT-Emittenten benötigen ZAG-E-Geld-Institut-Lizenz. CASPs mit klassischen Zahlungsdiensten unterliegen zusätzlich dem ZAG.

**„Die Travel Rule gilt ab 1.000 EUR für Kryptowerte."** Die aktualisierte TFR (EU 2023/1113) sieht für Kryptowert-Transfers keine Mindestschwelle vor — ab dem ersten Euro zwischen CASPs.

## Querverweise

- Voraussetzung: [ZAG und BaFin-Lizenztypen](./zag-bafin-lizenztypen.md)
- Vertiefung: [DORA und DSGVO](./dora-dsgvo-zahlungsverkehr.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Verordnung (EU) 2023/1114 — MiCA](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114) | EU-Verordnung | ⭐⭐⭐⭐⭐ |
| [Verordnung (EU) 2023/1113 — TFR Krypto](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1113) | EU-Verordnung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Ein Fintech möchte einen EUR-Stablecoin auf Ethereum ausgeben — welche MiCA-Kategorie gilt, und welche Lizenz ist erforderlich?
2. Warum wurde USDT von EU-Kryptobörsen 2024 delistet? Nennen Sie die regulatorische Grundlage.
3. Was ist die Travel Rule für Kryptowerte, und warum gilt sie ab dem ersten Euro (nicht erst ab 1.000 EUR)?
