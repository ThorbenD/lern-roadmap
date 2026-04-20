---
title: "Blockchain Settlement (Stellar, Ripple/XRP)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Ripple Labs – The Ripple Protocol Consensus Algorithm (WhitePaper, 2014)"
  - "Stellar Development Foundation – Stellar Consensus Protocol (SCP) Whitepaper"
verwandte_themen:
  - "./stablecoins-als-zahlungsmittel.md"
  - "./digitaler-euro-cbdc.md"
  - "./iso20022-vollmigration.md"
---

# Blockchain Settlement (Stellar, Ripple/XRP)

## Lernziel

> - RPCA-Konsensmechanismus (Ripple) und Stellar Consensus Protocol (SCP/FBA) erklären und vergleichen.
> - Das On-Demand-Liquidity-Modell (ODL) von Ripple und das Anchor-Modell von Stellar erläutern.
> - Möglichkeiten und Grenzen von Blockchain-Settlement im Wholesale-Bereich einordnen.

## Einordnung

Ripple (XRP Ledger) und Stellar adressieren explizit grenzüberschreitende Zahlungen ohne Korrespondenzbanken. Beide stehen vor der Herausforderung, sich in einem Umfeld mit ISO-20022-Interoperabilität und wachsender CBDC-Entwicklung zu positionieren.

## Inhalt

### Ripple vs. Stellar

| Merkmal | Ripple (XRP Ledger) | Stellar (XLM) |
|---|---|---|
| Netzwerktyp | Semi-permissioniert (Bankfokus) | Offen / permissionless |
| Konsens | RPCA / Unique Node List (UNL) | SCP / Federated Byzantine Agreement |
| Zielgruppe | Banken, Finanzinstitute | NGOs, Fintechs, Remittances |
| Settlement-Zeit | 3–5 Sekunden | 3–5 Sekunden |
| Dezentralisierung | Eingeschränkt (Ripple-Einfluss auf UNL) | Höher |

**Ripple ODL:** XRP als Brückenwährung — statt Nostro-Konten in jedem Währungspaar: USD → XRP kaufen → XRP in Sekunden transferieren → MXN verkaufen. Restrisiko: XRP-Kursvolatilität in den Sekunden der Transaktion.

**Stellar Anchors:** Vertrauenswürdige Intermediäre (Banken, Fintechs) geben Fiat-Tokens (USD, EUR) 1:1-besichert auf Stellar aus. Empfänger tauscht beim Ziel-Anchor zurück in lokale Währung. Beispiel: MoneyGram + Stellar für Remittances.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant V1 as Validator 1
    participant V2 as Validator 2
    participant V3 as Validator 3
    participant Network as XRP Ledger

    Note over V1,V3: Proposal Phase
    V1->>V2: Kandidaten-Ledger (Tx-Set)
    V1->>V3: Kandidaten-Ledger (Tx-Set)
    Note over V1,V3: Abstimmung (>50% → >80%)
    V2->>V1: Vote per Transaktion
    V3->>V1: Vote per Transaktion
    V1->>Network: Ledger validiert (>80% UNL)
    Network->>Network: Ledger-Close (~3–5 Sek.) — deterministisch final
```

## Häufige Missverständnisse

**„XRP ist Ripples Zahlungsnetzwerk — wer XRP kauft, investiert in Ripple."** XRP ist eine eigenständige Kryptowährung auf dem Open-Source XRP Ledger. Ripple Labs ist ein privates Unternehmen, das XRP nutzt, aber nicht besitzt (SEC-Urteil 2023).

**„Blockchain-Settlement ist immer schneller und günstiger als RTGS."** Für Interbankzahlungen innerhalb eines funktionierenden RTGS ist der Unterschied gering. DLT-Vorteile entstehen vor allem bei grenzüberschreitenden Multi-Währungs-Transaktionen.

## Querverweise

- Vertiefung: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Digitaler Euro](./digitaler-euro-cbdc.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [XRP Ledger Documentation](https://xrpl.org/docs.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [Stellar SCP Whitepaper (Mazieres 2015)](https://www.stellar.org/papers/stellar-consensus-protocol) | Wissenschaftliches Paper | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den RPCA-Algorithmus: Was ist eine UNL, und warum sind > 80 % Zustimmung für Sicherheit wichtig?
2. Was unterscheidet SCP (Stellar) fundamental vom Ripple-Konsensmodell, und was ist Federated Byzantine Agreement?
3. Erkläre das ODL-Modell: Welches Problem mit Nostro-Konten löst es, und welches Restrisiko bleibt?
