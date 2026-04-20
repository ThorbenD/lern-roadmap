---
title: "ZAG und BaFin-Lizenztypen im Zahlungsverkehr"
stufe: 5
kategorie: "Compliance & Regulierung"
status: "revised"
letzte_pruefung: "2026-04-19"
quellen:
  - "Zahlungsdiensteaufsichtsgesetz (ZAG), BGBl. 2017 I S. 2446, zuletzt geändert"
  - "BaFin Merkblatt — Hinweise zum Zahlungsinstitut, Stand 2023"
  - "Richtlinie (EU) 2015/2366 — PSD2"
verwandte_themen:
  - "./kyc-cdd-edd.md"
  - "./mica-crypto-schnittstelle.md"
  - "./dora-dsgvo-zahlungsverkehr.md"
---

# ZAG und BaFin-Lizenztypen im Zahlungsverkehr

## Lernziel

> - Zahlungsdienste nach § 1 Abs. 1 S. 2 ZAG (Nr. 1–8) beschreiben.
> - Lizenztypen Kreditinstitut (KWG), Zahlungsinstitut (ZI) und E-Geld-Institut (ZAG) vergleichen.
> - EU-Passporting-Konzept (Niederlassungsfreiheit vs. Dienstleistungsfreiheit) erläutern.

## Einordnung

ZAG setzt PSD2 in deutsches Recht um — zentraler aufsichtsrechtlicher Rahmen für Anbieter, die keine Vollbanklizenz besitzen. Abgestuftes Lizenzsystem erleichtert Fintechs den Marktzugang.

## Inhalt

### Zahlungsdienste nach § 1 Abs. 1 S. 2 ZAG

| Nr. | Zahlungsdienst | Beispiel |
|---|---|---|
| 1 | Ein- und Auszahlungsgeschäft | Bargeldeinzahlung am Automaten |
| 2 | Zahlungsgeschäft (ohne Kreditlinie) | SEPA-Überweisung |
| 3 | Zahlungsgeschäft (mit Kreditlinie) | Kreditkarte |
| 4 | Zahlungskartengeschäft | Debit-/Kreditkartenausgabe |
| 6 | Finanztransfergeschäft | Western Union, MoneyGram |
| 7 | Zahlungsauslösedienst (PIS) | Klarna, SOFORT |
| 8 | Kontoinformationsdienst (AIS) | Finanzübersichts-Apps |

### Lizenztypen im Vergleich

| Merkmal | Bank (KWG) | Zahlungsinstitut (ZAG) | E-Geld-Institut (ZAG) |
|---|---|---|---|
| Einlagengeschäft | Ja | Nein | Nein |
| Kreditvergabe | Ja | Akzessorisch (max. 12 Monate) | Nein |
| E-Geld ausgeben | Ja | Nein | Ja |
| Einlagensicherung | Ja | Nein | Nein |
| Mindestkapital | 5 Mio. EUR | 20.000–125.000 EUR | 350.000 EUR |
| Aufsicht | BaFin + BBk (/ EZB) | BaFin | BaFin |

**ZI-Kapital nach Dienst:** Nr. 6 (Finanztransfer): 20.000 EUR | Nr. 1–5: 125.000 EUR | Nr. 7 (PIS): 50.000 EUR | Nr. 8 (AIS): Nur Registrierung.

**E-Geld-Institut:** Laufend 2% des durchschnittlichen E-Geld-Umlaufs (§ 12a ZAG) + Rückerstattungspflicht jederzeit zum Nennwert.

### EU-Passporting (§ 38 ZAG)

ZI und E-Geld-Institute können EU/EWR-weit tätig werden ohne eigene Lizenz im Gastland:
- **Niederlassungsfreiheit:** Zweigniederlassung — Heimatbehörde notifiziert Gastland (3 Monate)
- **Dienstleistungsfreiheit:** Grenzüberschreitend ohne physische Präsenz — einfachere Notifikation

Home-Country-Control-Prinzip: Aufsicht bleibt bei der Heimatbehörde.

**Brexit:** UK-lizenzierte ZI verloren 2021 den EU-Pass → neue EU-Lizenz (z.B. Irland, Luxemburg) erforderlich.

## Ablauf / Prozess

```mermaid
flowchart TD
    A([Unternehmen plant<br/>Zahlungsdienstleistung]) --> B{Einlagengeschäft<br/>oder Kreditvergabe?}
    B -->|Ja| C[KWG-Erlaubnis<br/>§ 32 KWG<br/>Min. 5 Mio. EUR EK]
    B -->|Nein| D{E-Geld ausgeben?}
    D -->|Ja| E[E-Geld-Institut<br/>§ 11a ZAG<br/>Min. 350.000 EUR EK]
    D -->|Nein| F{Welcher Zahlungsdienst?}
    F -->|Nr. 1-5| G[Zahlungsinstitut<br/>§ 10 ZAG<br/>Min. 125.000 EUR EK]
    F -->|Nr. 6| H[ZI — Min. 20.000 EUR EK]
    F -->|Nr. 7 PIS| I[ZI — Min. 50.000 EUR EK]
    F -->|Nr. 8 AIS| J[Registrierung § 34 ZAG]
    C --> K{EU-Passporting?}
    E --> K
    G --> K
    K -->|Ja| L[Notifikation an BaFin<br/>§ 38 ZAG]
    L --> M([Tätigkeitsaufnahme<br/>im EU-Ausland])
```

## Häufige Missverständnisse

**„Ein ZI darf keine Kredite vergeben."** § 12 Abs. 1 ZAG erlaubt akzessorische Kredite (unmittelbarer Zahlungsdienst-Zusammenhang, max. 12 Monate, nicht aus Kundengeldern refinanziert). BNPL-Modelle können hierunter fallen — BaFin legt restriktiv aus.

**„Mit einer deutschen ZAG-Lizenz sofort in allen EU-Ländern tätig."** Das Passporting-Verfahren erfordert formale Notifikation bei BaFin. Gastländer können nationale Verbraucherschutzvorschriften zusätzlich anwenden.

## Querverweise

- Vertiefung: [MiCA und Schnittstelle zum Zahlungsverkehr](./mica-crypto-schnittstelle.md)
- Verwandte Themen: [DORA und DSGVO](./dora-dsgvo-zahlungsverkehr.md), [PSD2 und PSD3](../stufe-3-europa/psd2-psd3.md)

## Quellen & Weiterführendes

| Quelle | Typ | Bewertung |
|---|---|---|
| [Zahlungsdiensteaufsichtsgesetz (ZAG)](https://www.gesetze-im-internet.de/zag_2018/) | Gesetz | ⭐⭐⭐⭐⭐ |
| [BaFin Merkblatt — Zahlungsinstitut](https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Merkblatt/mb_zahlungsinstitut.html) | Behördenmerkblatt | ⭐⭐⭐⭐⭐ |

## Verständnisfragen

1. Welcher Lizenztyp ist für eine App erforderlich, die nur Konten aggregiert (kein Zahlungsauslösen)?
2. Was ist der Unterschied zwischen Einlagengeschäft und E-Geld, und warum gibt es keine Einlagensicherung für E-Geld?
3. Beschreiben Sie den EU-Passporting-Prozess für ein deutsches ZI, das nach Frankreich expandieren möchte.
