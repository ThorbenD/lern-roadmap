---
title: "Gridlock-Resolution in RTGS- und Netting-Systemen"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Bech/Garratt (2003) — The Intraday Liquidity Management Game (BIS Working Paper)"
  - "BIS CPSS — Interoperability and Payment System Design (2008)"
  - "EZB TARGET2 Technical Documentation (2023)"
verwandte_themen:
  - "./intraday-liquiditaet.md"
  - "./herstatt-risiko.md"
  - "../stufe-3-europa/target2.md"
---

# Gridlock-Resolution in RTGS- und Netting-Systemen

## Lernziel

> - Gridlock als Graph-Problem (zirkuläre Abhängigkeiten) modellieren und von einfachem Liquiditätsmangel abgrenzen.
> - Bilateral vs. Multilateral Offsetting vergleichen (inkl. NP-Vollständigkeit) und Bech/Garratt (2003) spieltheoretisch einordnen.
> - RTGS-Gridlocks vs. DNS-Gridlocks (EURO1) und den Loss-Sharing-Pool erklären.

## Einordnung

Ein **Gridlock** entsteht, wenn Banken A → B → C → A gegenseitig auf Eingang warten, bevor sie zahlen. Kein Teilnehmer hat per se zu wenig Liquidität — aber ohne Koordination kommt das System zum Stillstand. Graphentheoretisch: Zyklus im Warteschlangen-Graphen.

## Inhalt

### Gridlock als Graph-Problem

- **Knoten** = Banken; **Kanten** = wartende Zahlungen
- **Gridlock** = Zyklus, bei dem alle Kanten gleichzeitig in der Queue warten
- Beispiel: A schuldet B 100 Mio., B schuldet C 100 Mio., C schuldet A 100 Mio. — alle Salden = 0, aber kein Teilnehmer kann unilateral starten

**Bech/Garratt (2003):** Spieltheoretisches Modell — jede Bank hat Anreiz, Zahlungen hinauszuzögern ("Free Rider" auf frühe Zahler). Nash-Gleichgewicht = maximale Liquiditätshortung, minimale Abwicklungseffizienz. → Systembetreiber muss Koordinationsanreize setzen.

### RTGS vs. DNS-Gridlocks

| Merkmal | RTGS (TARGET2) | DNS (EURO1) |
|---|---|---|
| Gridlock-Typ | Intraday Queue-Zyklus | Überschreitung Bilateral Limit |
| Ursache | Liquiditätshortung, FIFO | Hohe Netto-Debitposition |
| Lösung | Bilateral/Multilateral Offsetting | Loss-Sharing-Pool, Forced Unwinding |
| Settlement-Zeitpunkt | Sofort (RTGS) | Tagesende (DNS) |
| Konsequenz bei Ausfall | Queue-Stau → Systemstress | Solidarhaftung der Teilnehmer |

### Offsetting-Algorithmen in TARGET2

**Bilateral Offsetting:** Prüft Paare — A schuldet B 80 Mio., B schuldet A 60 Mio. → Netting, nur 20 Mio. bewegen sich.

**Multilateral Offsetting:** Sucht Zyklen über N Banken (Tiefensuche im Graphen). Simultane Abwicklung aller Zyklusbanken. **NP-vollständig** → heuristische Algorithmen mit Zeitlimit. Ergebnis: 30–50% Liquiditätseinsparung (EZB-Studie).

### Loss-Sharing-Pool (EURO1)

EURO1-Teilnehmer hinterlegen kollektiven Liquiditätsfonds. Bei Default eines Mitglieds:
1. Transaktionen werden rückgebucht (Forced Unwinding)
2. Restnetto-Verluste auf verbleibende Banken nach vorab festgelegtem Schlüssel verteilt

## Ablauf / Prozess

```mermaid
flowchart TD
    A[Zahlungsauftrag in RTGS-Queue] --> B{Ausreichend Guthaben?}
    B -- Ja --> C[Sofortige Abwicklung]
    B -- Nein --> D[Queue — Bilateral Offsetting]
    D --> E{Gegenseitige Zahlung vorhanden?}
    E -- Ja --> F[Bilateral Netting → Differenzbetrag abwickeln]
    E -- Nein --> G[Multilateral Offsetting — Zyklussuche]
    G --> H{Zyklus gefunden?}
    H -- Ja --> I[Simultane Abwicklung aller Zyklusbanken]
    H -- Nein --> J[Queue bleibt — nächster Optimierungslauf]

    style C fill:#90EE90
    style F fill:#90EE90
    style I fill:#90EE90
```

## Häufige Missverständnisse

**„Gridlock = Liquiditätsmangel."** Gridlock kann entstehen, obwohl alle beteiligten Banken ausreichend Liquidität hätten — das Problem ist zirkuläre Abhängigkeit, nicht absoluter Mangel.

**„DNS-Systeme sind gegen Gridlocks immun."** DNS eliminiert Intraday-Gridlocks, aber Überschreitung von Bilateral Position Limits in EURO1 blockiert Teilnehmer und kann Kaskaden auslösen — selber Grundmechanismus, anderer Zeitpunkt.

## Querverweise

- Voraussetzung: [Intraday-Liquiditätsmanagement](./intraday-liquiditaet.md)
- Verwandte Themen: [Herstatt-Risiko & CLS](./herstatt-risiko.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bech/Garratt (2003) — Intraday Liquidity Management Game](https://www.bis.org/publ/work141.pdf) | Akademisch | ⭐⭐⭐⭐⭐ |
| [BIS CPSS — Interoperability and Payment System Design (2008)](https://www.bis.org/cpmi/publ/d84.htm) | BIS-Bericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Erkläre Gridlock als Graph-Problem: Warum kann ein Zyklus entstehen, obwohl alle Banken genug Liquidität hätten?
2. Was ist das spieltheoretische Problem nach Bech/Garratt (2003), und wie führt das Nash-Gleichgewicht zu suboptimaler Abwicklung?
3. Erkläre den Loss-Sharing-Pool in EURO1: Welches Risiko adressiert er, und wie verteilt er Verluste im Default-Fall?
