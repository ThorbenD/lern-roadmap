---
title: "TARGET2-Salden"
stufe: 3
kategorie: "Europäischer Zahlungsverkehr"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Deutsche Bundesbank: TARGET2-Saldo (monatliche Aktualisierung)"
  - "Sinn/Wollmershäuser: Target Loans, Current Account Balances and Capital Flows (2011)"
  - "EZB: TARGET Annual Report"
verwandte_themen:
  - "target2-vertieft.md"
  - "../stufe-7-experten/target2-salden-politisch.md"
  - "rolle-ezb-eba.md"
---

# TARGET2-Salden

## Lernziel

> - Entstehungsmechanismus von TARGET2-Salden erklären (Leistungsbilanzdefizite, Kapitalflüsse).
> - Kontroverse Sinn vs. EZB/Bundesbank-Mainstream kennen und einordnen.
> - Aktuellen Stand der Bundesbank-Forderungen kennen.

## Einordnung

TARGET2-Salden sind Forderungen und Verbindlichkeiten nationaler Zentralbanken des Eurosystems untereinander, die durch grenzüberschreitende Zahlungsströme entstehen. Ihr Ausmaß und ihre Risikobewertung sind dauerhaft umstritten.

## Inhalt

### Entstehungsmechanismus

```mermaid
flowchart LR
    A[Griechischer Importeur<br/>kauft deutsche Ware] --> B[Zahlung via TARGET2<br/>GR → DE]
    B --> C[Griechische NZB:<br/>TARGET2-Verbindlichkeit ↑]
    B --> D[Bundesbank:<br/>TARGET2-Forderung ↑]
    C --> E[EZB als Clearing-Stelle<br/>zwischen den NZBs]
    D --> E
```

**Drei Ursachen:**
1. **Leistungsbilanzdefizite:** Land importiert mehr als es exportiert → Netto-Abfluss via TARGET2
2. **Kapitalflucht:** Anleger transferieren Gelder aus Krisenländern nach Deutschland
3. **ELA (Emergency Liquidity Assistance):** Notkredite nationaler NZBs fließen oft in andere Länder

### Bundesbank-Saldo (historisch)

| Zeitpunkt | Bundesbank-Forderung |
|---|---|
| 2007 (vor Finanzkrise) | ~0 |
| 2012 (Euroschuldenkrise) | ~700 Mrd. EUR |
| 2022 (Höchststand) | ~1,2 Bio. EUR |
| 2024 | ~1,0–1,1 Bio. EUR |

**Größte Schuldner:** Italien (~600–700 Mrd.), Spanien (~400–500 Mrd.), Griechenland (~100 Mrd.).

### Kontroverse: Sinn vs. EZB/Bundesbank

| Aspekt | Sinn (ifo Institut) | EZB/Bundesbank (Mainstream) |
|---|---|---|
| Natur der Salden | Reale Kreditvergabe der Bundesbank | Buchhalterische Automatik des Systems |
| Risiko | Bei Euro-Zerfall verliert Bundesbank Forderungen | Solange Euro existiert: kein reales Risiko |
| Vergleich | Soll durch Gold/Wertpapiere besichert werden (wie Fed) | Wie Bayern → Hamburg: entsteht kein Anspruch |

**Grexit-Debatte 2015:** Bei einem griechischen Euro-Austritt wäre die TARGET2-Verbindlichkeit (~100 Mrd.) ohne klare rechtliche Regelung gewesen — ein Hauptgrund für die hohen Kosten eines Grexit.

## Häufige Missverständnisse

**„TARGET2-Salden sind Schulden Griechenlands bei Deutschland."** Es sind Verbindlichkeiten der griechischen NZB gegenüber der EZB. Die Bundesbank hat eine Forderung gegenüber der EZB — nicht direkt gegenüber Griechenland.

**„TARGET2-Salden müssen zurückgezahlt werden."** Innerhalb des laufenden Eurosystems gibt es keine Rückzahlungspflicht. Im US Fed-System werden Salden zwischen District Banks jährlich (teilweise) mit Gold beglichen — im Eurosystem nicht.

## Querverweise

- Voraussetzung: [TARGET2 vertieft](target2-vertieft.md), [Giralgeld vs. Zentralbankgeld](../stufe-1-fundamentals/giralgeld-vs-zentralbankgeld.md)
- Vertiefung: [TARGET2-Salden politisch](../stufe-7-experten/target2-salden-politisch.md)
- Verwandte Themen: [Rolle EZB und EBA](rolle-ezb-eba.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank: TARGET2-Saldo (monatlich)](https://www.bundesbank.de/de/aufgaben/themen/target2-saldo) | Offizielle Statistik | ⭐⭐⭐⭐⭐ |
| [EZB: Erläuterung TARGET2-Salden](https://www.ecb.europa.eu/paym/target/html/index.en.html) | EZB-Erläuterung | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erklären Sie, wie ein Leistungsbilanzdefizit zur Entstehung von TARGET2-Verbindlichkeiten führt.
2. Was ist der Kernunterschied zwischen der Sinn-Position und der EZB/Bundesbank-Mainstream-Position?
3. Welche Risiken würden bei einem hypothetischen Euro-Austritt eines Landes mit hoher TARGET2-Verbindlichkeit entstehen?
