---
title: "Korrespondenzbanken — Vertiefung"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "SWIFT: Correspondent Banking Data Report 2023"
  - "BIS CPMI: Correspondent Banking (2016)"
  - "FSB: Action Plan to Assess and Address the Decline in Correspondent Banking (2021)"
verwandte_themen:
  - "../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md"
  - "chips-fedwire.md"
  - "swift-netzwerk-governance.md"
---

# Korrespondenzbanken — Vertiefung

## Lernziel

> - Mehrstufige Korrespondenzbankketten beschreiben und ihre Probleme (Kosten, Transparenz) benennen.
> - Derisking-Trend: Ursachen, regulatorische Auslöser und Konsequenzen für Entwicklungsländer erklären.
> - Drei Korrespondenzmodelle (bilateral, Hub-and-Spoke, Nesting) unterscheiden.

## Einordnung

Das Korrespondenzbankgeschäft ist das Rückgrat des internationalen Zahlungsverkehrs, steht aber unter Druck durch prohibitiv hohe Compliance-Kosten. Zwischen 2011 und 2022 sank die Anzahl aktiver Korrespondenzbeziehungen um ~25–30%.

## Inhalt

### Drei Modelle

| Modell | Beschreibung | Vorteil / Risiko |
|---|---|---|
| **Bilateral** | Bank A und B unterhalten direkte Konten | Effizient für starke bilaterale Ströme |
| **Hub-and-Spoke** | Großbank (Hub) als regionaler Korrespondent | Abhängigkeit — kündigt Hub, verlieren viele Banken gleichzeitig |
| **Nesting** | Regulierte Bank erlaubt weniger regulierter Bank Nutzung ihrer Beziehungen | FATF empfiehlt Vermeidung — kein Durchblick auf Endkunden |

### Derisking — Ursachen

Rückzug aus Korrespondenzbeziehungen wegen negativem Kosten/Ertrags-Verhältnis:

**Auslöser — Strafzahlungen:**
- HSBC (2012): 1,9 Mrd. USD (Mexiko-Kartell)
- BNP Paribas (2014): 8,9 Mrd. USD (Sudan, Kuba, Iran)

**Mechanismus:** FATF fordert „Know Your Counterparty's Customer" (KYCC) — Kunden der Korrespondenten kennen. Bei Banken in Risiko-Jurisdiktionen kaum praktikabel → Kündigung der Beziehung.

**US PATRIOT Act:** Da USD-Zahlungen durch US-Systeme laufen, unterliegen sie de facto US-Recht — extraterritoriale Wirkung auf alle USD-verarbeitenden Banken.

### Konsequenzen des Derisking

| Betroffene Gruppe | Konsequenz |
|---|---|
| Banken in Entwicklungsländern | Verlieren Korrespondenzbeziehungen |
| Money Service Businesses (MSBs) | Bankkonten werden gekündigt |
| NGOs / Hilfsorganisationen | Überweisungen in Krisengebiete erschwert |
| Remittance-Sender | Höhere Kosten, weniger Optionen |

**SWIFT KYC Registry:** Zentraler KYC-Datenaustausch — Banken hinterlegen Compliance-Dokumentation einmalig, nutzen sie für mehrere Partner.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Auftraggeber as Auftraggeber<br/>(Deutschland)
    participant DB as Deutsche Bank Frankfurt
    participant DBUSA as Deutsche Bank USA<br/>(New York)
    participant CHIPS as CHIPS
    participant CityNY as Citibank New York<br/>(Korrespondent für Ghana)
    participant GhanaBankAcc as Ghana Commercial Bank<br/>Accra
    participant Empfaenger as Empfänger<br/>(Ghana)

    Auftraggeber->>DB: USD 10.000 nach Ghana
    DB->>DBUSA: SWIFT pacs.009
    DBUSA->>CHIPS: USD 10.000 → Citibank NY
    Note over CHIPS: Multilaterales Netting
    CHIPS->>CityNY: Settlement USD 10.000
    CityNY->>GhanaBankAcc: pacs.008 (Kundenzahlung)
    GhanaBankAcc->>Empfaenger: GHS-Gegenwert gutgeschrieben
```

## Häufige Missverständnisse

**„Derisking ist nur ein Compliance-Problem."** Ursache ist das negative Kosten/Ertrags-Verhältnis: Compliance-Kosten übersteigen Erträge bei kleinen Banken in Risiko-Jurisdiktionen strukturell.

**„Jede Bank hat direkte Korrespondenzbeziehungen weltweit."** Nur Großbanken. Viele mittelgroße Banken nutzen „Super-Korrespondenten" — mehrstufige Ketten sind die Regel.

## Querverweise

- Voraussetzung: [Korrespondenzbanken Grundlagen](../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md)
- Vertiefung: [SWIFT gpi](swift-gpi.md), [Sanktionsprüfung](sanktionspruefung-azv.md)
- Verwandte Themen: [CHIPS und Fedwire](chips-fedwire.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT: Correspondent Banking Data Report](https://www.swift.com/our-solutions/compliance-and-shared-services/banking/correspondent-banking) | SWIFT-Analyse | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Correspondent Banking (2016)](https://www.bis.org/cpmi/publ/d147.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was versteht man unter Derisking, und welche regulatorischen Ereignisse haben es beschleunigt?
2. Warum ist das Nesting-Modell regulatorisch problematisch?
3. Welche Konsequenzen hat Derisking für Entwicklungsländer und Remittance-Empfänger?
