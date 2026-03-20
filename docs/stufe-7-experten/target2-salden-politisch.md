---
title: "TARGET2-Salden: Entstehung, Mechanismus und wirtschaftspolitische Debatte"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "Hans-Werner Sinn (2012) — Die Target-Falle: Gefahren für unser Geld und unsere Kinder"
  - "Deutsche Bundesbank Monatsbericht März 2012 — TARGET2-Salden der Bundesbank"
  - "EZB Working Paper Nr. 1498 — Draghi (2013) — TARGET Balances and the Crisis"
verwandte_themen:
  - "../stufe-3-europa/target2.md"
  - "../stufe-5-compliance/ezb-aufsicht.md"
  - "cpmi-red-book.md"
---

# TARGET2-Salden: Entstehung, Mechanismus und wirtschaftspolitische Debatte

## Lernziel

> - Den buchhalterischen Entstehungsmechanismus von TARGET2-Salden anhand eines konkreten Zahlungsbeispiels Schritt für Schritt rekonstruieren und zwischen technischer Buchung und volkswirtschaftlicher Interpretation unterscheiden
> - Die Sinn-These (Salden als versteckte Kredite) und die Gegenpositionen von Bundesbank und EZB präzise gegenüberstellen und die zentralen Unterschiede in den zugrunde liegenden Annahmen identifizieren
> - Die politischen Implikationen eines Euroaustritts eines Defizit-Landes für die TARGET2-Verbindlichkeiten und das Verlustrisiko der Bundesbank quantifizieren
> - Das US-amerikanische Interdistrict Settlement Account (ISA)-System als Vergleichsmodell heranziehen und erklären, warum dort kein äquivalentes politisches Problem entsteht

## Einordnung

Die TARGET2-Salden-Debatte ist das vielleicht schillerndste Beispiel dafür, wie eine technische Zahlungsverkehrsinfrastruktur zum Gegenstand einer hochpolitisierten Kontroverse werden kann: Was buchhalterisch zunächst als neutrale Verrechnungsposition zwischen nationalen Zentralbanken erscheint, wurde von dem Ökonomen Hans-Werner Sinn als Beweis für eine verdeckte Umverteilung von hunderten Milliarden Euro innerhalb des Euroraums interpretiert.
Die Debatte, die 2011/2012 auf dem Höhepunkt der Eurokrise eskalierte, berührt fundamentale Fragen über das Wesen einer Währungsunion, die Haftung nationaler Zentralbanken und die Legitimität des geldpolitischen Instrumentariums der EZB.
Für Zahlungsverkehrsexperten ist sie ein Musterbeispiel dafür, wie dieselben technischen Fakten je nach volkswirtschaftlichem Interpretationsrahmen zu völlig unterschiedlichen Schlussfolgerungen führen können.

## Inhalt

### Was sind TARGET2-Salden?

TARGET2-Salden sind **Forderungen und Verbindlichkeiten zwischen den nationalen Zentralbanken des Eurosystems** (und der EZB), die als Buchungsresiduum aus grenzüberschreitenden Zahlungen im TARGET2-System entstehen.

**Technische Grundlage:**
Wenn eine Zahlung von einer Bank in Spanien an eine Bank in Deutschland über TARGET2 abgewickelt wird, bucht die Banco de España (spanische Zentralbank) eine Verbindlichkeit gegenüber der EZB, und die Bundesbank bucht eine Forderung gegenüber der EZB. Diese Buchungen akkumulieren sich, ohne dass eine automatische Verrechnung stattfindet.

**Wichtig: Buchhalterische, keine Schulden im klassischen Sinne:**
TARGET2-Salden sind keine Geschäftsbank-Kredite, keine Staatsschulden und keine expliziten bilateralen Darlehen. Sie entstehen automatisch aus der Technik des gemeinsamen RTGS-Systems und erfordern keinen separaten Kreditvertrag.

### Mechanismus: Wie TARGET2-Salden entstehen

**Szenario 1: Normale grenzüberschreitende Zahlung**
Ein spanisches Unternehmen kauft deutsche Maschinen und zahlt 1 Mio. EUR über seine spanische Hausbank an eine deutsche Bank.

Buchungskette:
1. Spanische Geschäftsbank: Konto des Unternehmens −1 Mio.
2. Banco de España: Reservekonto spanische Bank −1 Mio., TARGET2-Verbindlichkeit ggü. EZB +1 Mio.
3. EZB: Verrechnungsposition (Target2-Forderung ggü. Bundesbank +1 Mio., Verbindlichkeit ggü. Banco de España +1 Mio.)
4. Bundesbank: TARGET2-Forderung ggü. EZB +1 Mio., Reservekonto deutsche Bank +1 Mio.
5. Deutsche Geschäftsbank: Konto des Maschinenbauers +1 Mio.

**Ergebnis:** Bundesbank hat +1 Mio. TARGET2-Forderung, Banco de España hat −1 Mio. TARGET2-Verbindlichkeit. Im Gleichgewicht: Wenn Geldflüsse in beide Richtungen gleich groß sind, gleichen sich die Salden aus.

**Szenario 2: Kapitalflucht (Krisenursache der Saldo-Ausweitung)**
Im Jahr 2011/2012 zogen Investoren massiv Kapital aus Südeuropa ab. Eine spanische Geschäftsbank hatte Einlagen spanischer Kunden auf deutschen Konten umgeleitet (Kapitalflucht). Jede solche Überweisung erzeugte eine TARGET2-Verbindlichkeit der Banco de España.

**Szenario 3: EZB-Ankaufprogramme (APP, PSPP)**
Bei der EZB-Ankaufprogramm kaufen nationale Zentralbanken Staatsanleihen von Banken in anderen Ländern. Wenn die Bundesbank eine spanische Staatsanleihe von einer deutschen Bank kauft (die die Anleihe von einem Spanier erworben hatte), entsteht wiederum ein TARGET2-Saldo.

### Volumen: Historische Entwicklung

| Zeitpunkt | Bundesbank TARGET2-Forderung | Kontext |
|---|---|---|
| 2007 (vor Krise) | ~100 Mrd. EUR | Normalniveau |
| Ende 2012 | ~750 Mrd. EUR | Eurokrise-Höhepunkt |
| 2014 | ~460 Mrd. EUR | Beruhigung |
| 2017 | ~900 Mrd. EUR | APP-Wiederanstieg |
| März 2022 | ~1.200 Mrd. EUR | Historisches Maximum |
| 2024 | ~1.100 Mrd. EUR | APP-Abbau |

Die zwei Phasen der Ausweitung sind klar unterscheidbar: 2011/2012 durch Kapitalflucht (Krisenüberwindung), 2015–2022 durch EZB-Anleihekaufprogramme (APP/PSPP).

### Sinn-These: TARGET2-Salden als versteckte Kredite

Hans-Werner Sinn (ifo-Institut) argumentierte ab 2011 in einer Reihe von Aufsätzen und dem Buch "Die Target-Falle" (2012):

**Kernthese:**
Die Bundesbank-TARGET2-Forderungen sind faktisch Kredite an die Peripheriestaaten des Euroraums. Das Eurosystem ermögliche durch TARGET2, dass Zentralbanken in Krisenländern unbegrenzt Geld emittieren und damit Kapitalabflüsse finanzieren, ohne dass dies politisch sanktioniert wurde.

**Sinn-Argument im Detail:**
- Die TARGET2-Verbindlichkeiten der Banco de España entstehen, weil sie unbegrenzt Refinanzierungskredite an spanische Banken vergibt, die damit Kapital nach Deutschland überweisen
- Das neu geschöpfte Zentralbankgeld substituiert privates Kapital, das die Krisenländer verlassen hat
- Die Bundesbank akkumuliert entsprechende Forderungen, ohne je explizit zugestimmt zu haben
- Im Falle eines Euroaustritts Spaniens wären diese Forderungen wertlos (höchstens in Pesetas rückzahlbar)
- Der potentielle Verlust für den deutschen Steuerzahler betrage die Höhe der Bundesbank-Forderungen

**Sinn-These zur Sterilisierung:**
Sinn argumentierte, dass die TARGET2-Zuflüsse die Bundesbank zwingen, weniger heimische Refinanzierungskredite zu vergeben (da die Geldbasis konstant gehalten wird), was de facto eine Kreditverlagerung vom deutschen Privatsektor zu den Krisenländern darstellt.

### Gegenpositionen: Bundesbank, EZB, Weidmann

**Bundesbank-Position (Monatsbericht März 2012):**
Die Bundesbank bestätigte die technischen Fakten, widersprach aber der dramatisierenden Interpretation:

- TARGET2-Salden sind automatische Buchungsresiduen, keine politisch bewilligten Kredite
- Im normalen Betrieb gleichen sich Salden aus; anhaltende Ungleichgewichte spiegeln tatsächliche Ungleichgewichte in der Realwirtschaft und im Kapitalverkehr wider
- Die Bundesbank hat keine direkte Forderung gegen Spanien, sondern gegen das Eurosystem (EZB)
- Im Fortbestehen des Euroraums entstehen durch TARGET2-Salden keine zusätzlichen Risiken

**EZB-Position (Draghi, 2012):**
EZB-Präsident Draghi betonte, dass TARGET2-Salden das normale Buchungsergebnis eines integrierten Währungsraums seien — vergleichbar mit Bankguthaben-Transfers zwischen US-Bundesstaaten. Das einzigartige Problem entstehe nur, wenn man einen Euroaustritt für möglich halte.

**Weidmann-Position:**
Bundesbank-Präsident Weidmann schlug vor, TARGET2-Salden durch Collateral-Anforderungen zu begrenzen — ein Kompromissvorschlag, der anerkennte, dass Risiken bestehen, aber einen Mechanismus zur Begrenzung einführen wollte. Dieser Vorschlag wurde von der EZB nicht aufgegriffen.

### Politische Implikationen: Euroaustritt und Verlustrisiko

**Szenario Euroaustritt Krisenland:**
Falls ein Krisenland (z.B. Griechenland) den Euro verlässt, entstehen folgende Konsequenzen für TARGET2:

- Die TARGET2-Verbindlichkeit der Bank of Greece (ca. 100 Mrd. EUR, Höhepunkt 2012) würde in der neuen Nationalwährung denominiert
- Je nach Neubewertung der Drachme (historisch: starke Abwertung zu erwarten) würde der reale Wert dieser Forderung massiv sinken
- Das Eurosystem müsste Verluste auf die Mitgliedsländer nach dem EZB-Kapitalschlüssel verteilen
- Der Bundesbank-Anteil am EZB-Kapitalschlüssel beträgt ca. 26% → Deutschland würde ~26% der Verluste tragen

**Gegenargument (Sinn-Kritiker):**
Im Euroaustritt-Szenario entstehen Verluste nicht primär aus TARGET2, sondern aus EZB-Anleihebeständen, Target-Verbindlichkeiten und anderen Eurosystem-Positionen. TARGET2-Salden sind eine Komponente, aber nicht die dominante Risikoposition.

### Vergleich: Federal Reserve Interdistrict Settlement Account (ISA)

Das US-System bietet einen interessanten Vergleich:

| Aspekt | TARGET2 | Federal Reserve ISA |
|---|---|---|
| System | 19 nationale Zentralbanken + EZB | 12 Federal Reserve Banks + Board |
| Saldo-Entstehung | Analog: Interdistrict-Zahlungen | Analog: Interdistrict-Zahlungen |
| Saldo-Ausgleich | Keine automatische Verrechnung | Jährlicher Ausgleich in Gold-Zertifikaten (April) |
| Politisierung | Erheblich | Praktisch keine |
| Austritts-Szenario | Theoretisch möglich (Euroaustritt) | Nicht vorgesehen (Verfassung) |

**Warum kein ISA-Problem in den USA?**
1. **Kein Austrittsrecht:** US-Bundesstaaten können nicht aus dem Dollar-System austreten (Verfassungsrecht)
2. **Jährlicher Ausgleich:** ISA-Salden werden jährlich durch Übertragung von Gold-Zertifikaten ausgeglichen — das verhindert permanente Akkumulation
3. **Fiskalische Integration:** Ein zentraler Bundeshaushalt transferiert automatisch Ressourcen zwischen Regionen (keine dauerhafte Transferlast auf dem Währungssystem)
4. **Politische Union:** Die ISA-Salden haben keine separatistische politische Bedeutung

Die TARGET2-Debatte ist letztlich eine Defizienz-Debatte der unvollständigen europäischen Integration: Ein gemeinsames Zahlungssystem ohne gemeinsame Fiskalpolitik, ohne ISA-äquivalenten Ausgleichsmechanismus und mit erhaltener nationaler Souveränität.

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant SpBank as Spanische Geschäftsbank
    participant BdE as Banco de España
    participant EZB as EZB (Verrechnungs-Hub)
    participant BB as Bundesbank
    participant DeBank as Deutsche Geschäftsbank

    Note over SpBank, DeBank: Schritt 1: Kapitalflucht — Spanier überweist 100 Mio. nach Deutschland
    SpBank->>BdE: Refinanzierungsantrag 100 Mio. EUR (Liquiditätsbedarf)
    BdE->>SpBank: EZB-Kredit gegen Collateral (100 Mio. neu geschöpft)
    SpBank->>BdE: TARGET2-Zahlung 100 Mio. an deutsche Bank

    BdE->>EZB: TARGET2-Verbindlichkeit +100 Mio.
    Note over BdE: Bilanz: +EZB-Kredit (Aktiva), +TARGET2-Verbindlichkeit (Passiva)

    EZB->>BB: TARGET2-Forderung für Bundesbank +100 Mio.
    BB->>DeBank: Reservekonto +100 Mio.

    Note over BB: Bilanz: +TARGET2-Forderung ggü. EZB (Aktiva), +Reserven DeBank (Passiva)
    Note over EZB: TARGET2-Saldo DE: +100 Mio., TARGET2-Saldo ES: -100 Mio.

    Note over SpBank, DeBank: Schritt 2: Wiederholung über Monate akkumuliert Salden
    Note over BB: Bundesbank-Forderung wächst auf >1.000 Mrd. EUR (2022)
```

## Häufige Missverständnisse

**Missverständnis 1: "TARGET2-Salden sind Schulden Spaniens an Deutschland"**
Falsch. Die Verbindlichkeit der Banco de España besteht gegenüber der EZB (dem Eurosystem), nicht gegenüber der Bundesbank. Die Bundesbank hat eine Forderung gegen das Eurosystem (die EZB), nicht gegen Spanien. Im Fortbestehen des Euroraums sind diese Positionen vollständig gesichert durch das gemeinsame Eurosystem-Eigenkapital.

**Missverständnis 2: "Hohe TARGET2-Salden bedeuten zwingend Krisenindikation"**
Falsch. Die Phase 2015–2022 zeigte, dass steigende Bundesbank-TARGET2-Forderungen primär durch das EZB-Anleihekaufprogramm (APP/PSPP) entstanden, nicht durch Kapitalflucht. Die Mechanismen sind technisch dieselben, aber die wirtschaftliche Bedeutung ist grundverschieden: Kaufprogramme sind explizit beschlossene geldpolitische Maßnahmen, keine Krisenreaktionen.

**Missverständnis 3: "Das US-Federal-Reserve-System hat dasselbe Problem wie TARGET2"**
Falsch. Das ISA-System der Fed hat strukturell ähnliche Positionen, aber drei fundamentale Unterschiede machen eine politische Problematisierung unmöglich: (1) US-Bundesstaaten können nicht aus dem Dollar austreten, (2) ISA-Salden werden jährlich durch Goldtransfers ausgeglichen, (3) die fiskalische Integration über den Bundeshaushalt absorbiert regionale Ungleichgewichte direkt.

## Querverweise

- Voraussetzung: [TARGET2 — Grundlagen und Architektur](../stufe-3-europa/target2.md)
- Vertiefung: [CPMI Red Book und Zahlungsverkehrsstatistiken](cpmi-red-book.md)
- Verwandte Themen: [EZB-Aufsicht und Geldpolitik](../stufe-5-compliance/ezb-aufsicht.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Hans-Werner Sinn (2012) — Die Target-Falle](https://www.ifo.de/publikationen/2012/monographie/die-target-falle) | Buch (These) | ⭐⭐⭐⭐⭐ |
| [Bundesbank Monatsbericht März 2012 — TARGET2-Salden](https://www.bundesbank.de/resource/blob/690546/monatsbericht-maerz-2012.pdf) | Offizieller Bericht | ⭐⭐⭐⭐⭐ |
| [ECB Working Paper 1417 — Cecioni/Ferrero (2012) — Determinants of TARGET2 Imbalances](https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1417.pdf) | Forschungspapier | ⭐⭐⭐⭐⭐ |
| [Draghi (2013) — TARGET Balances and the Financial Crisis (BIS)](https://www.bis.org/review/r130201b.pdf) | Rede/Offiziell | ⭐⭐⭐⭐ |
| [Whelan (2014) — TARGET2 and Central Bank Balance Sheets](https://www.sciencedirect.com/science/article/pii/S0261560614000576) | Akademisch | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Skizzieren Sie Schritt für Schritt die Buchungskette, die entsteht, wenn ein griechischer Privatinvestor 1 Mio. EUR von seiner griechischen Bank auf ein deutsches Konto transferiert. Welche Bilanzen ändern sich, und wie verändert sich der TARGET2-Saldo?

2. Was ist der fundamentale Unterschied zwischen der Sinn-Interpretation und der EZB-Interpretation der TARGET2-Salden? Welche impliziten Annahmen über die Zukunft des Euroraums liegen den unterschiedlichen Interpretationen zugrunde?

3. Quantifizieren Sie das theoretische Bundesbank-Verlustrisiko aus TARGET2 im Falle eines vollständigen Zerfalls des Euroraums mit Neubewertungen der Nationalwährungen um durchschnittlich -30%. Welche Annahmen müssen Sie dabei treffen?

4. Warum erzeugen die ISA-Salden der Federal Reserve keine äquivalente politische Kontroverse? Identifizieren Sie die drei institutionellen Unterschiede, die den kritischen Unterschied machen.

5. Das EZB-Anleihekaufprogramm (APP) führte zwischen 2015 und 2022 zu einem Anstieg der TARGET2-Salden, ohne dass eine Kapitalflucht stattfand. Erklären Sie den Mechanismus, durch den Anleihekäufe TARGET2-Salden erzeugen.
