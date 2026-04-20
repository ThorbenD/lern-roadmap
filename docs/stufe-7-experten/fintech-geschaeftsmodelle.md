---
title: "Fintech-Geschäftsmodelle: Wise, Revolut, Stripe"
stufe: 7
kategorie: "Experten-Level"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Wise plc — Annual Report 2023/2024"
  - "McKinsey — Fintech Report 2023"
  - "BIS Working Paper Nr. 1100 — BigTech and FinTech in Financial Services (2023)"
verwandte_themen:
  - "./payment-strategie-banken.md"
  - "./kartenorganisationen-interchange.md"
  - "../stufe-6-modern/instant-payments.md"
---

# Fintech-Geschäftsmodelle: Wise, Revolut, Stripe

## Lernziel

> - Wise, Revolut und Stripe in Wertschöpfungslogik, Lizenzstruktur und Unit Economics beschreiben.
> - Regulatorische Arbitrage (EMI vs. Vollbank) mit Chancen und Grenzen (PSD2, MiCA, DORA) erklären.
> - Unbundling-These anwenden: Was haben Fintechs disrupriert, was nicht?

## Einordnung

Fintechs griffen die attraktivsten Bankleistungen heraus (internationale Überweisungen, Karten-FX, Developer-Payments) und nutzten günstigere Lizenzkategorien (EMI statt Vollbank). Heute nähern sich beide Seiten an: Fintechs werden regulierter, Banken digitaler. Frage: Wer kontrolliert langfristig Kundenerlebnis und Daten?

## Inhalt

### Lizenz-Arbitrage: EMI vs. Vollbank

| Merkmal | E-Geld-Institut (EMI) | Vollbank |
|---|---|---|
| Startkapital | 350.000 EUR | 5.000.000 EUR |
| Einlagengeschäft | Nein (kein Kredit) | Ja |
| Einlagensicherung | Nein (Treuhandkonten) | Ja (100.000 EUR) |
| Compliance-Kosten | ~30–50% der Vollbank | 100% |
| Jurisdiktion | Litauen/Irland + EU-Passporting | National |

**Grenzen:** PSD2-Harmonisierung, MiCA (2024 Krypto), DORA (2025) — bei Skalierung proportionale Anforderungen → Revolut hat 2023 Vollbanklizenz aktiviert.

### Wise — Transparenz und PeertoPeer-FX

- **Gegründet:** 2011, London; IPO Juli 2021 (LSE Direktlisting)
- **Kernmodell:** Mid-Market-FX-Kurs (kein versteckter Spread); typische Kosten 0,35–1,5% vs. 3–6% bei Banken
- **Take Rate:** ~0,7–0,8% auf Transaktionsvolumen
- **Profitabilität:** Umsatz ~1,1 Mrd. GBP (2024), Nettomarge ~20% — ungewöhnlich profitabel für Fintechs
- **Lizenz:** PI (FCA UK, Litauen); **keine Einlagensicherung**

### Revolut — Super-App und Banklizenz-Strategie

- **Gegründet:** 2015, London; ~50 Mio. Nutzer (2024)
- **Freemium-Modell:** Standard (0 EUR) → Plus (3,99) → Premium (9,99) → Ultra (45 EUR/Monat)
- **Lizenzweg:** EMI (Litauen) → **Vollbank UAB 2023** (EU-Passporting) → Einlagensicherung aktiviert
- **Profitabilität:** 2023 erstmals operativer Gewinn (438 Mio. USD, UK-Bilanz)

### Stripe — API-First B2B-Payments

- **Gegründet:** 2010, San Francisco; Revenue ~14–15 Mrd. USD (2023), nicht börsennotiert
- **Modell:** B2B-Entwickler-API; Pricing 1,4% + 0,25 EUR (EU-Karte) / 2,9% + $0,30 (USA)
- **Take Rate:** ~1,5–2% (inkl. Value-Add: Radar, Billing, Connect, Issuing)
- **Stripe Connect:** Marktplatz-Splitting (Airbnb, Lyft) — komplexestes und profitabelstes Produkt

### Unbundling-Bilanz

**Disrupriert:** Internationale Überweisungen (Wise), Reise-/Prepaidkarten (Revolut, N26), Online-Akzeptanz (Stripe, Adyen), B2B-Plattform-Payments (Stripe Connect).

**Nicht disrupriert:** Hypotheken, Unternehmenskredite, Einlagen mit Einlagensicherung, Corporate Finance — regulatorischer Moat zu hoch.

## Ablauf / Prozess

```mermaid
graph LR
    subgraph Bank["Traditionelle Bank (vertikal)"]
        B_Infra[Eigene ZV-Infrastruktur] --> B_Core[Core-Banking + Compliance] --> B_Front[Filiale + App]
    end
    subgraph Fintech["Fintech-Stack (horizontal)"]
        F_Infra[AWS/GCP + BaaS-Partner] --> F_License[EMI / PI Lizenz] --> F_UX[Mobile-First API]
    end
    subgraph Konvergenz["Konvergenz 2024+"]
        K1[Revolut Bank UAB]
        K2[Stripe Treasury]
    end
    Bank -.->|Digital Investment| Konvergenz
    Fintech -.->|Regulierungsanpassung| Konvergenz

    style F_UX fill:#32CD32,color:#fff
    style B_Front fill:#4169E1,color:#fff
    style Konvergenz fill:#FFD700
```

## Häufige Missverständnisse

**„Fintechs sind außerhalb der Bankenregulierung."** Wise, Revolut und Stripe unterliegen als PI/EMI der vollen PSD2-, AML- und DSGVO-Regulierung sowie DORA ab 2025. Revolut Bank hat darüber hinaus die vollen Bankaufsichtsanforderungen.

**„Wise-Konten sind genauso sicher wie Bankkonten."** Wise hält Kundengelder auf Treuhandkonten — keine Einlagensicherung (100.000-EUR-Schutz). Revolut Bank UAB bietet nach Banklizenz-Aktivierung Einlagensicherung.

## Querverweise

- Voraussetzung: [Payment-Strategie von Banken](./payment-strategie-banken.md)
- Vertiefung: [Kartenorganisationen und Interchange](./kartenorganisationen-interchange.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Wise plc — Annual Report 2023/2024](https://wise.com/gb/about/investor-relations) | Geschäftsbericht | ⭐⭐⭐⭐⭐ |
| [McKinsey Fintech Report 2023](https://www.mckinsey.com/industries/financial-services/our-insights/fintechs-a-new-paradigm-of-growth) | Branchenreport | ⭐⭐⭐⭐⭐ |
| [BIS Working Paper — BigTech and FinTech (2023)](https://www.bis.org/publ/work1100.htm) | Forschungspapier | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Vergleiche Wise (EMI) mit Revolut (EMI → Vollbank): Welche strategischen Überlegungen trieben Revolut zur Vollbanklizenz, und welche Kosten entstanden?
2. Beschreibe die Unit Economics von Wise: Take Rate, LTV eines Business-Kunden, und warum ist Wise profitabler als Revolut?
3. Stripe hat sein Modell auf Connect, Issuing und Treasury erweitert. Erkläre die strategische Logik: Warum ist horizontale Expansion attraktiver als tieferes Eindringen in einzelne Märkte?
