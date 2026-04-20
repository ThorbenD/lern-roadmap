---
title: "Korrespondenzbanken, Nostro- und Vostro-Konten"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS CPMI: Correspondent banking (2016)"
  - "FATF: Derisking in Practice (2021)"
  - "World Bank: Withdrawal from Correspondent Banking (2015)"
verwandte_themen:
  - "konten-buchungslogik.md"
  - "swift-netzwerk-governance.md"
  - "korrespondenzbanken-vertieft.md"
---

# Korrespondenzbanken, Nostro- und Vostro-Konten

## Lernziel

> - Das Korrespondenzbanken-Netzwerk und seine Notwendigkeit erläutern.
> - Nostro- und Vostro-Konto präzise unterscheiden und mit Buchungsbeispielen belegen.
> - Eine Cross-Border-Zahlungskette nachvollziehen und das Derisking-Phänomen einordnen.

## Einordnung

Da es keine globale Zentralbank für alle Währungen gibt, behelfen sich Banken durch bilaterale Kontenbeziehungen. Korrespondenzbanken sind das Rückgrat des internationalen Zahlungsverkehrs — mit wachsenden Compliance-Kosten (Derisking).

## Inhalt

### Nostro vs. Vostro — dasselbe Konto, zwei Perspektiven

| Begriff | Bedeutung | Bilanzposition |
|---|---|---|
| **Nostro** („unser Konto bei euch") | Konto, das Bank A bei Korrespondenzbank B führt | Aktivposten bei Bank A (Forderung) |
| **Vostro** („euer Konto bei uns") | Gleiches Konto aus Sicht von Bank B | Passivposten bei Bank B (Verbindlichkeit) |

**Warum werden Korrespondenzbanken gebraucht?**
- USD-Settlement erfordert ein Konto bei einer Fed-Kontoinhaber-Bank (Fedwire/CHIPS-Zugang)
- Kleinere Banken können nicht in allen Ländern direkte Konten führen
- Fremdwährungszahlungen erfordern lokale Liquidität

### Beispielkette: DE → Mexiko (EUR → MXN)

```
DE-Firma → Deutsche Bank (EUR belastet, FX: EUR/USD)
→ JPMorgan Chase NYC (USD, via CHIPS/Fedwire)
→ Banamex Mexiko (USD empfangen, FX: USD/MXN)
→ Mexikanischer Lieferant (MXN gutgeschrieben)
```
Kosten: Transaktionsgebühren + FX-Spreads + Lifting Charges jeder Zwischenbank.

### Derisking

Banken beenden Korrespondenzbeziehungen, wenn AML/KYC-Aufwand den Ertrag übersteigt:
- **Ursache:** US-Behörden verhängten Milliardenstrafen (BNP Paribas 2014: 8,9 Mrd. USD)
- **Folge:** Entwicklungsländer (Subsahara, Karibik) verlieren Bankzugang; Remittances werden teurer oder unmöglich
- **FATF-Greylist:** Gelistete Länder verlieren besonders stark Korrespondenzbeziehungen

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant KD as Deutsches Unternehmen
    participant DB as Deutsche Bank (DE)
    participant JPM as JPMorgan Chase (NYC)
    participant BAM as Banamex (MEX)
    participant MEX as Mexikanischer Lieferant

    KD->>DB: EUR-Überweisung 50.000 EUR
    Note over DB: FX: EUR→USD<br/>Belastung Nostro bei JPM

    DB->>JPM: MT103 (SWIFT) / USD 54.250
    Note over JPM: Belastung Vostro von DB<br/>Weiterleitung via CHIPS

    JPM->>BAM: USD-Transfer via CHIPS
    Note over BAM: FX: USD→MXN

    BAM->>MEX: MXN-Gutschrift
    Note over KD,MEX: Dauer: 1–3 Bankarbeitstage
```

## Häufige Missverständnisse

**„SWIFT macht das Settlement."**
SWIFT überträgt Zahlungsanweisungen (Clearing). Das Settlement erfolgt über Nostro/Vostro-Konten und Korrespondenzbanken. SWIFT ohne Korrespondenzbanken funktioniert nicht.

**„Derisking betrifft nur Entwicklungsländer."**
Derisking betrifft auch kleinere europäische Banken und E-Geld-Institute — wenn eine Großbank eine Beziehung beendet, kann die betroffene Bank ihren Kunden oft keine Fremdwährungszahlungen mehr anbieten.

## Querverweise

- Vertiefung: [Korrespondenzbanken vertieft](../stufe-4-international/korrespondenzbanken-vertieft.md), [SWIFT gpi](../stufe-4-international/swift-gpi.md)
- Verwandte Themen: [Konten und Buchungslogik](konten-buchungslogik.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Correspondent banking (2016)](https://www.bis.org/cpmi/publ/d147.htm) | BIS | ⭐⭐⭐⭐⭐ |
| [FATF: Derisking in Practice (2021)](https://www.fatf-gafi.org/content/dam/fatf-gafi/reports/Derisking-in-Practice.pdf) | FATF | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Definieren Sie Nostro- und Vostro-Konto präzise — warum handelt es sich um dasselbe Konto?
2. Warum benötigt eine europäische Bank für USD-Zahlungen zwingend eine US-Korrespondenzbank?
3. Was versteht man unter Derisking, und welche Folgen hat es für Entwicklungsländer und kleinere Institute?
