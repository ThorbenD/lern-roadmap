---
title: "Wechselkurse und Devisenhandel"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "BIS Triennial Central Bank Survey on FX (2022)"
  - "Deutsche Bundesbank: Glossar Devisenkurs"
  - "BIS: Herstatt Risk and Payment versus Payment (2008)"
verwandte_themen:
  - "korrespondenzbanken-nostro-vostro.md"
  - "herstatt-risiko.md"
  - "internationale-zahlungssysteme-ueberblick.md"
---

# Wechselkurse und Devisenhandel

## Lernziel

> - Geldkurs (Bid), Briefkurs (Ask) und Spread erklären.
> - Spot-Kurs und Forward-Kurs unterscheiden; Zinsparität einordnen.
> - FX-Settlement-Risiko (Herstatt-Risiko) im Zahlungsverkehrskontext identifizieren.

## Einordnung

Mit 7,5 Billionen USD Tagesumsatz (BIS 2022) ist der Devisenmarkt der größte Finanzmarkt der Welt. Jede grenzüberschreitende Fremdwährungszahlung erfordert eine FX-Konversion — das FX-Settlement-Risiko ist die kritischste Zahlungsverkehrsdimension.

## Inhalt

### Bid / Ask / Spread

```
EUR/USD: Bid = 1,0845 | Ask = 1,0855
```

- **Geldkurs (Bid):** Market Maker kauft Basiswährung → Kunde verkauft EUR zu 1,0845
- **Briefkurs (Ask):** Market Maker verkauft Basiswährung → Kunde kauft EUR zu 1,0855
- **Spread:** 1,0855 − 1,0845 = 10 Pips → Vergütung des Market Makers für Liquidität

### Spot vs. Forward

| Merkmal | Spot | Forward |
|---|---|---|
| Lieferung | T+2 (Standard) | Zukünftiges Datum (1 Woche bis 12 Monate) |
| Kursbildung | Aktueller Marktpreis | Berechnet aus Zinsdifferential |
| Anwendung | Laufende FX-Konversionen | Absicherung (Hedging) |

**Zinsparität:** Forward = Spot × (1 + Inlandszins) / (1 + Auslandszins). Forward-Kurse sind keine Markterwartung, sondern rechnerische Folge des Zinsdifferentials.

### FX-Risiken im Zahlungsverkehr

**Wechselkursrisiko:** Wert einer Fremdwährungsposition ändert sich durch Kursbewegungen — relevant für Unternehmen mit Fremdwährungsforderungen.

**Herstatt-Risiko (Principal Risk):** Eine Seite hat gezahlt, die andere fällt aus bevor sie liefert. Benannt nach dem Bankenkollaps 1974: DM-Seite der FX-Transaktionen wurde abgewickelt, USD-Seite nie geliefert. CLS Bank löst dieses Problem für 18 Währungen durch simultanes PvP-Settlement — für Nicht-CLS-Transaktionen besteht das Risiko weiterhin.

## Ablauf / Prozess

```mermaid
flowchart LR
    A[Unternehmen benötigt<br/>100.000 USD] --> B[Hausbank quotiert<br/>EUR/USD: 1,0845/1,0855]
    B --> C{Kurs akzeptiert?}
    C -->|Ja| D[Konversion:<br/>100.000 / 1,0855 = 92.120 EUR<br/>Belastung EUR-Konto]
    D --> E[Bank sendet USD via<br/>Nostro-Konto bei US-Bank]
    E --> F[CHIPS/Fedwire:<br/>USD-Zahlung zum<br/>US-Empfänger]
    F --> G[Empfänger erhält 100.000 USD]

    style D fill:#FFE5B4
    style G fill:#90EE90
```

## Häufige Missverständnisse

**„Spot bedeutet sofortige Lieferung am gleichen Tag."**
Im professionellen FX-Markt bedeutet Spot standardmäßig T+2. Nur „Today" oder „Tom"-Transaktionen liefern früher.

**„Das Herstatt-Risiko existiert heute nicht mehr."**
CLS eliminiert das Risiko nur für CLS-Währungen und CLS-Mitglieder. Zahlreiche Emerging-Market-Währungen und Nicht-CLS-Transaktionen haben weiterhin unbesichertes FX-Settlement-Risiko im Billionen-Dollar-Bereich täglich.

## Querverweise

- Vertiefung: [Herstatt-Risiko](../stufe-7-experten/herstatt-risiko.md)
- Verwandte Themen: [Korrespondenzbanken](korrespondenzbanken-nostro-vostro.md), [Internationale Zahlungssysteme](../stufe-4-international/internationale-zahlungssysteme-ueberblick.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BIS Triennial Central Bank Survey 2022](https://www.bis.org/statistics/rpfx22.htm) | BIS-Statistik | ⭐⭐⭐⭐⭐ |
| [BIS: FX settlement risk (2022)](https://www.bis.org/publ/qtrpdf/r_qt2212f.htm) | BIS Quarterly Review | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. EUR/USD: Bid=1,0800, Ask=1,0820. Welchen Kurs zahlt ein Unternehmen, das EUR kaufen und USD verkaufen möchte?
2. Warum sind Forward-Kurse keine Markterwartungen für zukünftige Kassapreise?
3. Erklären Sie das Herstatt-Risiko anhand einer EUR/USD-Transaktion — und wie CLS es löst.
