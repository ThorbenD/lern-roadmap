---
title: "Blockchain Settlement (Stellar, Ripple/XRP)"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Ripple Labs – The Ripple Protocol Consensus Algorithm (WhitePaper, 2014)"
  - "Stellar Development Foundation – Stellar Consensus Protocol (SCP) Whitepaper"
  - "BIS Committee on Payments and Market Infrastructures – Distributed Ledger Technology in Payment Systems (2022)"
verwandte_themen:
  - "./stablecoins-als-zahlungsmittel.md"
  - "./digitaler-euro-cbdc.md"
  - "./iso20022-vollmigration.md"
---

# Blockchain Settlement (Stellar, Ripple/XRP)

## Lernziel

> - Den Unterschied zwischen klassischem RTGS-Settlement und Distributed-Ledger-basiertem Settlement
>   technisch und operativ beschreiben.
> - Den RPCA-Konsensmechanismus von Ripple/XRP und das Stellar-Consensus-Protocol (SCP) erklären
>   und hinsichtlich Sicherheit, Dezentralisierung und Finalität vergleichen.
> - Das On-Demand-Liquidity-Modell (ODL) von Ripple und das Anchor-Modell von Stellar für
>   grenzüberschreitende Zahlungen erläutern.
> - Die Möglichkeiten und Grenzen von Blockchain-Settlement im Wholesale-Bereich benennen und
>   kritisch einordnen.

## Einordnung

Distributed-Ledger-Technologie (DLT) verspricht im Zahlungsverkehr schnelleres, günstigeres und
transparenteres Settlement ohne Korrespondenzbanken. Ripple (XRP Ledger) und Stellar sind die
bekanntesten Netzwerke, die sich explizit auf grenzüberschreitende Zahlungen und institutionellen
Einsatz fokussieren. Während Ripple ein eher permissioniertes, auf Bankpartnerschaften ausgerichtetes
Netzwerk betreibt, verfolgt Stellar einen offeneren, auf Finanzzugang ausgerichteten Ansatz. Beide
konkurrierten mit SWIFT und stehen nun vor der Frage, wie sie sich in einem Umfeld mit wachsender
ISO-20022-Interoperabilität und CBDC-Entwicklungen positionieren.

## Inhalt

### DLT vs. Klassisches Settlement

**Klassisches Settlement (RTGS – Real-Time Gross Settlement):**
Beispiel TARGET2/T2: Jede Interbankzahlung wird einzeln in Echtzeit auf den Konten der Zentralbank
verrechnet. Finalität ist juridisch klar definiert (Settlement-Finalität nach EU-Richtlinie 98/26/EG).
Beteiligte: Zentralbank als vertrauenswürdige neutrale Partei, Korrespondenzbanken als Intermediäre.
Nachteil: Nur Bankgeschäftszeiten, Silos zwischen verschiedenen Währungsräumen.

**DLT-Settlement:**
Keine zentrale Verwahrungsstelle – Transaktionen werden durch Konsensprotokoll zwischen Netzwerkteil-
nehmern validiert und in einem verteilten Ledger dauerhaft gespeichert. Finalität durch Konsens
(probabilistisch oder deterministisch je nach Protokoll). Vorteile: 24/7, keine Korrespondenzbanken,
potenziell Atomic-Settlement (gleichzeitiger Austausch zweier Assets – DvP).

### Ripple/XRP Ledger: Consensus-Mechanismus (RPCA)

Das XRP Ledger nutzt den **Ripple Protocol Consensus Algorithm (RPCA)**:

**Unique Node List (UNL):**
Jeder Teilnehmer definiert eine Liste vertrauenswürdiger Validatoren (UNL). Ripple selbst betreibt
mehrere Validator-Nodes und empfiehlt eine Standard-UNL. Kritik: Zentralisierungstendenzen durch
Ripple-Einfluss auf die empfohlene UNL.

**Consensus-Ablauf:**
1. Transaktionen werden in den Mempool eingereicht
2. Validatoren schlagen einen Kandidaten-Ledger vor
3. Iterative Abstimmungsrunden: Transaktionen werden behalten, wenn > 80 % der UNL-Validatoren
   zustimmen
4. Neue Ledger-Version wird geschlossen (Ledger Close: 3–5 Sekunden)
5. Finalität: Deterministisch nach Ledger-Close – keine Reorganisierungen möglich

**XRP als Brückenwährung (On-Demand Liquidity, ODL):**
Statt dass Banken in jedem Währungspaar Nostro-Konten vorhalten (gebundenes Kapital), nutzt ODL XRP
als temporäres Zwischenmittel:
1. Quellanbieter kauft XRP gegen Quellwährung (z. B. USD) auf Börse A
2. XRP wird in Sekunden auf das Zielnetzwerk übertragen
3. Zielanbieter verkauft XRP sofort gegen Zielwährung (z. B. MXN) auf Börse B

Risiko: XRP-Kursvolatilität in den Sekunden der Transaktion (wird durch sofortigen Kauf/Verkauf
minimiert, aber nicht eliminiert).

### Stellar (XLM): Stellar Consensus Protocol (SCP)

**Federated Byzantine Agreement (FBA):**
Das Stellar Consensus Protocol (SCP) basiert auf Federated Byzantine Agreement – einem
mathematisch bewiesenen Konsens-Mechanismus, der keine Mining-Energie benötigt und in Sekunden
Finalität erreicht.

**Quorum Slices:**
Statt einer globalen Einigung auf alle Validatoren definiert jeder Netzwerkknoten seine eigenen
"Quorum Slices" (Untermengen, denen er vertraut). Globaler Konsens entsteht durch Überlappung
der Quorum Slices verschiedener Knoten. Vorteil: Offenes Netzwerk ohne zentrale Zulassung.

**Anchors und Issued Assets:**
Anchors sind vertrauenswürdige Intermediäre (Banken, Fintechs), die reale Währungen (USD, EUR)
auf dem Stellar-Netzwerk als sogenannte "issued assets" repräsentieren:
- Nutzer überweist USD an einen Anchor
- Anchor gibt USD-Tokens auf Stellar aus (1:1-Besicherung)
- Tokens können on-chain übertragen werden
- Empfänger tauscht Tokens beim Ziel-Anchor zurück in lokale Währung

Beispiel: MoneyGram arbeitet seit 2021 mit Stellar zusammen für Remittances.

### Ripple vs. Stellar: Strukturvergleich

| Merkmal | Ripple (XRP Ledger) | Stellar (XLM) |
|---|---|---|
| Netzwerktyp | Semi-permissioniert (Bankfokus) | Offen / permissionless |
| Konsens-Mechanismus | RPCA / UNL | SCP / FBA |
| Zielgruppe | Banken, Finanzinstitute | NGOs, Fintechs, Remittances |
| Eigene Kryptowährung | XRP (Brückenwährung) | XLM (Transaktionsgebühren) |
| Settlement-Zeit | 3–5 Sekunden | 3–5 Sekunden |
| Governance | Ripple Labs starker Einfluss | Stellar Development Foundation |
| Dezentralisierung | Eingeschränkt | Höher |

### Möglichkeiten und Grenzen im Wholesale-Bereich

**Möglichkeiten:**
- Tokenisierte Wertpapierübertragung mit DvP-Settlement (gleichzeitig Geld und Wertpapier)
- 24/7-Verfügbarkeit im Gegensatz zu RTGS-Systemen
- Reduzierung von Nostro-/Vostro-Konten-Kapitalbindung
- Programmierbare Zahlungsbedingungen (Smart Contracts)

**Grenzen:**
- Regulatorische Rechtsunsicherheit (Settlement-Finalität nicht gleich wie bei RTGS)
- Skalierungsprobleme bei hohen Transaktionsvolumina
- Integration in bestehende Legacy-Bankinfrastruktur aufwendig
- XRP-Kursrisiko bei ODL-Nutzung
- SEC-Klage gegen Ripple (2020–2023) hat institutionelle Adoption verlangsamt

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant V1 as Validator 1
    participant V2 as Validator 2
    participant V3 as Validator 3
    participant V4 as Validator 4
    participant Network as XRP Ledger

    Note over V1,V4: Runde 1: Proposal Phase
    V1->>V2: Kandidaten-Ledger (Tx-Set)
    V1->>V3: Kandidaten-Ledger (Tx-Set)
    V1->>V4: Kandidaten-Ledger (Tx-Set)

    Note over V1,V4: Runde 2: Abstimmung (>50% Zustimmung)
    V2->>V1: Vote: Agree/Disagree per Transaktion
    V3->>V1: Vote: Agree/Disagree per Transaktion
    V4->>V1: Vote: Agree/Disagree per Transaktion

    Note over V1,V4: Runde 3: Finalisierung (>80% Zustimmung)
    V1->>Network: Ledger validiert (alle UNL-Validatoren >80%)
    Network->>Network: Ledger geschlossen (Ledger Close, ~3-5 Sek.)
    Network-->>V1: Neue Ledger-Version: Final & Irreversibel
```

## Häufige Missverständnisse

**Missverständnis 1: „XRP ist Ripples Zahlungsnetzwerk – wer XRP kauft, investiert in Ripple."**
Richtigstellung: XRP ist eine eigenständige Kryptowährung auf dem XRP Ledger – einem Open-Source-
Netzwerk. Ripple Labs ist ein privates Unternehmen, das auf dem XRP Ledger aufbaut und XRP-Bestände
hält, aber XRP nicht "besitzt". Das Unternehmen und die Kryptowährung sind rechtlich getrennte
Entitäten, wie die SEC-Klage (2020–2023) und das Urteil von 2023 verdeutlichten.

**Missverständnis 2: „Blockchain-Settlement ist immer schneller und günstiger als RTGS."**
Richtigstellung: Für Interbankzahlungen innerhalb eines gut funktionierenden RTGS-Systems (TARGET2,
CHIPS) ist RTGS oft vergleichbar schnell und günstiger. DLT bringt Vorteile insbesondere bei
grenzüberschreitenden Zahlungen über Währungsgrenzen, bei denen Korrespondenzbanken und Nostro-
Konten erhebliche Kosten und Verzögerungen verursachen. Auf Ethereum können Gasgebühren in
Stoßzeiten Transaktionskosten in die Höhe treiben.

**Missverständnis 3: „Stellar ist dasselbe wie Ripple, nur für kleinere Beträge."**
Richtigstellung: Stellar und Ripple wurden beide von Jed McCaleb mitgegründet, sind aber fundamental
unterschiedlich positioniert. Stellar ist ein offenes, permissionloses Netzwerk mit Fokus auf
finanzielle Inklusion und Remittances. Ripple ist ein privatwirtschaftliches Unternehmen mit
einem bankfokussierten, semi-permissionierten Netzwerk. Technisch nutzen beide unterschiedliche
Konsensalgorithmen (RPCA vs. SCP/FBA).

## Querverweise

- Voraussetzung: [SWIFT und Korrespondenzbanken](../stufe-3-international/swift-korrespondenz.md)
- Vertiefung: [Stablecoins als Zahlungsmittel](./stablecoins-als-zahlungsmittel.md)
- Verwandte Themen: [Digitaler Euro](./digitaler-euro-cbdc.md), [ISO 20022 Vollmigration](./iso20022-vollmigration.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Ripple – XRP Ledger Documentation](https://xrpl.org/docs.html) | Technische Dokumentation | ⭐⭐⭐⭐⭐ |
| [Stellar – SCP Whitepaper (Mazieres 2015)](https://www.stellar.org/papers/stellar-consensus-protocol) | Wissenschaftliches Paper | ⭐⭐⭐⭐⭐ |
| [BIS CPMI – DLT in Payment Systems (2022)](https://www.bis.org/cpmi/publ/d209.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [Ripple – On-Demand Liquidity (ODL)](https://ripple.com/solutions/on-demand-liquidity/) | Produktdokumentation | ⭐⭐⭐⭐ |
| [SEC vs. Ripple Labs – Urteil Juli 2023](https://www.sec.gov/litigation/litreleases/2023/lr25774.htm) | Rechtsdokument | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den RPCA-Konsensalgorithmus von Ripple: Was ist eine Unique Node List (UNL), und warum
   ist die Anforderung von > 80 % Zustimmung für das Sicherheitsmodell wichtig?
2. Was unterscheidet das Stellar Consensus Protocol (SCP) fundamental vom Ripple-Konsensmodell, und
   welchen Vorteil bietet Federated Byzantine Agreement?
3. Erkläre das On-Demand-Liquidity-Modell (ODL) von Ripple: Welches Problem mit Nostro-Konten löst
   es, und welches Restrisiko bleibt trotz sofortigem XRP-Kauf und -Verkauf?
4. Was sind Stellar Anchors, und wie ermöglichen sie realen Währungstransfer über das Stellar-Netzwerk?
5. Warum ist die Settlement-Finalität bei RTGS-Systemen aus regulatorischer Sicht derzeit noch
   stärker anerkannt als bei DLT-Systemen, und welche EU-Rechtsgrundlage ist dabei relevant?
