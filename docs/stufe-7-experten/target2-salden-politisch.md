---
title: "TARGET2-Salden: Entstehung und wirtschaftspolitische Debatte"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Hans-Werner Sinn (2012) — Die Target-Falle"
  - "Deutsche Bundesbank Monatsbericht März 2012 — TARGET2-Salden"
  - "Draghi (2013) — TARGET Balances and the Financial Crisis (BIS)"
verwandte_themen:
  - "../stufe-3-europa/target2.md"
  - "./cpmi-red-book.md"
  - "../stufe-5-compliance/ezb-aufsicht.md"
---

# TARGET2-Salden: Entstehung und wirtschaftspolitische Debatte

## Lernziel

> - Den Buchungsmechanismus von TARGET2-Salden anhand einer Buchungskette (Zahlung Spanien → Deutschland) rekonstruieren.
> - Sinn-These (Salden als versteckte Kredite) und EZB-Gegenposition präzise gegenüberstellen.
> - US-ISA-System als Vergleich heranziehen und erklären, warum dort kein äquivalentes politisches Problem entsteht.

## Einordnung

TARGET2-Salden = **Forderungen und Verbindlichkeiten zwischen nationalen Zentralbanken des Eurosystems**, die als Buchungsresiduum aus grenzüberschreitenden Zahlungen entstehen. Technisch neutral — politisch hochkontrovers: 2011/2012 entfachten sie die schillerndste volkswirtschaftliche Debatte der Eurokrise.

## Inhalt

### Entstehungsmechanismus (Beispiel: Spanien → Deutschland)

1. Spanisches Unternehmen überweist 1 Mio. EUR an deutsche Bank
2. **Banco de España:** TARGET2-Verbindlichkeit ggü. EZB +1 Mio.
3. **Bundesbank:** TARGET2-Forderung ggü. EZB +1 Mio.
4. Salden akkumulieren, wenn Geldflüsse nicht ausgeglichen sind

**Zwei Phasen der Saldo-Ausweitung:**

| Zeitraum | Bundesbank-Forderung | Ursache |
|---|---|---|
| 2007 | ~100 Mrd. EUR | Normalniveau |
| Ende 2012 | ~750 Mrd. EUR | Kapitalflucht (Eurokrise) |
| 2017 | ~900 Mrd. EUR | EZB-Anleihekaufprogramm APP |
| März 2022 | ~1.200 Mrd. EUR | APP-Maximum |
| 2024 | ~1.100 Mrd. EUR | APP-Abbau |

### Sinn-These vs. EZB-Position

**Hans-Werner Sinn (2012 — "Die Target-Falle"):**
- TARGET2-Salden = faktische Kredite der Bundesbank an Krisenländer
- Unbegrenzte EZB-Refinanzierung ermöglichte Kapitalabfluss ohne politisches Mandat
- Bei Euroaustritt Spaniens: Forderungen wertlos (Peseta-Abwertung ~30%)
- Bundesbank-Verlust = ~26% (EZB-Kapitalschlüssel) × Summe der Verbindlichkeiten

**EZB/Bundesbank-Gegenposition:**
- Verbindlichkeit der Banco de España besteht ggü. EZB (Eurosystem), **nicht** ggü. Bundesbank
- Im Fortbestehen des Euroraums: keine zusätzlichen Risiken — normale Buchungsresiduen
- APP-Saldoanstieg 2015–2022 durch geldpolitische Maßnahmen, **nicht** durch Kapitalflucht
- Weidmann-Kompromiss: Collateral-Anforderungen für TARGET2-Salden (von EZB abgelehnt)

### Vergleich: Federal Reserve ISA-System

| Aspekt | TARGET2 | Federal Reserve ISA |
|---|---|---|
| Saldo-Ausgleich | Keine automatische Verrechnung | Jährlich durch Gold-Zertifikate |
| Austritts-Szenario | Theoretisch möglich | Verfassungsrechtlich ausgeschlossen |
| Fiskalische Integration | Fehlend | Bundeshaushalt absorbiert Ungleichgewichte |
| Politisierung | Erheblich | Praktisch keine |

## Ablauf / Prozess

```mermaid
sequenceDiagram
    participant SpBank as Span. Geschäftsbank
    participant BdE as Banco de España
    participant EZB as EZB (Verrechnungs-Hub)
    participant BB as Bundesbank
    participant DeBank as Deutsche Geschäftsbank

    SpBank->>BdE: Refinanzierungsantrag (Kapitalflucht)
    BdE->>SpBank: EZB-Kredit gegen Collateral
    SpBank->>BdE: TARGET2-Zahlung → Deutschland
    BdE->>EZB: T2-Verbindlichkeit +100 Mio.
    EZB->>BB: T2-Forderung für Bundesbank +100 Mio.
    BB->>DeBank: Reservekonto +100 Mio.
    Note over BB: Bundesbank-Forderung wächst → >1.000 Mrd. (2022)
```

## Häufige Missverständnisse

**„TARGET2-Salden sind Schulden Spaniens an Deutschland."** Die Verbindlichkeit der Banco de España besteht ggü. der **EZB** (dem Eurosystem), nicht bilateral ggü. der Bundesbank.

**„Steigende Bundesbank-Forderungen = Krisenindikation."** Die Phase 2015–2022 zeigt: APP-Anleihekäufe erzeugen identische Buchungen wie Kapitalflucht — aber völlig unterschiedliche wirtschaftliche Bedeutung.

## Querverweise

- Voraussetzung: [TARGET2 — Grundlagen](../stufe-3-europa/target2.md)
- Vertiefung: [CPMI Red Book](./cpmi-red-book.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Hans-Werner Sinn — Die Target-Falle (2012)](https://www.ifo.de/publikationen/2012/monographie/die-target-falle) | Buch (These) | ⭐⭐⭐⭐⭐ |
| [Bundesbank Monatsbericht März 2012](https://www.bundesbank.de/resource/blob/690546/monatsbericht-maerz-2012.pdf) | Offizieller Bericht | ⭐⭐⭐⭐⭐ |
| [Draghi (2013) — TARGET Balances (BIS)](https://www.bis.org/review/r130201b.pdf) | Rede/Offiziell | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Skizziere die Buchungskette, wenn ein griechischer Investor 1 Mio. EUR auf ein deutsches Konto transferiert — welche Bilanzen ändern sich, wie verändert sich der TARGET2-Saldo?
2. Was ist der fundamentale Unterschied zwischen Sinn-Interpretation und EZB-Interpretation? Welche implizite Annahme über die Zukunft des Euroraums liegt dem Unterschied zugrunde?
3. Warum erzeugen US-ISA-Salden keine äquivalente politische Kontroverse? Nenne drei institutionelle Unterschiede.
