---
title: "Korrespondenzbanken — Vertiefung"
stufe: 4
kategorie: "Internationaler Zahlungsverkehr"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "SWIFT: Correspondent Banking Data Report 2023"
  - "BIS CPMI: Correspondent Banking (2016)"
  - "FSB: Action Plan to Assess and Address the Decline in Correspondent Banking (2021)"
  - "Bundesbank: Korrespondenzbankgeschäft"
verwandte_themen:
  - "../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md"
  - "chips-fedwire.md"
  - "swift-netzwerk-governance.md"
---

# Korrespondenzbanken — Vertiefung

## Lernziel

> - Die Funktionsweise von Korrespondenzbankbeziehungen auf professionellem Niveau erklären.
> - Den Derisking-Trend und seine Ursachen sowie Folgen für Entwicklungsländer und MSBs vollständig beschreiben.
> - Die verschiedenen Modelle (bilateral, Netzwerk, Hub-and-Spoke) unterscheiden.
> - Den SWIFT GPI-Einfluss auf Transparenz im Korrespondenzbankgeschäft einordnen.

## Einordnung

Das Korrespondenzbankgeschäft ist das Rückgrat des internationalen Zahlungsverkehrs, steht aber unter erheblichem Druck durch regulatorische Compliance-Kosten und Derisking. Das Verständnis der Tiefenstruktur — über Nostro/Vostro-Grundlagen hinaus — ist für Zahlungsverkehrsprofis unerlässlich.

## Inhalt

### Grundstruktur: Reminiscence of Nostro/Vostro

**Ausgangspunkt:** Eine Bank kann nicht in jedem Land der Welt direkt an lokalen Zahlungssystemen teilnehmen. Sie benötigt lokale Korrespondenten.

**Nostro-Konto (Our account with you):** Konto, das Bank A bei Bank B unterhält. Aus Sicht von Bank A: Nostro ("unser Konto bei euch"). Aus Sicht von Bank B: Vostro ("euer Konto bei uns").

**Grundmechanismus:** Wenn deutsche Exporteur GmbH 500.000 USD aus New York empfangen soll:
1. US-Auftraggeber beauftragt seine Bank (z.B. JPMorgan)
2. JPMorgan kennt Bankverbindung des deutschen Exporteurs nicht direkt
3. JPMorgan hat Korrespondenzbeziehung mit Deutsche Bank USA
4. Deutsche Bank USA leitet über interne Konten zu Deutsche Bank Frankfurt
5. Deutsche Bank Frankfurt schreibt dem Exporteur gut

### Mehrstufige Korrespondenzbankketten

In vielen Ländern reicht ein einstufiges Korrespondenzverhältnis nicht aus. Es entstehen Ketten:

**Beispiel: Deutsche Bank → Bank in Äthiopien**

```
Deutsche Bank Frankfurt
    ↓ (Korrespondent für ETB)
Commerzbank Frankfurt / Citibank
    ↓ (USD-Korrespondent für Äthiopien)
Citibank New York
    ↓ (USD-Clearing via CHIPS)
Commercial Bank of Ethiopia (New York Representative Office)
    ↓ (Interne Weiterleitung)
Commercial Bank of Ethiopia Addis Abeba
    ↓
Empfänger-Konto
```

**Problem mehrstufiger Ketten:**
- Jede Bank in der Kette zieht Gebühren ab (oft unklar, wie viel beim Empfänger ankommt)
- Jede Bank prüft Compliance (AML, Sanktionen) — Fehler einer Bank kann die gesamte Kette aufhalten
- Transparenz über Gebühren und Ausführungszeiten fehlt (vor SWIFT gpi)
- Kapital wird in Nostro-Konten "eingefroren" (Liquiditätsbindung)

### Modelle im Korrespondenzbankgeschäft

**Modell 1: Bilaterales Korrespondenzverhältnis**
Bank A und Bank B unterhalten direkte Korrespondenzbeziehungen — beide führen Konten beim anderen. Effizient für häufige bilaterale Zahlungsströme (z.B. deutsch-amerikanische Handelsbeziehungen).

**Modell 2: Netzwerk-Modell (Hub-and-Spoke)**
Eine große Bank (Hub) fungiert als regionaler Korrespondent für viele kleinere Banken in einer Region. Beispiel: Citibank oder Standard Chartered als Hub für subsaharische Afrikabanken.

**Vorteil:** Kleinere Banken müssen nicht mit jeder Gegenpartei direkt eine Beziehung aufbauen.
**Nachteil:** Abhängigkeit vom Hub — wenn der Hub das Korrespondenzverhältnis kündigt (Derisking), sind viele Banken gleichzeitig betroffen.

**Modell 3: Passthrough / Nesting**
Eine regulierte Bank (A) erlaubt einer weniger regulierten Bank (B), deren Korrespondenzbeziehungen zu nutzen — ohne dass A direkten Blick auf B's Kunden hat. Regulatorisch problematisch: FATF empfiehlt, Nesting zu vermeiden.

### Derisking — Der strukturelle Rückzug

**Definition:**
Derisking bezeichnet den Rückzug von Banken aus Korrespondenzbankbeziehungen, die als zu risikoreich eingestuft werden — typischerweise aufgrund prohibitiv hoher Compliance-Kosten im Verhältnis zu den Erträgen.

**Ursachen:**

**1. Regulatorischer Druck nach 2008–2012:**
Massive Strafzahlungen gegen US- und europäische Großbanken für AML-Verstöße im Korrespondenzbankgeschäft:
- HSBC (2012): 1,9 Milliarden USD (Mexiko-Kartell-Zahlungen)
- Standard Chartered (2012): 667 Millionen USD (Iran-Sanktionsumgehung)
- BNP Paribas (2014): 8,9 Milliarden USD (Sudan, Kuba, Iran)
- Deutsche Bank (2015): 258 Millionen USD (sanktionierte Länder)

**2. FATF-Empfehlungen und Correspondent Banking Due Diligence:**
Banken müssen "Know Your Counterparty's Customer" (KYCC) durchführen — die Kunden ihrer Korrespondenten kennen. Bei großen Banken in Risiko-Jurisdiktionen ist dies kaum praktikabel.

**3. US PATRIOT Act und extraterritoriale Wirkung:**
Wegen der USD-Dominanz unterliegen de facto alle USD-Transaktionen US-Recht — US-Strafverfolgungsbehörden können auch auf ausländische Banken zugreifen, die USD verarbeiten.

**Konsequenzen des Derisking:**

| Betroffene Gruppe | Konsequenz |
|---|---|
| Banken in Entwicklungsländern | Verlieren Korrespondenzbeziehungen, können internationale Zahlungen nicht mehr verarbeiten |
| Money Service Businesses (MSBs) | Bankkonten werden gekündigt (Banking für Remittance-Anbieter) |
| NGOs/Hilfsorganisationen | Überweisungen in Krisengebiete erschwert (z.B. Somalia, Jemen) |
| Karibikinsel-Staaten | Verlieren teilweise alle Korrespondenten |
| Remittance-Sender | Höhere Kosten, weniger Optionen für Geldtransfers in Heimatländer |

**SWIFT-Daten zur Entwicklung:**
SWIFT's Correspondent Banking Data Reports zeigen: Zwischen 2011 und 2022 sank die Anzahl aktiver Korrespondenzbankenbeziehungen (Korridore mit aktiver Nutzung) um ca. 25–30%. Besonders betroffen: Afrika, Ozeanien, einige Karibikstaaten.

### FSB und G20 Reaktion

**FSB Action Plan (2015, aktualisiert 2021):**
Der Financial Stability Board koordiniert das globale Derisking-Problem:
1. **FATF-Klarstellungen:** Clarification, dass risikobasierter Ansatz nicht alle Korrespondenzverhältnisse in Risiko-Ländern erfordert
2. **LEI-Nutzung:** Legal Entity Identifier zur Identifikation
3. **Informationsaustausch:** KYC-Utilities (z.B. Refinitiv KYC, SWIFT KYC Registry) reduzieren Doppelarbeit
4. **Kapazitätsaufbau:** Technische Hilfe für Jurisdiktionen mit schwacher Compliance-Infrastruktur

**SWIFT KYC Registry:**
SWIFT betreibt eine zentrale KYC-Datenbank, in der Banken ihre Compliance-Dokumentation hinterlegen. Korrespondenzbanken können KYC-Daten einmalig einstellen und mehrfach für verschiedene Partner nutzen.

### Nostro-Konten: Liquiditätsbindung und Optimierung

Ein oft unterschätztes Problem im Korrespondenzbankgeschäft: Kapital liegt ungenutzt in Nostro-Konten gebunden.

**Schätzung (SWIFT/McKinsey):** Ca. 27 Billionen USD weltweit in Nostro-Konten — davon bis zu 5 Billionen USD als ungenutzte Überschussliquidität.

**Optimierungsansätze:**
1. **Intraday-Netting:** Zahlungen zwischen Korrespondenten am Ende des Tages aufrechnen
2. **SWIFT gpi:** Echtzeit-Tracking reduziert Unsicherheit, wie viel Guthaben nötig ist
3. **Pay-on-behalf-of-Strukturen:** Zentrale Treasury-Abteilungen managen Nostro-Konten für mehrere Tochtergesellschaften
4. **CBDC-Visionen:** Hypothetisch: Wholesale-CBDCs könnten Nostro-Konten ersetzen

### Technische Abwicklung: vostro-Kontoführung

Eine Bank, die Korrespondentendienste anbietet (die "Korrespondentbank"), führt Vostro-Konten für ihre "Respondent Banks" (die sendenden/empfangenden Banken).

**Kontobuchung bei eingehender Zahlung:**
1. Korrespondentbank (z.B. Citibank) empfängt Zahlung via CHIPS
2. Citibank schreibt das Vostro-Konto der Respondent Bank gut
3. Citibank sendet MT910 oder camt.054 (Gutschriftsanzeige) an Respondent Bank
4. Respondent Bank bucht intern auf dem entsprechenden Kundenkonto

**Kontobuchung bei ausgehender Zahlung:**
1. Respondent Bank gibt Zahlungsauftrag (MT103 oder pacs.008) an Citibank
2. Citibank belastet Vostro-Konto der Respondent Bank
3. Citibank wickelt Zahlung über CHIPS/Fedwire ab
4. MT900 oder camt.054 (Lastschriftsanzeige) an Respondent Bank

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant Auftraggeber as Auftraggeber<br/>(Deutschland)
    participant DB as Deutsche Bank Frankfurt
    participant DBUSA as Deutsche Bank USA<br/>(New York)
    participant CHIPS as CHIPS
    participant CityNY as Citibank New York<br/>(Korrespondent für Ghana)
    participant GhanaBank as Ghana Bank<br/>in New York (Rep.)
    participant GhanaBankAcc as Ghana Commercial Bank<br/>Accra
    participant Empfaenger as Empfänger<br/>(Ghana)

    Auftraggeber->>DB: USD 10.000 nach Ghana senden
    DB->>DBUSA: SWIFT MT202 (USD-Überweisung)
    DBUSA->>CHIPS: Zahlung an Citibank NY

    Note over CHIPS: CHIPS multilaterales<br/>Netting + Finalität

    CHIPS->>CityNY: Settlement USD 10.000
    CityNY->>GhanaBank: MT103 (Kundenzahlung)<br/>Belastung Vostro-Konto Ghana Bank

    Note over GhanaBank,GhanaBankAcc: Interne Weiterleitung<br/>(SWIFT oder lokales System)

    GhanaBankAcc->>Empfaenger: GHS-Gegenwert gutgeschrieben
```

## Häufige Missverständnisse

**1. "Derisking ist nur ein Compliance-Problem"**
Derisking hat fundamentale wirtschaftliche Ursachen: Das Kosten/Ertrags-Verhältnis ist bei kleinen Banken in Risiko-Jurisdiktionen negativ. Compliance-Anforderungen machen das Geschäft unwirtschaftlich — nicht "falsch".

**2. "Nostro-Konten sind immer mit ausreichend Kapital gefüllt"**
In der Praxis ist Nostro-Kontosteuerung eine komplexe Liquiditätsmanagement-Aufgabe. Zu wenig Guthaben führt zu Zahlungsausfällen, zu viel bindet teures Kapital. Intraday-Liquiditätssteuerung ist ein eigenständiges Fachgebiet.

**3. "Jede Bank hat direkte Korrespondenzbeziehungen mit allen wichtigen Ländern"**
Nur Großbanken unterhalten Direktbeziehungen weltweit. Viele mittelgroße Banken nutzen ihrerseits größere Banken als "Super-Korrespondenten" — mehrstufige Ketten sind die Regel, nicht die Ausnahme.

## Querverweise

- Voraussetzung: [Korrespondenzbanken Grundlagen](../stufe-1-fundamentals/korrespondenzbanken-nostro-vostro.md)
- Vertiefung: [SWIFT gpi](swift-gpi.md), [Sanktionsprüfung](sanktionspruefung-azv.md)
- Verwandte Themen: [CHIPS und Fedwire](chips-fedwire.md), [AML-Grundlagen](../stufe-5-compliance/aml-grundlagen.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [SWIFT: Correspondent Banking Data Report](https://www.swift.com/our-solutions/compliance-and-shared-services/banking/correspondent-banking) | SWIFT-Analyse | ⭐⭐⭐⭐⭐ |
| [BIS CPMI: Correspondent Banking (2016)](https://www.bis.org/cpmi/publ/d147.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [FSB: Action Plan Correspondent Banking](https://www.fsb.org/work-of-the-fsb/financial-innovation-and-structural-change/correspondent-banking/) | FSB-Arbeitsprogramm | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Beschreiben Sie eine dreistufige Korrespondenzbankkette für eine EUR-zu-THB-Zahlung von einer deutschen Bank zu einer Thai-Bank.
2. Was versteht man unter Derisking im Korrespondenzbankgeschäft, und welche regulatorischen Ereignisse haben es beschleunigt?
3. Warum ist das Nesting-Modell regulatorisch problematisch, und was empfiehlt die FATF?
4. Wie viel Kapital ist schätzungsweise global in Nostro-Konten gebunden, und welche Optimierungsansätze gibt es?
5. Welche Konsequenzen hat Derisking für Entwicklungsländer und Remittance-Empfänger?
