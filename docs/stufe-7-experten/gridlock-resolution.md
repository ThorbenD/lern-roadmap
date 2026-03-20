---
title: "Gridlock Resolution in RTGS- und Netting-Systemen"
stufe: 7
kategorie: "Experten-Level"
status: "draft"
letzte_pruefung: "2026-03-20"
quellen:
  - "EZB TARGET2 Technical Documentation (2023)"
  - "Bech/Garratt (2003) — The Intraday Liquidity Management Game, BIS Working Paper"
  - "BIS CPSS — Interoperability and Payment System Design (2008)"
verwandte_themen:
  - "intraday-liquiditaet.md"
  - "../stufe-3-europa/target2.md"
  - "herstatt-risiko.md"
---

# Gridlock Resolution in RTGS- und Netting-Systemen

## Lernziel

> - Den Mechanismus der Gridlock-Entstehung in RTGS-Systemen formal als Graph-Problem beschreiben und die Bedingungen für das Auftreten zirkulärer Abhängigkeiten identifizieren
> - Die Optimierungsalgorithmen in TARGET2 (Bilateral Offsetting, Multilateral Offsetting) in ihrer Funktionsweise erklären und deren Effizienzgrenzen benennen
> - Den Unterschied zwischen Gridlocks in RTGS-Systemen und Netting-Systemen (EURO1) analysieren und die jeweiligen Lösungsansätze vergleichen
> - Cross-System-Gridlocks (z.B. zwischen TARGET2 und CLS) erkennen und deren besondere Komplexität gegenüber Single-System-Gridlocks herausarbeiten

## Einordnung

Gridlock-Resolution ist eine der zentralen technischen Herausforderungen moderner Zahlungsinfrastrukturen: In einem vollständig vernetzten Finanzsystem können sich Zahlungsabhängigkeiten so verketten, dass keine Bank ohne vorherige Zahlung einer anderen Bank zahlen kann — ein selbstverstärkender Stillstand entsteht.
Das Phänomen ist nicht nur theoretisch relevant, sondern trat in frühen RTGS-Implementierungen der 1980er und 1990er Jahre real auf und trieb die Entwicklung von Optimierungsalgorithmen voran, die heute integraler Bestandteil aller großen RTGS-Systeme sind.
Die akademische Aufarbeitung von Gridlocks — insbesondere durch Bech und Garratt (2003) — hat die formale Spieltheorie und Graphentheorie mit dem praktischen RTGS-Design verbunden und gehört zur Standardliteratur des systemischen Liquiditätsrisikos.

## Inhalt

### Definition und Entstehung von Gridlocks

Ein **Gridlock** (deutsch: Verklemmung) in einem Zahlungssystem bezeichnet einen Zustand, in dem eine Menge von Zahlungsaufträgen in der Warteschlange (Queue) verbleibt, obwohl jede einzelne Zahlung theoretisch ausgeführt werden könnte — wenn nur die anderen Zahlungen zuerst abgewickelt würden.

**Formale Definition (Graph-Theorie):**
Modelliere das Zahlungssystem als gerichteten Graphen G = (V, E), wobei:
- V = Menge der teilnehmenden Banken
- E = Menge der offenen, wartenden Zahlungsaufträge (Kante von Zahler zu Empfänger)

Ein Gridlock liegt vor, wenn ein **Zyklus** in G existiert, dessen Kanten alle in der Queue warten und deren gleichzeitige Abwicklung die Liquiditätsbedingung aller beteiligten Banken erfüllen würde — aber keine Teilmenge des Zyklus autark abgewickelt werden kann.

**Einfachstes Beispiel (2 Banken):**
- Bank A hat 10 Mio. auf dem RTGS-Konto, schuldet Bank B 50 Mio. (wartet in Queue)
- Bank B hat 5 Mio. auf dem RTGS-Konto, schuldet Bank A 50 Mio. (wartet in Queue)
- Weder A noch B kann zahlen. Würden beide gleichzeitig zahlen, wäre das System im Gleichgewicht.

**Realistisches Beispiel (3 Banken):**
- Bank A: Saldo 0, schuldet B: 100 Mio.
- Bank B: Saldo 0, schuldet C: 100 Mio.
- Bank C: Saldo 0, schuldet A: 100 Mio.
- Alle drei Zahlungen zusammen erfordern 0 Net-Liquidität, können aber einzeln nicht ausgeführt werden.

### Warum Gridlocks im RTGS entstehen

**FIFO-Problem:**
Im reinen FIFO-Modus blockiert die erste Zahlung in der Queue alle nachfolgenden, wenn nicht genug Liquidität vorhanden ist. Eine Bank, die auf eine eingehende Zahlung wartet bevor sie selbst zahlt, und deren Gegenpartei ebenfalls wartet, gerät in eine Patt-Situation.

**Strategisches Verhalten:**
Bech und Garratt (2003) modellieren Intraday-Liquiditätsmanagement als spieltheoretisches Problem: Jede Bank hat einen Anreiz, Zahlungen so lange wie möglich hinauszuzögern (Late Payment Behavior), um eigene Liquidität zu schonen und auf eingehende Zahlungen anderer zu warten. Wenn alle Banken gleichzeitig diesen Anreiz verfolgen, entsteht ein Nash-Gleichgewicht mit maximaler Liquiditätshortung und minimaler Abwicklungseffizienz.

**Liquiditätsknappheit als Katalysator:**
Gridlocks entstehen häufiger an Tagen mit erhöhtem Liquiditätsbedarf:
- Quartalsultimo (erhöhter Repo-Bedarf)
- Tage mit großen CLS-Settlements
- Technische Störungen bei einzelnen Großbanken

### Optimierungsalgorithmen in TARGET2

**Bilateral Offsetting (BOFS):**
TARGET2 prüft kontinuierlich Paare von Banken auf gegenseitige Zahlungen. Wenn Bank A an B 80 Mio. schuldet und Bank B an A 60 Mio., werden beide Zahlungen gleichzeitig abgewickelt, wobei nur der Differenzbetrag (20 Mio.) tatsächlich transferiert wird. Der Algorithmus wird periodisch auf alle aktiven Queue-Einträge angewendet.

**Multilateral Offsetting (MOFS):**
MOFS sucht nach Zyklen über mehr als 2 Banken. Der Algorithmus:
1. Konstruiert einen gerichteten Graphen aller wartenden Zahlungen
2. Identifiziert Zyklen im Graphen (Tiefensuche oder äquivalente Methoden)
3. Berechnet für jeden Zyklus den maximalen Netting-Betrag (begrenzt durch die kleinste Zahlung im Zyklus)
4. Führt die Abwicklung simultan aus

**Algorithmische Komplexität:**
Das Problem der maximalen Netting-Optimierung über beliebig viele Banken ist NP-vollständig (analog zu Maximum-Flow-Problemen in Netzwerken). TARGET2 löst es daher mit Heuristiken und zeitlichen Begrenzungen: Der Optimierungsalgorithmus läuft periodisch (alle wenige Minuten) und akzeptiert eine nicht-optimale, aber gute Lösung innerhalb der vorgegebenen Rechenzeit.

**Ergebnis in der Praxis:**
EZB-Studien zeigen, dass durch Offsetting-Algorithmen der tatsächliche Bruttoliquiditätsbedarf um 30–50% reduziert wird im Vergleich zu reinem FIFO ohne Netting.

### SWIFT Liquidity Bridge und Cross-System-Gridlocks

Ein **Cross-System-Gridlock** entsteht, wenn Zahlungen in einem System (z.B. TARGET2) von Abwicklungen in einem anderen System (z.B. CLS, EURO1, Euronext Clearing) abhängen, und umgekehrt.

**Beispiel TARGET2-CLS-Gridlock:**
- Bank A muss um 09:00 Uhr eine CLS-Einzahlung von 200 Mio. leisten (CLS-Deadline)
- Bank A erwartet um 09:05 Uhr eine TARGET2-Einzahlung von 300 Mio. von Bank B
- Bank B wartet ihrerseits auf ein CLS-Settlement, das erst nach Abschluss der CLS-Runde (09:30 Uhr) kommt
- Bank A verpasst ihre CLS-Frist, weil das TARGET2-Settlement zu spät kommt

Die **SWIFT Liquidity Bridge** (und ihr Nachfolger im ISO-20022-Umfeld) adressiert dieses Problem durch standardisierte Liquiditätsinformationsaustausche zwischen Systemen — aber eine vollständige technische Integration der unterschiedlichen Systeme existiert nicht.

**Regulatory Response:**
CPSS (heute CPMI) hat in seinem Papier "Interoperability and Payment System Design" (2008) Prinzipien für Cross-System-Koordination formuliert, die jedoch rechtlich nicht bindend sind.

### Gridlock Resolution in EURO1 (DNS-System)

EURO1 ist ein DNS-System (Deferred Net Settlement), das von EBA Clearing betrieben wird. Im Gegensatz zu RTGS werden Zahlungen in EURO1 über den Tag akkumuliert und am Tagesende netto in TARGET2 abgewickelt.

**Gridlock-Problem in DNS:**
Da das Settlement erst am Tagesende stattfindet, entsteht eine besondere Art von Gridlock: Ein Teilnehmer, der im Laufe des Tages eine übermäßig negative Nettoposition aufbaut (Bilateral Position Limit überschritten), wird vom System blockiert. Seine Zahlungen werden nicht mehr angenommen, was bei abhängigen Gegenparteien eine Kaskade auslösen kann.

**EURO1-Lösungsmechanismus:**
- **Bilateral Limits:** Jede Bank setzt Limits für jede Gegenpartei
- **Multilateral Limits:** Gesamtlimit über alle Gegenparteien
- **Loss-Sharing-Pool:** Falls ein Teilnehmer am Tagesende nicht zahlen kann, greifen die anderen Teilnehmer auf einen vorab dotierten Fonds zurück (Solidarhaftung)
- **Forced Unwinding:** Im Extremfall werden alle Transaktionen des ausgefallenen Teilnehmers rückgebucht

### Historische Gridlock-Ereignisse

**Bankhaus Herstatt (1974):**
Obwohl kein klassischer Gridlock, war Herstatt Auslöser für die Erkenntnis, dass Systemabhängigkeiten im Zahlungsverkehr systemisches Risiko erzeugen. Der Abbruch der Devisen-Gegenleistungen blockierte zahlreiche FX-Transaktionen.

**Fedwire, frühes RTGS (1980er):**
In den frühen Jahren von Fedwire (US-RTGS) ohne Optimierungsalgorithmen gab es regelmäßig "traffic jams" — Tage, an denen das System durch Liquiditätshortung der Banken spürbar verlangsamt wurde. Die Fed reagierte mit Anreizen für frühere Zahlungsabwicklung und letztlich der Einführung von Offsetting-Mechanismen.

**9/11-Anschläge (2001):**
Nach den Terroranschlägen kollabierte die Clearingfunktion des New Yorker Finanzsystems vorübergehend. Einige Banken konnten ihre Niederlassungen nicht erreichen, was zu massiven Queue-Akkumulationen in Fedwire führte. Die Fed reagierte mit massiver Bereitstellung von Intraday-Liquidität und verlängerten Betriebszeiten.

**Lehman Brothers (2008):**
Lehmans Kollaps am 15. September 2008 erzeuge zwar keinen klassischen Gridlock, zeigte aber die systemische Interdependenz: Zahlungen, die Lehman als Gegenpartei hatten, konnten nicht abgewickelt werden, was zu Sicherheitsleistungs-Forderungen und Liquiditätsentzug bei Hunderten von Instituten führte.

## Ablauf / Prozess

```mermaid
flowchart TD
    A[Zahlungsauftrag eingestellt\nin RTGS-Queue] --> B{Ausreichend\nGuthaben?}
    B -- Ja --> C[Sofortige Abwicklung\nRTGS-Buchung]
    B -- Nein --> D[Einreihung in\nWarteschlange Queue]

    D --> E[Bilateral Offsetting\nPrüfung alle N Minuten]
    E --> F{Gegenseitige\nZahlung vorhanden?}
    F -- Ja --> G[Bilateral Netting\nAbwicklung mit Differenzbetrag]
    F -- Nein --> H[Multilateral Offsetting\nZyklussuche im Graph]

    H --> I{Zyklus\ngefunden?}
    I -- Ja --> J[Simultane multilaterale\nAbwicklung aller Zyklusbanken]
    I -- Nein --> K{Systemischer\nGridlock erkannt?}

    K -- Nein --> L[Queue bleibt bestehen\nNächster Optimierungslauf]
    K -- Ja --> M[Gridlock-Auflösungs-\nProzedur aktiviert]

    M --> N[Zentralbank benachrichtigt]
    M --> O[Erweiterte Liquiditäts-\nbereitstellung EZB]
    M --> P[Zwangsabwicklung oder\nEntry-Stornierung]

    G --> Q[Liquidität freigegeben\nFolge-Queue prüfen]
    J --> Q
    L --> E

    style C fill:#90EE90
    style G fill:#90EE90
    style J fill:#90EE90
    style M fill:#FFB6C1
    style P fill:#FFB6C1
```

## Häufige Missverständnisse

**Missverständnis 1: "Gridlocks sind in modernen Systemen vollständig gelöst"**
Falsch. Optimierungsalgorithmen reduzieren Gridlock-Risiko erheblich, eliminieren es aber nicht vollständig. Insbesondere Cross-System-Gridlocks (zwischen verschiedenen Zahlungsinfrastrukturen) sind nach wie vor ein reales operatives Risiko. CPMI und EZB betonen in ihren Oversight-Berichten regelmäßig, dass Intraday-Liquiditätsmanagement weiterhin eine kritische Funktion bleibt.

**Missverständnis 2: "Netting-Systeme (DNS) sind gegen Gridlocks immun, weil kein RTGS stattfindet"**
Falsch. In DNS-Systemen wie EURO1 entstehen Gridlocks durch überschrittene Bilateral Position Limits: Eine Bank, die ihr Limit überschreitet, wird von weiteren Transaktionen ausgeschlossen, was Gegenparteien, die auf eingehende Zahlungen warten, ebenfalls blockieren kann. Der Mechanismus ist anders, das Grundproblem — zirkuläre Abhängigkeiten — ist dasselbe.

**Missverständnis 3: "Später zahlen ist immer die kostengünstigere Strategie für Banken"**
Falsch. Strategisches Hinauszögern von Zahlungen (Late Payment) reduziert zwar den Intraday-Liquiditätsbedarf der einzelnen Bank, erhöht aber das systemische Gridlock-Risiko. Einige Aufsichtsbehörden (u.a. Bundesbank) beobachten die Zahlungstiming-Statistik (BCBS Indikator 7) aktiv und können Banken mit auffälligem Spät-Zahlungsverhalten direkt ansprechen.

## Querverweise

- Voraussetzung: [Intraday-Liquiditätsmanagement in RTGS](intraday-liquiditaet.md)
- Vertiefung: [TARGET2 — Architektur und Betrieb](../stufe-3-europa/target2.md)
- Verwandte Themen: [Herstatt-Risiko und CLS-Settlement](herstatt-risiko.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [EZB TARGET2 Technical Documentation (2023)](https://www.ecb.europa.eu/paym/target/target2/html/index.en.html) | Offizielle Dokumentation | ⭐⭐⭐⭐⭐ |
| [Bech/Garratt (2003) — The Intraday Liquidity Management Game](https://www.bis.org/publ/work141.pdf) | Akademisch | ⭐⭐⭐⭐⭐ |
| [BIS CPSS — Interoperability and Payment System Design (2008)](https://www.bis.org/publ/cpss84.pdf) | Offizielles Dokument | ⭐⭐⭐⭐⭐ |
| [Diehl/Kaminska (2017) — The Impact of RTGS Algorithms](https://www.bundesbank.de/resource/blob/701600/discussion-paper.pdf) | Forschungspapier | ⭐⭐⭐⭐ |
| [EBA Clearing — EURO1 System Description](https://www.ebaclearing.eu/services/euro1) | Offizielle Dokumentation | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Skizzieren Sie einen Gridlock mit vier beteiligten Banken als gerichteten Graphen. Welche Bedingung muss erfüllt sein, damit Multilateral Offsetting den Gridlock auflösen kann, ohne dass eine Bank zusätzliche Liquidität bereitstellen muss?

2. Bech und Garratt (2003) modellieren Intraday-Liquiditätsmanagement als Gefangenendilemma. Erklären Sie die Spielstruktur: Was ist die dominante Strategie jedes Spielers, und warum führt das Nash-Gleichgewicht zu einer suboptimalen Gesamtlösung?

3. Worin liegt der fundamentale Unterschied zwischen einem Gridlock in einem RTGS-System und einer Blockierung in einem DNS-System? Welche Lösungsmechanismen sind jeweils verfügbar?

4. Ein Cross-System-Gridlock entsteht zwischen TARGET2 und CLS. Welche institutionellen und technischen Hindernisse erschweren die koordinierte Auflösung, und welche Mechanismen existieren heute für eine Eskalation?

5. Erklären Sie, warum die algorithmische Komplexität des Multilateral-Offsetting-Problems als NP-vollständig eingestuft wird. Welche praktischen Konsequenzen hat das für das System-Design von TARGET2?
