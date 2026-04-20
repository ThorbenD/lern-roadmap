---
title: "BIC und IBAN — Aufbau und Standards"
stufe: 1
kategorie: "Grundlagen Geldwesen"
status: "draft"
letzte_pruefung: "2026-04-19"
quellen:
  - "ISO 13616:2020 — IBAN Standard"
  - "ISO 9362:2022 — BIC Standard"
  - "SWIFT: BIC Registry Documentation"
verwandte_themen:
  - "sepa-geschichte-ziele.md"
  - "ueberweisung-dauerauftrag.md"
  - "clearing-vs-settlement.md"
---

# BIC und IBAN — Aufbau und Standards

## Lernziel

> - IBAN-Aufbau (ISO 13616) und BIC-Aufbau (ISO 9362) vollständig erläutern.
> - Den Modulo-97-Algorithmus zur IBAN-Prüfziffer-Berechnung anwenden.
> - BIC8 und BIC11 unterscheiden; BIC-Pflicht bei SEPA einordnen.

## Einordnung

IBAN und BIC sind die universellen Identifikatoren im SEPA-Zahlungsverkehr. Ohne korrekte Verwendung schlägt jede Zahlung fehl.

## Inhalt

### IBAN — Aufbau (Deutschland)

```
DE 89 37040044 0532013000
│   │  └──────────────── BBAN: 8 BLZ + 10 Kontonummer (18 Stellen)
│   └────────────────── Prüfziffer (Modulo 97)
└───────────────────── Ländercode (ISO 3166)
```

**IBAN-Längen (Auswahl):**

| Land | Länge | Besonderheit |
|---|---|---|
| Deutschland | 22 | BLZ (8) + Kontonummer (10) |
| Frankreich | 27 | Bankcode + Filiale + Kto + eigene Prüfziffern |
| Niederlande | 18 | 4-stelliger BIC im BBAN |

### IBAN-Prüfziffer: Modulo-97-Algorithmus

1. BBAN + Ländercode + „00" bilden (BBAN an den Anfang)
2. Buchstaben durch Zahlen ersetzen (A=10 … Z=35)
3. Ergebnis mod 97 berechnen
4. Prüfziffer = 98 − Rest

*Validierung:* Prüfziffer beibehalten, Länderkennzeichen ans Ende → mod 97 muss = 1 ergeben.

### BIC — Aufbau

```
COBADEFFXXX
│   │  │  └── Branch-Code (XXX = Hauptstelle)
│   │  └───── Ortskennung (FF = Frankfurt)
│   └──────── Ländercode (DE)
└──────────── Bankcode (COBA = Commerzbank)
```

- **BIC8:** Ohne Branch-Code → Hauptstelle
- **BIC11 mit XXX:** Funktional identisch mit BIC8
- **BIC11 mit anderem Code:** Adressiert spezifische Filiale

**BIC-Pflicht:** Für SEPA-Inlandszahlungen seit 2014 **nicht mehr vom Kunden nötig** — Bank ermittelt BIC automatisch aus IBAN. Für Non-SEPA-Auslandszahlungen weiterhin erforderlich.

## Ablauf / Prozess

```mermaid
flowchart TD
    A[Kontonummer + BLZ vorhanden] --> B[Schritt 1: BBAN bilden<br/>BLZ 8-stellig + Kontonr. 10-stellig]
    B --> C[Schritt 2: BBAN + DE + 00 aneinanderreihen]
    C --> D[Schritt 3: Buchstaben ersetzen<br/>D=13, E=14]
    D --> E[Schritt 4: Modulo 97 berechnen]
    E --> F[Schritt 5: Prüfziffer = 98 − Rest]
    F --> G[IBAN = DE + Prüfziffer + BBAN]
    G --> H{Validierung:<br/>mod 97 = 1?}
    H -->|Ja| I[IBAN gültig ✓]
    H -->|Nein| J[IBAN ungültig ✗]

    style I fill:#90EE90
    style J fill:#FFB6C1
```

## Häufige Missverständnisse

**„BIC und SWIFT-Code sind verschiedene Dinge."**
Identisch. BIC ist die ISO-Bezeichnung; SWIFT-Code ist der Branchenname für dasselbe Identifikationssystem.

**„Der BIC ist für alle SEPA-Zahlungen noch Pflicht."**
Seit 2014 für Inlands-SEPA-Zahlungen nicht mehr vom Kunden anzugeben. Die Bank ermittelt ihn selbst aus der IBAN. Für Non-SEPA-Auslandszahlungen bleibt der BIC erforderlich.

## Querverweise

- Vertiefung: [SEPA Geschichte und Ziele](../stufe-3-europa/sepa-geschichte-ziele.md)
- Verwandte Themen: [SWIFT Netzwerk](../stufe-4-international/swift-netzwerk-governance.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [ISO 13616 IBAN Standard](https://www.iso.org/standard/81090.html) | ISO-Standard | ⭐⭐⭐⭐⭐ |
| [Bundesbank: Bankleitzahldatei](https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/bankleitzahlen/download-bankleitzahlen-602592) | Bundesbank | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Was bedeuten die Elemente der IBAN DE89370400440532013000? (Ländercode, Prüfziffer, BLZ, Kontonummer)
2. Beschreiben Sie den Modulo-97-Algorithmus zur IBAN-Prüfziffer-Berechnung in vier Schritten.
3. Was ist der Unterschied zwischen BIC8 und BIC11 mit dem Branch-Code „XXX"?
