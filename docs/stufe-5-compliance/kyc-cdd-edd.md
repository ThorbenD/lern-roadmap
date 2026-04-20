---
title: "KYC, Customer Due Diligence & Enhanced Due Diligence"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "BaFin Auslegungs- und Anwendungshinweise zum GwG (AuA GwG), 2021"
  - "FATF Guidance on Customer Due Diligence and Beneficial Ownership, 2023"
  - "Geldwäschegesetz (GwG)"
verwandte_themen:
  - "./verdachtsmeldungen.md"
  - "./sanktionslisten-screening.md"
  - "./zag-bafin-lizenztypen.md"
---

# KYC, Customer Due Diligence & Enhanced Due Diligence

## Lernziel

> - SDD, CDD und EDD anhand konkreter Risikomerkmale abgrenzen.
> - Beneficial Owner (§ 3 GwG, 25%-Schwelle) und Transparenzregister erklären.
> - PEP-Kategorien und laufende Überwachungspflichten kennen.

## Einordnung

KYC (Know Your Customer) ist das Grundprinzip der Kundensorgfalt. Das GwG konkretisiert es risikoadjustiert in drei Intensitätsstufen — proportional zum Geldwäscherisiko des Kunden.

## Inhalt

### CDD-Standardpflichten (§ 10 GwG)

| Pflicht | Rechtsgrundlage | Beschreibung |
|---|---|---|
| Identifizierung Vertragspartner | § 10 Abs. 1 Nr. 1 | Name, Adresse, Geburtsdatum, ID-Dokument |
| Wirtschaftlich Berechtigter | § 10 Abs. 1 Nr. 2 | Beneficial Owner (BO) feststellen |
| Zweck der Geschäftsbeziehung | § 10 Abs. 1 Nr. 3 | Dokumentierter Hintergrund |
| Laufende Überwachung | § 10 Abs. 1 Nr. 5 | Transaktionsmonitoring |

**Beneficial Owner (§ 3 GwG):** Natürliche Person, in deren Eigentum oder Kontrolle der Vertragspartner steht. Schwelle: >25% Kapitalanteile oder Stimmrechte. Kann kein BO ermittelt werden → gesetzlicher Vertreter gilt als fiktiver BO.

**Transparenzregister:** Beim Bundesanzeiger geführtes Vollregister wirtschaftlich Berechtigter juristischer Personen (seit AMLD5).

### SDD vs. CDD vs. EDD

| Merkmal | SDD (§ 14 GwG) | Standard CDD (§ 10 GwG) | EDD (§ 15 GwG) |
|---|---|---|---|
| Risiko | Gering | Mittel | Hoch |
| Beispiele | Behörden, bestimmte Versicherungen | Reguläre Privatkunden | PEPs, Hochrisikoländer |
| Dokumentation | Reduziert | Standard | Erweitert + Seniormanagement-Freigabe |
| Herkunftsnachweis | — | — | Source of Funds erforderlich |

### PEP — Politically Exposed Person

- **Domestic PEP:** Amtsträger im Inland
- **Foreign PEP:** Amtsträger in anderem Staat (erhöhtes Risiko)
- **International PEP:** Führungskräfte internationaler Organisationen

PEPs → immer EDD (§ 15 Abs. 3 Nr. 1 GwG). Ehemalige PEPs bleiben mind. 12–18 Monate unter erhöhten Sorgfaltspflichten.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Neuer Kunde]) --> B{Risikobewertung<br/>§ 10 Abs. 2 GwG}
    B --> C{Geringes Risiko?}
    C -->|Ja| D[SDD — § 14 GwG]
    C -->|Nein| E{Erhöhtes Risiko?<br/>PEP, Hochrisikoland}
    E -->|Nein| F[Standard CDD — § 10 GwG]
    E -->|Ja| G[EDD — § 15 GwG<br/>+ Seniormanagement-Freigabe]
    D --> H[Laufende Überwachung<br/>§ 10 Abs. 1 Nr. 5 GwG]
    F --> H
    G --> H
    H --> I{Auffälligkeit?}
    I -->|Ja| J[Verdachtsmeldung<br/>§ 43 GwG prüfen]
    I -->|Nein| K([Weiter beobachten])
```

## Häufige Missverständnisse

**„25%-Schwelle ist absolut — darunter kein wirtschaftlich Berechtigter."** Die 25%-Schwelle ist ein Indikator, kein abschließendes Kriterium. Auch geringere Anteile können Kontrolle begründen (Stimmrechtsbindungsverträge, Vetorechte). Die Kontrolle ist in der Substanz zu prüfen (§ 3 Abs. 2 S. 2 GwG).

**„SDD bedeutet, den Kunden gar nicht zu identifizieren."** SDD erlaubt vereinfachte Durchführung — die Pflichten entfallen nicht. Identifizierung bleibt erforderlich, kann aber mit reduziertem Aufwand erfolgen.

## Querverweise

- Vertiefung: [Verdachtsmeldungen (STR/SAR)](./verdachtsmeldungen.md)
- Verwandte Themen: [Sanktionslisten-Screening](./sanktionslisten-screening.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [BaFin AuA GwG](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Auslegungsentscheidung/2021/ae_210330_AuA_GwG.html) | Behördenleitfaden | ⭐⭐⭐⭐⭐ |
| [Geldwäschegesetz (GwG)](https://www.gesetze-im-internet.de/gwg_2017/) | Gesetz | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was ist ein wirtschaftlich Berechtigter nach § 3 GwG, und was gilt, wenn kein BO ermittelbar ist?
2. Welche drei PEP-Kategorien gibt es, und wie lange unterliegen ehemalige PEPs erhöhten Pflichten?
3. Was unterscheidet SDD von EDD — nennen Sie je ein konkretes Anwendungsbeispiel?
