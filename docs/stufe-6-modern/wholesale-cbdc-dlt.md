---
title: "Wholesale CBDC & DLT-Interbanken-Settlement"
stufe: 6
kategorie: "Modern Payment Technologies"
status: "draft"
letzte_pruefung: "2026-03-21"
quellen:
  - "BIS Innovation Hub – mBridge: Connecting Economies Through CBDC (2022)"
  - "BIS – Project Helvetia Phase III: Settling tokenised assets in wCHF (2023)"
  - "BIS – Project Jura: Cross-border settlement using wholesale CBDC (2021)"
  - "Deutsche Bundesbank – Trigger-Lösung für DLT-Plattformen (2021)"
  - "ECB – Report on a digital euro (2020) and Eurosystem DLT trials (2024)"
verwandte_themen:
  - "./tokenisierte-bankeinlagen.md"
  - "./digitaler-euro-cbdc.md"
  - "./rwa-tokenisierung.md"
---

# Wholesale CBDC & DLT-Interbanken-Settlement

## Lernziel

> - Den Unterschied zwischen Retail CBDC und Wholesale CBDC (wCBDC) erklären und jeweils
>   typische Use Cases benennen.
> - Die wichtigsten internationalen wCBDC-Projekte (mBridge, Helvetia, Jura, Agora) beschreiben:
>   Teilnehmer, Ziel, Status und technische Basis.
> - Die Bundesbank Trigger-Lösung als deutschen Beitrag zur DLT-Integration in TARGET2/T2
>   erklären und von echtem wCBDC abgrenzen.
> - Die Relevanz von wCBDC für den Auslandszahlungsverkehr (AZV) und die Eliminierung von
>   Herstatt-Risiko und Correspondent-Banking-Ineffizienz bewerten.

## Einordnung

Central Bank Digital Currencies (CBDCs) werden üblicherweise in zwei Kategorien unterteilt:

**Retail CBDC:** Digitales Zentralbankgeld für die allgemeine Bevölkerung. Beispiel: Digitaler
Euro (in Exploration), E-CNY (China, im Rollout). Direkte Interaktion zwischen Zentralbank
und Bürger/Unternehmen.

**Wholesale CBDC (wCBDC):** Digitales Zentralbankgeld ausschließlich für Finanzinstitutionen
(Geschäftsbanken, Zahlungsinfrastrukturen). Kein Zugang für Privatpersonen. Ziel:
Verbesserung der Interbanken-Zahlungsabwicklung, Cross-Border-Settlement, Eliminierung von
Abwicklungsrisiken.

Wholesale CBDC ist kein völlig neues Konzept — Zentralbankreserven sind faktisch eine Form
digitalen Zentralbankgeldes für Banken. Die Innovation liegt in der DLT-basierten
Programmierbarkeit und der Interoperabilität zwischen verschiedenen Währungsräumen und
DLT-Systemen.

## Inhalt

### mBridge — Multilaterales Cross-Border wCBDC-Projekt

**Projektdetails:**
- Initiiert: BIS Innovation Hub (2021), gemeinsam mit vier Zentralbanken
- Teilnehmer: People's Bank of China (PBOC), Hong Kong Monetary Authority (HKMA),
  Bank of Thailand (BOT), Central Bank of UAE (CBUAE)
- Ziel: Grenzüberschreitendes Interbanken-Settlement in jeweiliger Heimatwährung (CNY, HKD,
  THB, AED) ohne US-Dollar-Korrespondenzbanken

**Technische Basis:**
Eigens entwickelter Distributed Ledger: mBridge Ledger (inspiriert von, aber nicht identisch mit
Ethereum). Byzantinisches Fehlertoleranz-Konsensprotokoll (aBFT). Jede Zentralbank betreibt
eigene Knoten auf dem gemeinsamen Netzwerk.

**Wichtige Meilensteine:**
- 2021: Konzeptphase und erste technische Tests
- 2022: Pilot-Transaktionen mit echtem Wert zwischen den vier Teilnehmern
- September 2022: 20 Banken aus 4 Ländern, $22 Mio. in 164 Transaktionen in 4 Wochen
- Juni 2024: „Minimum Viable Product" Status erklärt — erste wCBDC-Plattform weltweit mit MVP

**Geopolitische Einordnung:**
mBridge wird kritisch beobachtet, da es die US-Dollar-Dominanz im Interbanken-Zahlungsverkehr
umgehen könnte. China ist Gründungsmitglied, und eine Ausweitung auf weitere Länder (BRICS+)
wird diskutiert. US-Kongressmitglieder haben Bedenken geäußert.

### Project Helvetia — Schweizer Nationalbank & SIX

**Projektphasen:**
- **Phase I (2020, BIS + SNB + SIX):** Nachweis, dass tokenisierte Vermögenswerte gegen
  wCHF (wholesale CHF CBDC) auf der SIX Digital Exchange (SDX) abgewickelt werden können.
- **Phase II (2021–2022, BIS + SNB + SIX + Geschäftsbanken):** Integration mit RTGS-System
  SIC. Tokenisierte Anleihen werden gegen wCHF DvP-gesettled.
- **Phase III (2023, SNB + SIX + 6 Geschäftsbanken):** Produktivbetrieb! SNB stellte erstmals
  echtes wCHF für die Abwicklung tokenisierter Wertpapiere auf SDX zur Verfügung. Sechs Banken
  (Goldman Sachs, Citi, Credit Suisse, Basler KB, etc.) nutzten echtes wCHF für echte Transaktionen.

**Bedeutung:**
Helvetia Phase III ist das erste Praxisbeispiel einer Zentralbank, die echtes wCBDC für
produktiven institutionellen Einsatz zur Verfügung stellte. SIX Digital Exchange ist damit
weltweit die erste regulierte Börse mit nativer wCBDC-Abwicklung.

### Project Jura — Grenzüberschreitendes wCBDC (EUR/CHF)

**Details (2021, BNF + SNB + BIS + private Banken):**
Banque de France, Swiss National Bank und BIS Innovation Hub demonstrierten grenzüberschreitendes
FX-Settlement zwischen EUR und CHF — je tokenisiert als wCBDC auf einer gemeinsamen DLT-Plattform
(R3 Corda). Durchgeführt von Credit Suisse, Natixis und UBS.

**Technisch:**
- Tokenisierter EUR (wEUR) auf Corda: Ausgabe durch Banque de France
- Tokenisierter CHF (wCHF) auf Corda: Ausgabe durch SNB
- Atomare PvP (Payment vs. Payment) FX-Transaktion: EUR und CHF werden gleichzeitig getauscht —
  kein Herstatt-Risiko

**Bedeutung:**
Erster Nachweis, dass zwei unabhängige Zentralbanken ihre wCBDC auf einer gemeinsamen Plattform
für Cross-Border FX nutzen können — eliminiert FX-Abwicklungsrisiko (Herstatt-Risiko).

### Deutsche Bundesbank — Trigger-Lösung

**Konzept:**
Die Bundesbank entwickelte die Trigger-Lösung als pragmatischen Ansatz: Keine echte DLT-basierte
CBDC, sondern ein Verbindungsmechanismus zwischen DLT-Plattformen und dem bestehenden
Echtzeit-Bruttoabwicklungssystem TARGET2 (jetzt T2).

**Funktionsweise:**
1. Smart Contract auf DLT-Plattform (z. B. Ethereum, R3 Corda) löst einen „Trigger" aus
2. Trigger-Lösung leitet die Zahlung an T2 weiter
3. T2 führt die tatsächliche Zahlung in Zentralbankgeld aus (kein Token-Transfer!)
4. Bestätigung zurück an DLT-Plattform

**Vorteil:** DLT-Projekte können sofort echtes Zentralbankgeld für DvP-Settlement nutzen,
ohne auf ein echtes wCBDC-System zu warten. Die Regulierung und Infrastruktur von T2 bleibt
unverändert.

**Genutzt von:** EIB-Digitalanleihe, KfW-DLT-Piloten, verschiedene Eurosystem-Exploratory-Work-
Teilnehmer (2024). Die Bundesbank ist technisch der Vorreiter in der EU für DLT-Integration.

### Eurosystem DLT Exploratory Work (2024)

Die EZB koordinierte 2024 „Exploratory Work" mit nationalen Zentralbanken (inkl. Bundesbank):
40 DLT-Transaktionen wurden über verschiedene Verbindungstechnologien abgewickelt:
- Bundesbank Trigger-Lösung
- Banque de France DEEP (Distributed Event-driven Economic Platform)
- Banca d'Italia TIPS Hash Link

Ergebnis: Technische Machbarkeit bestätigt, aber keine Entscheidung über produktives wCBDC.
EZB: Entscheidung über Retail-CBDC bis 2025 geplant (Digitaler Euro); wCBDC separat evaluiert.

### Vergleich: wCBDC-Projekte im Überblick

| Projekt | Zentralbanken | Währungen | Chain/DLT | Status (2024) |
|---|---|---|---|---|
| mBridge | PBOC, HKMA, BOT, CBUAE | CNY, HKD, THB, AED | mBridge Ledger | MVP live |
| Helvetia III | SNB | CHF | SDX (eigene DLT) | Produktiv (2023) |
| Jura | SNB, BNF | CHF, EUR | R3 Corda | Pilot abgeschlossen |
| Agora | 7 ZBs inkl. Fed, ECB | Multi | TBD | Design-Phase |
| Trigger-Lösung | Bundesbank | EUR | Via T2 | Produktiv (kein echtes wCBDC) |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant BankDE as Deutsche Bank (DE)
    participant mBridge as mBridge Ledger
    participant BankHK as HSBC Hong Kong
    participant PBOC as PBOC (CN-Knoten)
    participant Bundesbank as Bundesbank (DE-Knoten)

    BankDE->>Bundesbank: EUR→wEUR mint request
    Bundesbank->>mBridge: wEUR-Token ausgeben (EUR 5 Mio.)
    BankDE->>mBridge: Transfer wEUR→wHKD (FX-Transaktion)
    mBridge->>mBridge: Atomares PvP: wEUR↔wHKD gleichzeitig
    mBridge->>BankHK: wHKD gutschreiben
    BankHK->>PBOC: wHKD einlösen → HKD-Auszahlung
    Note over BankDE,BankHK: Kein Herstatt-Risiko, kein Korrespondenzbank, Sekunden
```

## Häufige Missverständnisse

**Missverständnis 1: „Wholesale CBDC ist dasselbe wie der Digitale Euro."**
Richtigstellung: Der Digitale Euro ist ein **Retail** CBDC-Konzept für Bürger und Unternehmen.
Wholesale CBDC ist ausschließlich für Finanzinstitutionen im Interbanken-Verkehr. Beide sind
eigenständige, parallel laufende Projekte mit unterschiedlichen Zielen und Nutzergruppen.

**Missverständnis 2: „Die Bundesbank Trigger-Lösung ist ein echtes wCBDC."**
Richtigstellung: Die Trigger-Lösung ist ein Brückenmechanismus zwischen DLT-Plattformen und
dem bestehenden T2-System. Es werden keine Token übertragen — T2-Überweisungen in Zentralbank-
buchgeld bleiben das Settlement-Medium. Echter wCBDC würde Token auf der DLT-Plattform selbst
repräsentieren. Die Bundesbank unterscheidet diese Konzepte explizit.

**Missverständnis 3: „mBridge wird von den USA unterstützt."**
Richtigstellung: Die Fed ist kein mBridge-Teilnehmer. Die USA haben keine offizielle wCBDC-
Initiative für Auslandszahlungen (die Fed ist bezüglich CBDC generell zurückhaltend, politisch
umstritten). mBridge ist ein Projekt ohne US-Beteiligung — was seine geopolitische Implikation
verstärkt.

## Querverweise

- Verwandte Themen: [Tokenisierte Bankeinlagen](./tokenisierte-bankeinlagen.md)
- Verwandte Themen: [Digitaler Euro (CBDC)](./digitaler-euro-cbdc.md)
- Verwandte Themen: [RWA-Tokenisierung im Zahlungsverkehr](./rwa-tokenisierung.md)
- Tiefere Grundlagen: [Blockchain-Settlement (Stellar, Ripple/XRP)](./blockchain-settlement.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS – mBridge Project Page](https://www.bis.org/about/bisih/topics/cbdc/mcbdc_bridge.htm) | BIS-Projekt | ⭐⭐⭐⭐⭐ |
| [BIS – Project Helvetia Phase III (2023)](https://www.bis.org/publ/othp64.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [BIS – Project Jura Final Report (2021)](https://www.bis.org/publ/othp44.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |
| [Bundesbank – Trigger-Lösung](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/digitales-geld/trigger-loesung) | Bundesbank | ⭐⭐⭐⭐⭐ |
| [ECB – Eurosystem Exploratory Work Report (2024)](https://www.ecb.europa.eu/paym/digital_euro/html/index.en.html) | EZB | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre den Unterschied zwischen Retail CBDC und Wholesale CBDC anhand von konkreten
   Beispielen. Für welche Use Cases ist wCBDC konzipiert?
2. Beschreibe mBridge: Welche Zentralbanken sind beteiligt, welches Ziel verfolgt das Projekt,
   und was bedeutet der MVP-Status von Juni 2024?
3. Was ist Project Helvetia Phase III, und warum ist es historisch bedeutsam? Welche Banken
   nutzten dort echtes Zentralbankgeld für tokenisierte Wertpapier-Abwicklung?
4. Erkläre die Bundesbank Trigger-Lösung: Wie funktioniert sie technisch, und warum ist sie
   kein echtes wCBDC? Welchen praktischen Vorteil bietet sie trotzdem?
5. Welche geopolitische Dimension hat mBridge, und warum ist die Nicht-Beteiligung der USA
   und des US-Dollars bemerkenswert?
