---
title: "Verdachtsmeldungen (STR/SAR) nach GwG"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Geldwäschegesetz (GwG), insbesondere §§ 43–47, 56"
  - "BaFin — Auslegungs- und Anwendungshinweise zum GwG (AuA GwG), 2021"
  - "Financial Intelligence Unit (FIU) Deutschland — Jahresbericht 2023"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./sanktionslisten-screening.md"
  - "./zag-bafin-lizenztypen.md"
---

# Verdachtsmeldungen (STR/SAR) nach GwG

## Lernziel

> - § 43 GwG interpretieren: Niederschwelligkeit des Verdachtserfordernisses.
> - Internen von externem Meldeprozess (FIU/goAML) abgrenzen.
> - Tipping-Off-Verbot (§ 47 GwG) und Bußgeldrisiken (§ 56 GwG) kennen.

## Einordnung

Die Verdachtsmeldung (STR) ist das zentrale Instrument der aktiven Geldwäschebekämpfung. § 43 GwG setzt auf Verdacht — nicht auf Gewissheit.

## Inhalt

### Meldepflicht § 43 GwG

Meldepflichtig bei Tatsachen, die **darauf hindeuten** (nicht: beweisen), dass ein Vermögensgegenstand aus einer Straftat stammt oder eine Transaktion der Geldwäsche/Terrorismusfinanzierung dient.

**Auslöser (nicht abschließend):**
- Transaktionen ohne erkennbaren wirtschaftlichen Hintergrund
- Structuring (Bareinzahlungen knapp unter Meldeschwellen)
- Zahlungsströme in Hochrisikoländer ohne plausiblen Bezug
- Verweigerung der Identitätsangaben durch Kunden

### Meldeprozess

```
Mitarbeiter → interne Meldung → Geldwäschebeauftragter (GWB)
                                    ↓ unverzüglich
                               FIU Deutschland (goAML-Portal)
                                    ↓ Analyse
                          Strafverfolgungsbehörden / BKA
```

**Meldefrist:** Unverzüglich — spätestens nächster Werktag nach Entscheidung.

**goAML:** Bundesbank-Portal, XML-basiert. Pflichtangaben: Verpflichteter, Verdächtiger, Transaktion, Sachverhaltsdarstellung.

### Tipping-Off-Verbot (§ 47 GwG)

§ 47 verbietet, den Betroffenen oder Dritte über die Verdachtsmeldung oder laufende Ermittlungen zu informieren. Ausnahme: Gruppenintern und zwischen Finanzinstituten in begründeten Fällen.

**Konsequenzen:** Kontosperrung ohne Mitteilung des Grundes. Rückfragen ausweichend beantworten.

### STR vs. SAR

| Merkmal | STR | SAR (angelsächsisch) |
|---|---|---|
| Bezug | Einzelne Transaktion | Gesamtes Aktivitätsmuster |
| Verwendung | FATF, EU, DE (GwG) | USA (FinCEN), UK (NCA) |
| In DE | § 43 GwG — technisch STR, deckt auch Aktivitätssachverhalte | Nicht gebräuchlich |

### Bußgelder (§ 56 GwG)

- Unterlassene Meldung: bis **1 Mio. EUR**
- Systematische/wiederholte Verstöße: bis **5 Mio. EUR** oder 10% des Jahresumsatzes
- Zusätzlich: Namentliche Veröffentlichung (§ 57 GwG — Naming & Shaming)

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Mitarbeiter beobachtet<br/>auffälligen Sachverhalt]) --> B{Begründeter<br/>Verdacht?}
    B -->|Nein| C([Dokumentation &<br/>weiter beobachten])
    B -->|Ja| D[Interne Meldung an<br/>Geldwäschebeauftragten]
    D --> E[GWB prüft & dokumentiert]
    E --> F{Meldung an FIU?}
    F -->|Nein| G[Ablehnung mit<br/>Dokumentation]
    F -->|Ja| H[Externe Meldung via<br/>goAML an FIU]
    H --> I{Transaktion<br/>noch offen?}
    I -->|Ja| J[Warten auf FIU-Freigabe<br/>oder 3 Werktage § 46 GwG]
    I -->|Nein| K[Meldung dokumentieren]
    J --> L{FIU-Freigabe?}
    L -->|Ja / Frist| M[Transaktion ausführen]
    K --> N([Tipping-Off-Verbot<br/>§ 47 GwG beachten])
    M --> N
```

## Häufige Missverständnisse

**„Ich muss erst sicher sein, dass Geldwäsche vorliegt."** § 43 GwG setzt nur Verdacht voraus. Die Beurteilung obliegt den Strafverfolgungsbehörden. Zu hohe Hemmschwelle → Bußgeldrisiko.

**„Das Tipping-Off-Verbot gilt nur gegenüber dem Verdächtigen."** § 47 verbietet Information an jede Dritte Person — auch Geschäftspartner, Familienangehörige. Auch interne Weitergabe an nicht beteiligte Mitarbeiter kann problematisch sein.

## Querverweise

- Voraussetzung: [KYC, CDD & EDD](./kyc-cdd-edd.md)
- Vertiefung: [Sanktionslisten-Screening](./sanktionslisten-screening.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [GwG — §§ 43–47, 56](https://www.gesetze-im-internet.de/gwg_2017/) | Gesetz | ⭐⭐⭐⭐⭐ |
| [FIU Deutschland — Jahresbericht 2023](https://www.zoll.de/DE/Fachthemen/Finanzkontrolle/FIU-Deutschland/FIU-Deutschland_node.html) | Jahresbericht | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Ab welcher Schwelle besteht nach § 43 GwG Meldepflicht, und welche Konsequenzen hat systematische Nichtmeldung?
2. Was verbietet das Tipping-Off-Verbot (§ 47 GwG), und welche Ausnahmen gibt es?
3. Was enthält eine goAML-Meldung an die FIU als Pflichtangaben?
