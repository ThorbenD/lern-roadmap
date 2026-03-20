---
title: "Korrespondenzbanken, Nostro- und Vostro-Konten"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-03-20"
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

> - Das Konzept des Korrespondenzbanken-Netzwerks und seine historische Entstehung erläutern können.
> - Die Begriffe Nostro-Konto und Vostro-Konto präzise unterscheiden und mit Buchungsbeispielen belegen.
> - Eine typische Korrespondenzbanken-Kette für eine Cross-Border-Zahlung nachvollziehen können.
> - Das Phänomen des Derisking und seine Folgen für Entwicklungsländer erklären können.

## Einordnung

Korrespondenzbanken sind das Rückgrat des internationalen Zahlungsverkehrs. Da es keine globale Zentralbank gibt, die weltweit alle Währungen in Zentralbankgeld setteln könnte, behelfen sich Banken durch bilaterale Kontenbeziehungen. Dieses System ist historisch gewachsen, effektiv, aber mit erheblichen Kosten und Risiken verbunden — ein wachsendes Regulierungsproblem ist das Derisking.

## Inhalt

### Was ist eine Korrespondenzbank?

Eine **Korrespondenzbank** ist eine Bank, die für eine andere Bank (die Respondent Bank) Zahlungsdienstleistungen erbringt — insbesondere die Kontoführung in einer Fremdwährung und die Weiterleitung von Zahlungen an lokale Banken, die die Korrespondenzbank direkt kenn

**Historische Entstehung:**
Das Korrespondenzbanken-System entstand im Mittelalter. Händlerbanken in verschiedenen Städten (Florenz, Venedig, Antwerpen) hielten gegenseitige Guthaben, um Handelsgeschäfte ohne physischen Geldtransport abwickeln zu können. Mit dem globalen Handel wuchs das Netzwerk auf heute tausende bilaterale Beziehungen zwischen hunderten Banken weltweit.

**Warum werden Korrespondenzbanken gebraucht?**
- Es gibt keine globale Zentralbank für USD-Settlement außer der US Federal Reserve
- Für USD-Zahlungen braucht jede Nicht-US-Bank ein Konto bei einer US-Bank (Fedwire/CHIPS-Zugang nur für Fed-Kontoinhaber)
- Für GBP-Zahlungen braucht man CHAPS-Zugang, d.h. ein Konto bei einer Bank mit Bank-of-England-Konto
- Kleinere Banken können nicht in allen Ländern und Währungen direkte Beziehungen aufbauen

### Nostro-Konto und Vostro-Konto

Diese Begriffe beschreiben **dasselbe Konto aus zwei verschiedenen Perspektiven**:

**Nostro-Konto ("nostro" = lateinisch "unser"):**
Das Konto, das **Bank A** bei ihrer Korrespondenzbank **Bank B** führt.
- Aus Sicht von Bank A: "Unser Konto bei euch (Bank B)"
- In der Bilanz von Bank A: **Aktivposten** (Forderung gegen Bank B)
- Bank A "schaut" auf ihr Nostro-Konto durch einen Mirror Account (Spiegelkonto) — sie führt buchhalterisch eine eigene Version der Kontoentwicklung

**Vostro-Konto ("vostro" = lateinisch "euer"):**
Das gleiche Konto, aber aus Sicht von **Bank B** (die kontoführende Bank).
- Aus Sicht von Bank B: "Euer Konto bei uns (Bank B)"
- In der Bilanz von Bank B: **Passivposten** (Verbindlichkeit gegenüber Bank A)
- Bank B führt das Konto operativ, bucht Zahlungseingänge und -ausgänge

**Buchungsbeispiel:**
Bank A schickt 100.000 USD über ihr Nostro-Konto bei Bank B:

*Buchung bei Bank A (Sender):*
```
Nostro-Konto USD bei Bank B (Aktiv): - 100.000 USD [Haben]
Kundenkonto Auftraggeber (Passiv):   - 100.000 EUR [Soll]
FX-Konversion: EUR/USD-Buchung
```

*Buchung bei Bank B (Nostro/Vostro-Führerin):*
```
Vostro-Konto von Bank A (Passiv): - 100.000 USD [Soll]
Weiterleitung an Zielsystem (Aktiv): - 100.000 USD [Haben]
```

### Typische Korrespondenzbanken-Kette

**Beispiel: Zahlung von Deutschland (EUR) nach Mexiko (MXN)**

Eine deutsche Firma überweist 50.000 EUR an einen mexikanischen Lieferanten.

**Beteiligte Institute:**
1. **Deutsche Bank** (Hausbank der deutschen Firma)
2. **JPMorgan Chase, New York** (US-Korrespondenzbank mit USD-Clearing)
3. **Banamex (Citibanamex)** (Mexikanische Korrespondenzbank mit MXN-Clearing)
4. **Banco Regional X** (Mexikanische Hausbank des Lieferanten)

**Zahlungsfluss:**
```
DE-Firma → Deutsche Bank (EUR belastet)
→ Deutsche Bank FX: EUR/USD-Konversion
→ Deutsche Bank sendet MT103 an JPMorgan Chase
→ JPMorgan Chase leitet weiter an Banamex (via CHIPS/Fedwire)
→ Banamex FX: USD/MXN-Konversion
→ Banamex überweist MXN an Banco Regional X
→ Banco Regional X schreibt MXN dem mexikanischen Lieferanten gut
```

**Kosten:** Jede beteiligte Bank erhebt Gebühren (Lifting Charges, OUR/BEN/SHA-Aufteilung). Die Korrespondenzbanken verdienen an:
- Transaktionsgebühren
- FX-Spreads bei Währungskonversionen
- Float (Zinsen auf Nostro-Guthaben)

### Liquiditätskosten der Nostro-Guthaben

Für eine Überweisung in USD muss eine deutsche Bank USD auf ihrem Nostro-Konto vorhalten. Diese Guthaben kosten Liquidität:

**Opportunitätskosten:** USD auf einem Nostro-Konto sind "gebundenes Kapital" — sie könnten alternativ anderweitig investiert sein.

**Funding-Kosten:** Die Bank muss sich USD beschaffen (z.B. durch FX-Swap-Märkte) und zahlt dabei den USD-Refinanzierungszins.

**Strategisches Netting:** Größere Banken reduzieren Nostro-Guthaben durch bilaterales Netting: Zahlungsströme in beide Richtungen werden verrechnet, nur der Nettosaldo wird setteld.

### Derisking: Der Rückzug aus Korrespondenzbeziehungen

**Definition Derisking:**
Banken beenden gezielt Korrespondenzbeziehungen, wenn der regulatorische und operationelle Aufwand für AML/KYC (Anti-Money Laundering / Know Your Customer) die erwarteten Erträge übersteigt.

**Ursachen:**
1. **Regulatorischer Druck:** US-amerikanische Behörden (DOJ, FinCEN) verhängten Milliardenstrafen gegen Banken wegen mangelhafter AML-Kontrollen im Korrespondenzgeschäft (BNP Paribas 2014: 8,9 Mrd. USD; HSBC 2012: 1,9 Mrd. USD).
2. **Kosten:** KYC/Due Diligence für Korrespondenzbanken ist aufwendig — besonders für Banken in Ländern mit schwachen AML-Regimen.
3. **Profitabilitätslücke:** Kleine Zahlungsvolumina aus bestimmten Ländern rechtfertigen den Compliance-Aufwand nicht.

**Folgen:**
- Entwicklungsländer (besonders Subsahara-Afrika, kleine Inselstaaten, Karibik) verlieren Korrespondenzbanken-Zugang
- Remittances (Geldtransfers von Migranten in Heimatländer) werden teurer oder unmöglich
- Informelle Zahlungskanäle (Hawala) gewinnen an Bedeutung

**FATF-Greylist:** Länder auf der FATF-Greylist (erhöhte Überwachung) verlieren besonders stark Korrespondenzbeziehungen. Die FATF-Liste hat direkte wirtschaftliche Konsequenzen.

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
    Note over BAM: Empfang USD<br/>FX: USD→MXN<br/>Belastung Nostro bei Banco Regional

    BAM->>MEX: MXN-Gutschrift ~1.050.000 MXN
    Note over MEX: Gutschrift auf<br/>Geschäftskonto

    Note over KD,MEX: Gesamtdauer: 1–3 Bankarbeitstage<br/>Gesamtkosten: SWIFT-Gebühren + FX-Spreads + Lifting Charges
```

## Häufige Missverständnisse

**1. "Nostro und Vostro sind verschiedene Konten"**
Es ist ein und dasselbe Konto, nur aus zwei Perspektiven betrachtet. Das "Nostro" der einen Bank ist das "Vostro" der anderen Bank.

**2. "Korrespondenzbanken sind veraltet — heute macht das alles SWIFT"**
SWIFT ist ein Nachrichtenübermittlungssystem — es überträgt Zahlungsanweisungen. Das eigentliche Settlement (Bewegung von Geld) erfolgt weiterhin über Nostro/Vostro-Konten und Korrespondenzbanken. SWIFT ohne Korrespondenzbanken funktioniert nicht.

**3. "Derisking ist ein Problem, das nur Entwicklungsländer betrifft"**
Derisking betrifft auch kleinere europäische Banken und Nischeninstitute (z.B. E-Geld-Institute, Zahlungsdienstleister). Wenn eine große Bank eine Korrespondenzbeziehung beendet, kann eine mittelgroße Regionalbank ihren Kunden keine USD-Zahlungen mehr anbieten.

**4. "Je mehr Banken in der Kette, desto teurer und langsamer die Zahlung"**
Das ist grundsätzlich richtig, aber SWIFT gpi hat die Transparenz und Geschwindigkeit stark verbessert: über 50% der gpi-Zahlungen werden innerhalb von 30 Minuten ausgeführt, auch bei 3–4 Banken in der Kette.

## Querverweise

- Voraussetzung: [Konten und Buchungslogik](konten-buchungslogik.md), [Giralgeld vs. Zentralbankgeld](giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [Korrespondenzbanken vertieft](../stufe-4-international/korrespondenzbanken-vertieft.md), [SWIFT Netzwerk](../stufe-4-international/swift-netzwerk-governance.md)
- Verwandte Themen: [SWIFT MT-Nachrichten](../stufe-4-international/swift-mt-nachrichten.md), [SWIFT gpi](../stufe-4-international/swift-gpi.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS CPMI: Correspondent banking (2016)](https://www.bis.org/cpmi/publ/d147.htm) | BIS Konsultationsdokument | ⭐⭐⭐⭐⭐ |
| [FATF: Derisking in Practice (2021)](https://www.fatf-gafi.org/content/dam/fatf-gafi/reports/Derisking-in-Practice.pdf) | FATF-Bericht | ⭐⭐⭐⭐⭐ |
| [World Bank: Withdrawal from Correspondent Banking (2015)](https://openknowledge.worldbank.org/handle/10986/23134) | Weltbank-Studie | ⭐⭐⭐⭐ |
| [SWIFT: Correspondent Banking in Context](https://www.swift.com/your-needs/financial-crime-cyber-security/know-your-correspondent-kyc-registry) | Branchendokument | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Definieren Sie "Nostro-Konto" und "Vostro-Konto" präzise und erklären Sie, warum es sich um dasselbe Konto handelt.
2. Beschreiben Sie eine typische Korrespondenzbanken-Kette für eine Überweisung von einem deutschen Unternehmen an einen brasilianischen Lieferanten.
3. Was versteht man unter "Derisking" und welche Folgen hat es für Entwicklungsländer?
4. Warum benötigt eine europäische Bank für USD-Zahlungen zwingend eine US-Korrespondenzbank?
5. Welche Kostenkomponenten entstehen bei einer 5-Banken-Kette im internationalen Zahlungsverkehr?
