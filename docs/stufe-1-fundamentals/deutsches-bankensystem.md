---
title: "Das Deutsche Bankensystem"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "Deutsche Bundesbank: Bankenstatistik (2024)"
  - "DSGV: Sparkassen-Finanzgruppe Jahresbericht (2023)"
  - "BVR: Jahresbericht Genossenschaftliche FinanzGruppe (2023)"
verwandte_themen:
  - "rolle-zentralbanken.md"
  - "clearing-vs-settlement.md"
  - "emz-bundesbank.md"
---

# Das Deutsche Bankensystem

## Lernziel

> - Das Drei-Säulen-Modell (Privatbanken, Sparkassen, Genossenschaftsbanken) erklären.
> - Verbundstrukturen (DZ BANK, Landesbanken) und ihre Rolle im Zahlungsverkehr kennen.
> - Verstehen, warum die meisten deutschen Banken indirekte TARGET2-Teilnehmer sind.

## Einordnung

Deutschland hat ein weltweit einzigartiges Bankensystem: das **Drei-Säulen-Modell** aus privaten, öffentlich-rechtlichen und genossenschaftlichen Instituten — verankert in Gesetzen, nicht aufhebbar durch Marktentwicklung allein.

## Inhalt

| Säule | Institute | Verbund-/Spitzeninstitut | Eigentümer |
|---|---|---|---|
| **Privatbanken** | Deutsche Bank, Commerzbank, HypoVereinsbank, KfW | — | Aktionäre |
| **Sparkassen-Finanzgruppe** | ~360 Sparkassen, Landesbanken (LBBW, Helaba, BayernLB) | DekaBank (Fonds) | Kommunen (öffentlich-rechtlich) |
| **Genossenschaftlicher Verbund** | ~680 Volksbanken/Raiffeisenbanken | **DZ BANK** (Spitzeninstitut + Zahlungsverkehrs-Clearing) | Mitglieder (genossenschaftlich) |

**Deutsche Kreditwirtschaft (DK):** Dachorganisation aller fünf Spitzenverbände (BdB, DSGV, BVR, vdp, VÖB) — Hauptgesprächspartner gegenüber EZB, EPC und EU-Gesetzgeber.

**Konzentrationseffekt im Zahlungsverkehr:**
- ~1.000+ Banken in Deutschland, aber nur ~40 direkte TARGET2-Teilnehmer
- Sparkassen und Volksbanken sind **indirekte Teilnehmer** über Landesbanken bzw. DZ BANK
- IT-Dienstleister: Finanz Informatik (Sparkassen), Atruvia (Genossenschaftsbanken)

## Ablauf / Prozess

```mermaid
graph TD
    DK[Deutsche Kreditwirtschaft DK]

    DK --- BdB[Bundesverband<br/>deutscher Banken BdB]
    DK --- DSGV[DSGV<br/>Sparkassenverband]
    DK --- BVR[BVR<br/>Genossenschaftsverband]

    BdB --- DB[Deutsche Bank<br/>Commerzbank, HVB]

    DSGV --- SP[~360 Sparkassen]
    DSGV --- LB[Landesbanken<br/>LBBW, Helaba, BayernLB]

    BVR --- VB[~680 Volksbanken<br/>Raiffeisenbanken]
    BVR --- DZBANK[DZ BANK<br/>Spitzeninstitut]

    SP -.->|indirekte TARGET2<br/>Teilnahme| LB
    VB -.->|indirekte TARGET2<br/>Teilnahme| DZBANK
    LB -->|TARGET2 direkt| BuBa[Bundesbank / TARGET2]
    DZBANK -->|TARGET2 direkt| BuBa
    DB -->|TARGET2 direkt| BuBa
```

## Häufige Missverständnisse

**„Sparkassen und Landesbanken sind dasselbe Institut."**
Sparkassen (Kommunalebene) und Landesbanken (Landesebene) sind rechtlich selbstständige Institute mit unterschiedlichen Aufgaben (Retail vs. Wholesale/International).

**„Alle deutschen Banken sind direkte TARGET2-Teilnehmer."**
Die meisten Sparkassen und Volksbanken sind **indirekte Teilnehmer** über ihre Verbundinstitute — Direktteilnahme erfordert erhebliche technische und regulatorische Anforderungen.

## Querverweise

- Vertiefung: [Rolle der Zentralbanken](rolle-zentralbanken.md), [EMZ der Bundesbank](../stufe-2-inland/emz-bundesbank.md)
- Verwandte Themen: [Processing-Anbieter](../stufe-7-experten/processing-anbieter.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Bundesbank Bankenstatistik](https://www.bundesbank.de/de/statistiken/banken-und-andere-finanzielle-institute) | Offizielle Statistik | ⭐⭐⭐⭐⭐ |
| [Deutsche Kreditwirtschaft](https://die-dk.de) | Branchenverband | ⭐⭐⭐⭐ |

## Verständnisfragen

1. Welche drei Säulen hat das deutsche Bankwesen, und was unterscheidet sie rechtlich und strukturell?
2. Warum sind die meisten deutschen Sparkassen und Volksbanken keine direkten TARGET2-Teilnehmer?
3. Was ist die DZ BANK, und welche Rolle spielt sie im Zahlungsverkehr des genossenschaftlichen Verbunds?
