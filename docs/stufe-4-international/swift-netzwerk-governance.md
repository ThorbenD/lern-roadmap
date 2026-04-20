---
title: "SWIFT — Netzwerk und Governance"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT Annual Review 2023"
  - "National Bank of Belgium: SWIFT Oversight"
  - "SWIFT: History and Governance"
verwandte_themen:
  - "../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md"
  - "swift-mt-nachrichten.md"
  - "swift-gpi.md"
---

# SWIFT — Netzwerk und Governance

## Lernziel

> - SWIFT als belgische Genossenschaft, ihre Governance und Oversight-Struktur erklären.
> - FIN, InterAct, FileAct als SWIFTNet-Dienste unterscheiden.
> - SWIFT als geopolitisches Instrument anhand Iran 2012 / Russland 2022 einordnen.

## Einordnung

SWIFT ist faktisches Monopol für internationalen Interbank-Nachrichtenaustausch — technisches Fundament und geopolitisches Instrument zugleich.

## Inhalt

### Grundstruktur

- **Rechtsform:** Belgische Genossenschaft (cooperative society), La Hulpe, gegründet 1973
- **Mitglieder:** 11.000+ Finanzinstitute in 200+ Ländern
- **Funktion:** Sicheres Nachrichtennetz — überträgt Zahlungsanweisungen, **kein Geld**
- **Oversight:** National Bank of Belgium (Lead), G10-Zentralbanken (kooperativ)

### SWIFTNet-Dienste

| Dienst | Typ | Nachrichten |
|---|---|---|
| **FIN** | Store-and-Forward | MT103, MT202 (legacy) |
| **InterAct** | Echtzeit Request/Response | MX (pacs.008), gpi-Tracker |
| **FileAct** | Bulk-Dateiübertragung | pain.001, camt.053 Batches |
| **Browse** | Web-Portal | gpi Tracker, KYC Registry |

### MT-Nachrichtenkategorien (Auswahl)

| Kategorie | Bereich | Wichtig |
|---|---|---|
| Cat. 1 | Kundenzahlungen | MT103 |
| Cat. 2 | Bankzahlungen | MT202, MT202 COV |
| Cat. 3 | Devisen | MT300 FX Confirmation |
| Cat. 5 | Wertpapiere | MT540–599 |
| Cat. 9 | Kontoauszüge | MT910, MT940, MT950 |

### Geopolitik und CBPR+

**Iran 2012:** EU/US-Druck → SWIFT schloss iranische Banken aus → erhebliche wirtschaftliche Wirkung (als „finanzielle Nuklearoption" bezeichnet).

**Russland 2022:** Nach Ukraine-Invasion Ausschluss mehrerer russischer Banken (u.a. Sberbank, VTB). Russland entwickelte SPFS, China investiert in CIPS als Reaktion.

**CBPR+ Timeline:**
- Nov. 2022: Coexistenz-Phase (MT und MX parallel)
- Nov. 2025: Ende Coexistenz — MX-Standard für grenzüberschreitende SWIFT-Zahlungen

## Ablauf / Prozess

```mermaid
graph TD
    subgraph Governance
        NBB[National Bank of Belgium<br/>Lead Overseer]
        G10[G10 Zentralbanken<br/>Cooperative Oversight]
        Board[SWIFT Board]
    end

    subgraph SWIFTNet
        FIN[FIN<br/>MT Store-and-Forward]
        IA[InterAct<br/>Echtzeit MX]
        FA[FileAct<br/>Bulk-Daten]
    end

    NBB --> Board
    G10 --> Board
    Board --> FIN
    Board --> IA
    Board --> FA

    FIN --> MT103[MT103 Kundenzahlung]
    FIN --> MT202[MT202 Bankzahlung]
    IA --> pacs008[pacs.008 ISO 20022]
```

## Häufige Missverständnisse

**„SWIFT überweist Geld."** SWIFT überträgt nur Informationen. Geld bewegt sich über Korrespondenzbanken-Konten und wird in RTGS-Systemen (T2, Fedwire) final abgewickelt.

**„SWIFT-Ausschluss ist vollständig reversibel."** Ausschlüsse können rückgängig gemacht werden (Iran nach JCPOA 2015), aber die wirtschaftliche Wirkung und entwickelte Alternativen bleiben.

## Querverweise

- Voraussetzung: [Korrespondenzbanken](../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md)
- Vertiefung: [SWIFT MT-Nachrichten](swift-mt-nachrichten.md), [SWIFT gpi](swift-gpi.md)
- Verwandte Themen: [Internationale Zahlungssysteme](internationale-zahlungssysteme-ueberblick.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT Annual Review](https://www.swift.com/about-us/annual-review) | Offizielle Publikation | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: SWIFT Oversight](https://www.bis.org/cpmi/) | BIS-Aufsichtsbericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist SWIFT rechtlich, und was unterscheidet FIN von InterAct?
2. Warum hatte der SWIFT-Ausschluss iranischer Banken 2012 so erhebliche wirtschaftliche Wirkung?
3. Was bedeutet das Ende der CBPR+-Coexistenz-Phase (November 2025) für SWIFT-Banken?
